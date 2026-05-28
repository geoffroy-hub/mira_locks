'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { auth, db } from '@/lib/supabase'
import { track } from '@/lib/analytics'
import type { RendezVous, AvisClient } from '@/lib/supabase'
import Link from 'next/link'

type Tab = 'rdv' | 'avis' | 'blog' | 'galerie' | 'services'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('rdv')
  const [rdvs, setRdvs] = useState<RendezVous[]>([])
  const [avis, setAvis] = useState<AvisClient[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    auth.getSession().then(s => {
      if (!s) router.push('/admin/login')
      else loadData()
    })
  }, [])

  const loadData = async () => {
    try {
      const [r, a] = await Promise.all([db.rdv.list(), db.avis.list(false)])
      setRdvs(r); setAvis(a)
    } finally { setLoading(false) }
  }

  const handleLogout = async () => { await auth.signOut(); router.push('/admin/login') }

  const navBtnStyle = (tab: Tab) => ({
    padding: '0.6rem 1.2rem', borderRadius: 999, fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer',
    background: activeTab === tab ? 'var(--or)' : 'transparent',
    color: activeTab === tab ? 'var(--primaire)' : 'rgba(250,250,248,.8)',
    border: 'none', transition: 'all 0.25s',
  })

  if (loading) return <div style={{ minHeight: '100svh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--primaire)', color: 'var(--or)', fontFamily: 'Playfair Display,serif', fontSize: '1.5rem' }}>Chargement...</div>

  return (
    <div style={{ minHeight: '100svh', background: 'var(--gris)', fontFamily: 'Outfit,sans-serif' }}>
      <header style={{ background: 'var(--primaire)', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,.2)', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img src="/assets/logo-transparent.webp" alt="Miralocks" style={{ width: 36, height: 36, objectFit: 'contain' }} />
          <span style={{ color: 'var(--or)', fontFamily: 'Playfair Display,serif', fontWeight: 700, fontSize: '1.1rem' }}>Admin Miralocks</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {(['rdv','avis','blog','galerie','services'] as Tab[]).map(tab => (
            <button key={tab} style={navBtnStyle(tab)} onClick={() => setActiveTab(tab)}>
              {{rdv:'📅 RDV', avis:'⭐ Avis', blog:'✍️ Blog', galerie:'🖼️ Galerie', services:'✂️ Services'}[tab]}
            </button>
          ))}
          <Link href="/admin/commandes"
            style={{ padding: '0.6rem 1.2rem', borderRadius: 999, fontWeight: 600, fontSize: '0.9rem', background: 'rgba(228,145,201,.15)', color: 'var(--primaire-clair)', border: '1px solid rgba(228,145,201,.3)', display: 'inline-block' }}>
            🛍️ Commandes
          </Link>
          <Link href="/admin/analytics"
            style={{ padding: '0.6rem 1.2rem', borderRadius: 999, fontWeight: 600, fontSize: '0.9rem', background: 'rgba(228,145,201,.1)', color: 'var(--accent)', border: '1px solid rgba(228,145,201,.25)', display: 'inline-block' }}>
            📊 Analytics
          </Link>
          <button onClick={handleLogout} style={{ padding: '0.6rem 1.2rem', borderRadius: 999, fontWeight: 600, fontSize: '0.9rem', background: 'transparent', color: '#ff6b6b', border: 'none', cursor: 'pointer' }}>
            <i className="fas fa-sign-out-alt" /> Déconnexion
          </button>
        </div>
      </header>

      <main style={{ padding: '2rem 1.5rem', maxWidth: 1200, marginInline: 'auto' }}>
        {/* RDV */}
        {activeTab === 'rdv' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <h2 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', fontSize: '1.5rem' }}>
                Rendez-vous
                <span style={{ color: 'var(--or)', background: 'var(--primaire)', padding: '0.2rem 0.75rem', borderRadius: 999, fontSize: '1rem', marginLeft: '0.75rem' }}>{rdvs.length}</span>
              </h2>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['en_attente','confirme','termine','annule'].map(s => (
                  <span key={s} style={{ fontSize: '0.78rem', padding: '0.25rem 0.6rem', borderRadius: 999, background: 'var(--gris)', color: 'var(--gris-fonce)' }}>
                    {s}: {rdvs.filter(r => r.statut === s).length}
                  </span>
                ))}
              </div>
            </div>
            {rdvs.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem', background: '#fff', borderRadius: 'var(--rayon-lg)', color: 'var(--gris-fonce)' }}>
                <i className="fas fa-calendar-times" style={{ fontSize: '3rem', marginBottom: '1rem', display: 'block', color: 'var(--or)', opacity: 0.4 }} />
                Aucun rendez-vous pour le moment.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {rdvs.map(rdv => (
                  <div key={rdv.id} style={{ background: '#fff', borderRadius: 'var(--rayon)', padding: '1.25rem 1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderLeft: `4px solid ${rdv.statut === 'confirme' ? '#2e7d32' : rdv.statut === 'annule' ? '#c62828' : rdv.statut === 'termine' ? '#1565c0' : '#f57f17'}` }}>
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--texte-titre)', marginBottom: '0.25rem' }}>{rdv.client_nom}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--gris-fonce)' }}>
                        <i className="fas fa-scissors" style={{ marginRight: '0.35rem', color: 'var(--or)' }} />{rdv.service_nom || '—'}
                        <span style={{ margin: '0 0.5rem' }}>·</span>
                        <i className="fas fa-calendar" style={{ marginRight: '0.35rem', color: 'var(--or)' }} />
                        {new Date(rdv.date_rdv).toLocaleDateString('fr-FR')} à {rdv.heure}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--gris-fonce)', marginTop: '0.2rem' }}>
                        {rdv.client_email}{rdv.client_tel && ` · ${rdv.client_tel}`}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <a href={`https://wa.me/${rdv.client_tel?.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer"
                        style={{ width: 36, height: 36, background: '#25D366', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
                        <i className="fab fa-whatsapp" />
                      </a>
                      <select value={rdv.statut} onChange={async e => {
                        await db.rdv.setStatut(rdv.id, e.target.value)
                        setRdvs(prev => prev.map(r => r.id === rdv.id ? {...r, statut: e.target.value as any} : r))
                      }} style={{ padding: '0.3rem 0.5rem', borderRadius: 'var(--rayon)', border: '1px solid rgba(21,23,61,.2)', fontSize: '0.85rem', cursor: 'pointer' }}>
                        <option value="en_attente">⏳ En attente</option>
                        <option value="confirme">✅ Confirmer</option>
                        <option value="annule">❌ Annuler</option>
                        <option value="termine">✓ Terminé</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Avis */}
        {activeTab === 'avis' && (
          <div>
            <h2 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>
              Avis clients
              <span style={{ color: 'var(--or)', background: 'var(--primaire)', padding: '0.2rem 0.75rem', borderRadius: 999, fontSize: '1rem', marginLeft: '0.75rem' }}>
                {avis.filter(a => !a.approuve).length} en attente
              </span>
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {avis.map(a => (
                <div key={a.id} style={{ background: '#fff', borderRadius: 'var(--rayon)', padding: '1.25rem 1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', opacity: a.approuve ? 0.65 : 1 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                      <span style={{ fontWeight: 700, color: 'var(--texte-titre)' }}>{a.nom}</span>
                      <span style={{ color: '#f9ab00' }}>{'★'.repeat(a.note)}{'☆'.repeat(5-a.note)}</span>
                      {a.approuve && <span style={{ fontSize: '0.72rem', background: '#e8f5e9', color: '#2e7d32', padding: '0.1rem 0.5rem', borderRadius: 999, fontWeight: 600 }}>✓ Publié</span>}
                    </div>
                    {a.service && <div style={{ fontSize: '0.82rem', color: 'var(--or)', marginBottom: '0.4rem' }}>{a.service}</div>}
                    <p style={{ fontSize: '0.9rem', color: 'var(--gris-fonce)', fontStyle: 'italic', lineHeight: 1.6 }}>&ldquo;{a.commentaire}&rdquo;</p>
                    <div style={{ fontSize: '0.78rem', color: 'var(--gris-fonce)', marginTop: '0.4rem' }}>
                      {new Date(a.created_at).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                    {!a.approuve && (
                      <button onClick={async () => { await db.avis.approve(a.id); setAvis(prev => prev.map(x => x.id === a.id ? {...x, approuve: true} : x)) }}
                        style={{ padding: '0.4rem 0.9rem', background: '#2e7d32', color: '#fff', borderRadius: 999, fontSize: '0.82rem', cursor: 'pointer', border: 'none', fontWeight: 600 }}>
                        ✓ Approuver
                      </button>
                    )}
                    <button onClick={async () => { await db.avis.delete(a.id); setAvis(prev => prev.filter(x => x.id !== a.id)) }}
                      style={{ padding: '0.4rem 0.9rem', background: '#ffebee', color: '#c62828', borderRadius: 999, fontSize: '0.82rem', cursor: 'pointer', border: 'none', fontWeight: 600 }}>
                      ✕ Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === 'blog' || activeTab === 'galerie' || activeTab === 'services') && (
          <div style={{ textAlign: 'center', padding: '4rem', background: '#fff', borderRadius: 'var(--rayon-lg)', color: 'var(--gris-fonce)' }}>
            <i className="fas fa-tools" style={{ fontSize: '3rem', marginBottom: '1rem', display: 'block', color: 'var(--or)' }} />
            <h3 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', marginBottom: '0.75rem', fontSize: '1.3rem' }}>
              Module {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h3>
            <p style={{ maxWidth: 400, marginInline: 'auto', lineHeight: 1.7 }}>
              Gérez directement depuis votre tableau de bord <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--or)', fontWeight: 600 }}>Supabase</a>, ou étendez ce panel selon vos besoins.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
