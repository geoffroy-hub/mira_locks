'use client'
import { useState } from 'react'

interface Props {
  variant?: 'inline' | 'full'
}

export default function NewsletterForm({ variant = 'inline' }: Props) {
  const [email, setEmail] = useState('')
  const [nom, setNom] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, nom }),
      })
      setStatus(res.ok ? 'done' : 'error')
    } catch { setStatus('error') }
  }

  if (status === 'done') return (
    <div style={{ textAlign: 'center', padding: '1rem', color: variant === 'full' ? '#fff' : 'var(--primaire)' }}>
      <span style={{ fontSize: '1.5rem' }}>🌿</span>
      <p style={{ fontWeight: 700, margin: '0.5rem 0 0' }}>Merci ! Vérifiez votre boîte mail.</p>
    </div>
  )

  if (variant === 'full') return (
    <section style={{ background: 'linear-gradient(135deg, var(--primaire) 0%, var(--primaire-clair) 100%)', padding: '4rem 1.5rem', textAlign: 'center' }}>
      <div style={{ maxWidth: 520, marginInline: 'auto' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>💌</div>
        <h2 style={{ color: '#fff', fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.5rem,4vw,2rem)', marginBottom: '0.75rem' }}>
          Restez dans la boucle
        </h2>
        <p style={{ color: 'rgba(250,250,248,.75)', marginBottom: '2rem', fontSize: '0.95rem', lineHeight: 1.7 }}>
          Conseils capillaires, promos exclusives et actualités du salon — directement dans votre boîte mail.
        </p>
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <input value={nom} onChange={e => setNom(e.target.value)} placeholder="Votre prénom"
            style={{ padding: '0.85rem 1.25rem', borderRadius: 999, border: '1px solid rgba(228,145,201,.35)', background: 'rgba(255,255,255,.1)', color: '#fff', fontSize: '0.95rem', outline: 'none' }} />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Votre adresse email"
              style={{ flex: 1, padding: '0.85rem 1.25rem', borderRadius: 999, border: '1px solid rgba(228,145,201,.35)', background: 'rgba(255,255,255,.1)', color: '#fff', fontSize: '0.95rem', outline: 'none' }} />
            <button type="submit" disabled={status === 'loading'}
              style={{ padding: '0.85rem 1.5rem', background: 'var(--accent)', color: 'var(--primaire)', borderRadius: 999, border: 'none', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', flexShrink: 0 }}>
              {status === 'loading' ? '…' : "S'abonner"}
            </button>
          </div>
          {status === 'error' && <p style={{ color: '#ff6b6b', fontSize: '0.85rem' }}>Erreur, réessayez.</p>}
          <p style={{ color: 'rgba(250,250,248,.4)', fontSize: '0.75rem', margin: 0 }}>
            Pas de spam, désabonnement en 1 clic.
          </p>
        </form>
      </div>
    </section>
  )

  // inline (dans le footer ou ailleurs)
  return (
    <form onSubmit={submit} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="votre@email.com"
        style={{ flex: 1, minWidth: 180, padding: '0.6rem 1rem', borderRadius: 999, border: '1px solid rgba(228,145,201,.3)', background: 'rgba(255,255,255,.08)', color: '#fff', fontSize: '0.88rem', outline: 'none' }} />
      <button type="submit" disabled={status === 'loading'}
        style={{ padding: '0.6rem 1.25rem', background: 'var(--accent)', color: 'var(--primaire)', borderRadius: 999, border: 'none', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', flexShrink: 0 }}>
        {status === 'loading' ? '…' : 'Rejoindre'}
      </button>
      {status === 'error' && <p style={{ color: '#ff6b6b', fontSize: '0.8rem', width: '100%', margin: 0 }}>Erreur. Réessayez.</p>}
    </form>
  )
}
