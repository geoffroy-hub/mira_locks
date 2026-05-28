'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { auth } from '@/lib/supabase'
import Link from 'next/link'

interface AnalyticsData {
  period: number
  totalEvents: number
  uniqueSessions: number
  topPages: { page: string; views: number }[]
  topReferrers: { source: string; visits: number }[]
  conversions: Record<string, number>
  daily: { date: string; views: number }[]
}

const CONVERSION_LABELS: Record<string, string> = {
  rdv_success: '✅ RDV réservés',
  contact_submit: '📧 Contacts envoyés',
  avis_submit: '⭐ Avis soumis',
  whatsapp_click: '💬 Clics WhatsApp',
}

export default function AnalyticsDashboard() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState(30)
  const router = useRouter()

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/analytics?days=${period}`)
      const json = await res.json()
      setData(json)
    } finally {
      setLoading(false)
    }
  }, [period])

  useEffect(() => {
    auth.getSession().then(s => {
      if (!s) router.push('/admin/login')
      else fetchData()
    })
  }, [fetchData, router])

  const maxViews = Math.max(...(data?.daily.map(d => d.views) || [1]), 1)

  const card = (label: string, value: string | number, icon: string, sub?: string) => (
    <div style={{ background: '#fff', borderRadius: 'var(--rayon-lg)', padding: '1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,.07)', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
      <div style={{ width: 48, height: 48, background: 'rgba(21,23,61,.08)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '0.82rem', color: 'var(--gris-fonce)', marginBottom: '0.25rem' }}>{label}</div>
        <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--texte-titre)', fontFamily: 'Playfair Display,serif', lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ fontSize: '0.78rem', color: 'var(--gris-fonce)', marginTop: '0.25rem' }}>{sub}</div>}
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100svh', background: 'var(--gris)', fontFamily: 'Outfit,sans-serif' }}>
      {/* Header */}
      <header style={{ background: 'var(--primaire)', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link href="/admin" style={{ color: 'rgba(250,250,248,.6)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <i className="fas fa-arrow-left" /> Admin
          </Link>
          <span style={{ color: 'rgba(201,168,76,.4)' }}>›</span>
          <span style={{ color: 'var(--or)', fontWeight: 700, fontFamily: 'Playfair Display,serif' }}>Analytics</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[7, 30, 90].map(d => (
            <button key={d} onClick={() => setPeriod(d)}
              style={{ padding: '0.4rem 0.9rem', borderRadius: 999, background: period === d ? 'var(--or)' : 'rgba(255,255,255,.1)', color: period === d ? 'var(--primaire)' : 'rgba(250,250,248,.8)', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>
              {d}j
            </button>
          ))}
          <button onClick={fetchData} style={{ padding: '0.4rem 0.9rem', borderRadius: 999, background: 'rgba(255,255,255,.1)', color: 'rgba(250,250,248,.8)', border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>
            <i className="fas fa-sync-alt" />
          </button>
        </div>
      </header>

      <main style={{ padding: '2rem 1.5rem', maxWidth: 1200, marginInline: 'auto' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gris-fonce)' }}>
            <i className="fas fa-spinner fa-spin" style={{ fontSize: '2rem', color: 'var(--or)', marginBottom: '1rem', display: 'block' }} />
            Chargement des données...
          </div>
        ) : !data ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gris-fonce)' }}>
            <p>Impossible de charger les données. Vérifiez la table <code>analytics_events</code> dans Supabase.</p>
          </div>
        ) : (
          <>
            {/* KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1rem', marginBottom: '2rem' }}>
              {card('Pages vues', data.totalEvents.toLocaleString('fr'), '📊', `${period} derniers jours`)}
              {card('Sessions uniques', data.uniqueSessions.toLocaleString('fr'), '👤', 'visiteurs distincts')}
              {card('RDV réservés', data.conversions.rdv_success || 0, '📅', 'conversions directes')}
              {card('Clics WhatsApp', data.conversions.whatsapp_click || 0, '💬', 'contacts WhatsApp')}
            </div>

            {/* Graphe journalier */}
            <div style={{ background: '#fff', borderRadius: 'var(--rayon-lg)', padding: '1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,.07)', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', fontSize: '1.15rem', marginBottom: '1.5rem' }}>
                Pages vues — {period} derniers jours
              </h2>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 160, paddingBottom: '2rem', position: 'relative' }}>
                {data.daily.map((d, i) => (
                  <div key={d.date} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }} title={`${d.date}: ${d.views} vues`}>
                    <div style={{
                      width: '100%', background: d.views > 0 ? 'linear-gradient(to top,var(--primaire),var(--primaire-clair))' : 'var(--gris)',
                      height: Math.max((d.views / maxViews) * 140, d.views > 0 ? 4 : 2),
                      borderRadius: '2px 2px 0 0',
                      transition: 'height 0.3s',
                      position: 'relative',
                    }}>
                      {d.views > 0 && (
                        <div style={{ position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)', fontSize: '0.65rem', color: 'var(--gris-fonce)', whiteSpace: 'nowrap' }}>
                          {d.views}
                        </div>
                      )}
                    </div>
                    {(i === 0 || i === Math.floor(data.daily.length / 2) || i === data.daily.length - 1) && (
                      <div style={{ fontSize: '0.6rem', color: 'var(--gris-fonce)', position: 'absolute', bottom: 0, whiteSpace: 'nowrap' }}>
                        {new Date(d.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Top pages + Referrers */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
              {/* Top pages */}
              <div style={{ background: '#fff', borderRadius: 'var(--rayon-lg)', padding: '1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,.07)' }}>
                <h2 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', fontSize: '1.15rem', marginBottom: '1.25rem' }}>Pages les plus visitées</h2>
                {data.topPages.length === 0 ? (
                  <p style={{ color: 'var(--gris-fonce)', fontSize: '0.9rem' }}>Aucune donnée</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {data.topPages.map((p, i) => (
                      <div key={p.page} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ width: 24, height: 24, background: i === 0 ? 'var(--or)' : 'rgba(21,23,61,.08)', color: i === 0 ? 'var(--primaire)' : 'var(--gris-fonce)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, flexShrink: 0 }}>
                          {i + 1}
                        </span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--texte-titre)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {p.page === '/' ? '🏠 Accueil' : p.page}
                          </div>
                          <div style={{ background: 'var(--gris)', borderRadius: 2, height: 4, marginTop: 4, overflow: 'hidden' }}>
                            <div style={{ background: 'var(--or)', height: '100%', width: `${(p.views / data.topPages[0].views) * 100}%`, borderRadius: 2, transition: 'width 0.5s' }} />
                          </div>
                        </div>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primaire)', flexShrink: 0 }}>{p.views}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Top referrers */}
              <div style={{ background: '#fff', borderRadius: 'var(--rayon-lg)', padding: '1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,.07)' }}>
                <h2 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', fontSize: '1.15rem', marginBottom: '1.25rem' }}>Sources de trafic</h2>
                {data.topReferrers.length === 0 ? (
                  <p style={{ color: 'var(--gris-fonce)', fontSize: '0.9rem' }}>Aucun référent externe (trafic direct uniquement)</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {data.topReferrers.map((r, i) => (
                      <div key={r.source} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ fontSize: '1.2rem' }}>
                          {r.source.includes('google') ? '🔍' : r.source.includes('facebook') ? '📘' : r.source.includes('instagram') ? '📸' : r.source.includes('whatsapp') ? '💬' : '🌐'}
                        </span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--texte-titre)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.source}</div>
                          <div style={{ background: 'var(--gris)', borderRadius: 2, height: 4, marginTop: 4, overflow: 'hidden' }}>
                            <div style={{ background: 'var(--primaire-clair)', height: '100%', width: `${(r.visits / data.topReferrers[0].visits) * 100}%`, borderRadius: 2 }} />
                          </div>
                        </div>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primaire)', flexShrink: 0 }}>{r.visits}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Conversions */}
            <div style={{ background: '#fff', borderRadius: 'var(--rayon-lg)', padding: '1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,.07)' }}>
              <h2 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', fontSize: '1.15rem', marginBottom: '1.25rem' }}>Conversions</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1rem' }}>
                {Object.entries(CONVERSION_LABELS).map(([key, label]) => (
                  <div key={key} style={{ background: 'var(--gris)', borderRadius: 'var(--rayon)', padding: '1.25rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primaire)', fontFamily: 'Playfair Display,serif' }}>
                      {data.conversions[key] || 0}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--gris-fonce)', marginTop: '0.25rem' }}>{label}</div>
                  </div>
                ))}
              </div>

              {/* Taux de conversion */}
              {data.uniqueSessions > 0 && (
                <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(21,23,61,.08)', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                  <div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--gris-fonce)' }}>Taux de conversion RDV </span>
                    <span style={{ fontWeight: 700, color: 'var(--primaire)' }}>
                      {(((data.conversions.rdv_success || 0) / data.uniqueSessions) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--gris-fonce)' }}>Taux engagement WhatsApp </span>
                    <span style={{ fontWeight: 700, color: 'var(--primaire)' }}>
                      {(((data.conversions.whatsapp_click || 0) / data.uniqueSessions) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
