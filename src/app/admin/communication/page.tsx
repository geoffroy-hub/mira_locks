'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { auth } from '@/lib/supabase'

type Tab = 'newsletter' | 'push'

export default function CommunicationPage() {
  const [tab, setTab] = useState<Tab>('newsletter')
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  // Newsletter form
  const [nlForm, setNlForm] = useState({ sujet: '', titre: '', contenu: '', cta_label: '', cta_url: '' })
  const [nlStatus, setNlStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  // Push form
  const [pushForm, setPushForm] = useState({ titre: '', corps: '', url: '' })
  const [pushStatus, setPushStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [pushResult, setPushResult] = useState<{ sent: number; failed: number } | null>(null)

  useEffect(() => {
    auth.getSession().then(s => {
      if (!s) router.push('/admin/login')
      else setLoading(false)
    })
  }, [router])

  const sendNewsletter = async () => {
    setNlStatus('sending')
    try {
      const res = await fetch('/api/admin/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nlForm),
      })
      setNlStatus(res.ok ? 'done' : 'error')
    } catch { setNlStatus('error') }
  }

  const sendPush = async () => {
    setPushStatus('sending')
    try {
      const res = await fetch('/api/push/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pushForm),
      })
      const data = await res.json()
      setPushResult(data)
      setPushStatus(res.ok ? 'done' : 'error')
    } catch { setPushStatus('error') }
  }

  const inputStyle: any = {
    width: '100%', padding: '0.75rem 1rem', border: '2px solid rgba(21,23,61,.15)',
    borderRadius: 'var(--rayon)', fontSize: '0.92rem', color: 'var(--noir)',
    background: 'var(--gris)', outline: 'none', boxSizing: 'border-box',
  }
  const labelStyle: any = { display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--texte-titre)', marginBottom: '0.4rem' }

  if (loading) return <div style={{ minHeight: '100svh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--primaire)', color: 'var(--or)', fontSize: '1.2rem' }}>Chargement…</div>

  return (
    <div style={{ minHeight: '100svh', background: 'var(--gris)', fontFamily: 'Outfit,sans-serif' }}>
      {/* Header */}
      <header style={{ background: 'var(--primaire)', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link href="/admin" style={{ color: 'rgba(250,250,248,.6)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <i className="fas fa-arrow-left" /> Admin
          </Link>
          <span style={{ color: 'rgba(201,168,76,.4)' }}>›</span>
          <span style={{ color: 'var(--or)', fontWeight: 700, fontFamily: 'Playfair Display,serif' }}>Communication</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {(['newsletter', 'push'] as Tab[]).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: '0.5rem 1.1rem', borderRadius: 999, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.88rem', background: tab === t ? 'var(--or)' : 'rgba(255,255,255,.12)', color: tab === t ? 'var(--primaire)' : 'rgba(250,250,248,.8)' }}>
              {t === 'newsletter' ? '📧 Newsletter' : '🔔 Push'}
            </button>
          ))}
        </div>
      </header>

      <main style={{ padding: '2rem 1.5rem', maxWidth: 860, marginInline: 'auto' }}>

        {/* ── Newsletter ── */}
        {tab === 'newsletter' && (
          <div>
            <div style={{ background: '#fff', borderRadius: 'var(--rayon-lg)', padding: '2rem', boxShadow: '0 2px 12px rgba(0,0,0,.07)', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>📧</span> Envoyer une newsletter
              </h2>

              <div style={{ marginBottom: '1rem' }}>
                <label style={labelStyle}>Sujet de l'email *</label>
                <input style={inputStyle} value={nlForm.sujet} onChange={e => setNlForm({...nlForm, sujet: e.target.value})} placeholder="Ex: 🌿 Nouveauté — Soin locks été 2025" />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={labelStyle}>Titre dans l'email *</label>
                <input style={inputStyle} value={nlForm.titre} onChange={e => setNlForm({...nlForm, titre: e.target.value})} placeholder="Ex: Découvrez notre soin locks spécial été !" />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={labelStyle}>Contenu (HTML accepté) *</label>
                <textarea style={{ ...inputStyle, minHeight: 180, resize: 'vertical' }} value={nlForm.contenu} onChange={e => setNlForm({...nlForm, contenu: e.target.value})} placeholder="Votre message ici. Vous pouvez utiliser du HTML basique (<b>, <em>, <a href='...'>)." />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={labelStyle}>Bouton CTA (label)</label>
                  <input style={inputStyle} value={nlForm.cta_label} onChange={e => setNlForm({...nlForm, cta_label: e.target.value})} placeholder="Ex: Réserver maintenant" />
                </div>
                <div>
                  <label style={labelStyle}>Bouton CTA (URL)</label>
                  <input style={inputStyle} value={nlForm.cta_url} onChange={e => setNlForm({...nlForm, cta_url: e.target.value})} placeholder="https://miralocks.com/rendezvous" />
                </div>
              </div>

              {nlStatus === 'done' && (
                <div style={{ background: '#e8f5e9', borderRadius: 'var(--rayon)', padding: '1rem', marginBottom: '1rem', color: '#2e7d32', fontWeight: 600 }}>
                  ✅ Newsletter envoyée avec succès !
                </div>
              )}
              {nlStatus === 'error' && (
                <div style={{ background: '#ffebee', borderRadius: 'var(--rayon)', padding: '1rem', marginBottom: '1rem', color: '#c62828', fontWeight: 600 }}>
                  ❌ Erreur lors de l'envoi. Vérifiez votre clé Resend.
                </div>
              )}

              <button onClick={sendNewsletter} disabled={nlStatus === 'sending' || !nlForm.sujet || !nlForm.contenu}
                style={{ padding: '0.85rem 2rem', background: 'var(--primaire)', color: 'var(--or)', borderRadius: 999, border: 'none', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: nlStatus === 'sending' ? 0.7 : 1 }}>
                {nlStatus === 'sending' ? <><i className="fas fa-spinner fa-spin" /> Envoi en cours…</> : <><i className="fas fa-paper-plane" /> Envoyer à tous les abonnés</>}
              </button>
            </div>

            {/* Info abonnés */}
            <div style={{ background: 'rgba(21,23,61,.06)', borderRadius: 'var(--rayon)', padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--gris-fonce)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <i className="fas fa-info-circle" style={{ color: 'var(--or)' }} />
              Les emails sont envoyés via <strong>Resend</strong> par batch de 50. Les désabonnements sont gérés automatiquement.
            </div>
          </div>
        )}

        {/* ── Push Broadcast ── */}
        {tab === 'push' && (
          <div>
            <div style={{ background: '#fff', borderRadius: 'var(--rayon-lg)', padding: '2rem', boxShadow: '0 2px 12px rgba(0,0,0,.07)', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>🔔</span> Notification push — Diffusion
              </h2>
              <p style={{ color: 'var(--gris-fonce)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Envoyez une notification push instantanée à toutes les clientes abonnées.
              </p>

              <div style={{ marginBottom: '1rem' }}>
                <label style={labelStyle}>Titre *</label>
                <input style={inputStyle} value={pushForm.titre} onChange={e => setPushForm({...pushForm, titre: e.target.value})} placeholder="Ex: 🌿 Promo spéciale ce weekend !" maxLength={80} />
                <p style={{ fontSize: '0.75rem', color: 'var(--gris-fonce)', marginTop: '0.25rem' }}>{pushForm.titre.length}/80 caractères</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={labelStyle}>Message *</label>
                <textarea style={{ ...inputStyle, minHeight: 90, resize: 'vertical' }} value={pushForm.corps} onChange={e => setPushForm({...pushForm, corps: e.target.value})} placeholder="Ex: -20% sur le resserrage locks du 1er au 5 juin. Réservez maintenant !" maxLength={200} />
                <p style={{ fontSize: '0.75rem', color: 'var(--gris-fonce)', marginTop: '0.25rem' }}>{pushForm.corps.length}/200 caractères</p>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={labelStyle}>URL au clic (optionnel)</label>
                <input style={inputStyle} value={pushForm.url} onChange={e => setPushForm({...pushForm, url: e.target.value})} placeholder="https://miralocks.com/rendezvous" />
              </div>

              {/* Prévisualisation */}
              {(pushForm.titre || pushForm.corps) && (
                <div style={{ background: 'var(--gris)', borderRadius: 'var(--rayon)', padding: '1rem 1.25rem', marginBottom: '1.25rem', border: '1px solid rgba(21,23,61,.1)' }}>
                  <p style={{ fontSize: '0.78rem', color: 'var(--gris-fonce)', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Aperçu</p>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <img src="/assets/favicon-32.png" alt="" style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--noir)' }}>{pushForm.titre || 'Titre de la notification'}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--gris-fonce)', marginTop: '0.2rem', lineHeight: 1.4 }}>{pushForm.corps || 'Corps du message…'}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--gris-fonce)', marginTop: '0.3rem' }}>miralocks.com · maintenant</div>
                    </div>
                  </div>
                </div>
              )}

              {pushStatus === 'done' && pushResult && (
                <div style={{ background: '#e8f5e9', borderRadius: 'var(--rayon)', padding: '1rem', marginBottom: '1rem', color: '#2e7d32', fontWeight: 600 }}>
                  ✅ {pushResult.sent} notification(s) envoyée(s) · {pushResult.failed} échec(s)
                </div>
              )}
              {pushStatus === 'error' && (
                <div style={{ background: '#ffebee', borderRadius: 'var(--rayon)', padding: '1rem', marginBottom: '1rem', color: '#c62828', fontWeight: 600 }}>
                  ❌ Erreur lors de l'envoi push. Vérifiez vos clés VAPID.
                </div>
              )}

              <button onClick={sendPush} disabled={pushStatus === 'sending' || !pushForm.titre || !pushForm.corps}
                style={{ padding: '0.85rem 2rem', background: 'var(--primaire)', color: 'var(--or)', borderRadius: 999, border: 'none', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: pushStatus === 'sending' ? 0.7 : 1 }}>
                {pushStatus === 'sending' ? <><i className="fas fa-spinner fa-spin" /> Envoi…</> : <><i className="fas fa-bell" /> Envoyer la notification</>}
              </button>
            </div>

            <div style={{ background: 'rgba(21,23,61,.06)', borderRadius: 'var(--rayon)', padding: '1rem 1.25rem', fontSize: '0.85rem', color: 'var(--gris-fonce)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <i className="fas fa-info-circle" style={{ color: 'var(--or)' }} />
              Seules les clientes ayant activé les notifications recevront ce message. Les endpoints expirés sont nettoyés automatiquement.
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
