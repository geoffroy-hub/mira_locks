'use client'
import { useState, useEffect } from 'react'

interface Props {
  role?: 'client' | 'admin'
  email?: string
  /** Style minimal ou bouton plein */
  variant?: 'button' | 'banner'
}

export default function PushSubscriber({ role = 'client', email, variant = 'button' }: Props) {
  const [state, setState] = useState<'idle' | 'loading' | 'subscribed' | 'denied' | 'unsupported'>('idle')

  useEffect(() => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      setState('unsupported'); return
    }
    if (Notification.permission === 'denied') { setState('denied'); return }
    // Vérifier si déjà abonné
    navigator.serviceWorker.ready.then(reg =>
      reg.pushManager.getSubscription().then(sub => {
        if (sub) setState('subscribed')
      })
    ).catch(() => {})
  }, [])

  const subscribe = async () => {
    if (!('serviceWorker' in navigator)) return
    setState('loading')
    try {
      const reg = await navigator.serviceWorker.register('/sw.js')
      await navigator.serviceWorker.ready

      const existing = await reg.pushManager.getSubscription()
      if (existing) await existing.unsubscribe()

      const rawKey = urlBase64ToUint8Array(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!)
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: rawKey.buffer.slice(rawKey.byteOffset, rawKey.byteOffset + rawKey.byteLength) as ArrayBuffer,
      })

      const res = await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscription: sub.toJSON(), role, email }),
      })

      setState(res.ok ? 'subscribed' : 'idle')
    } catch (err: any) {
      setState(Notification.permission === 'denied' ? 'denied' : 'idle')
      console.error('Push subscription error:', err)
    }
  }

  const unsubscribe = async () => {
    setState('loading')
    try {
      const reg = await navigator.serviceWorker.ready
      const sub = await reg.pushManager.getSubscription()
      if (sub) {
        await fetch('/api/push/subscribe', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ endpoint: sub.endpoint }),
        })
        await sub.unsubscribe()
      }
      setState('idle')
    } catch {
      setState('subscribed')
    }
  }

  if (state === 'unsupported') return null

  if (variant === 'banner' && (state === 'idle' || state === 'loading')) {
    return (
      <div style={{ background: 'var(--primaire)', borderRadius: 'var(--rayon)', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '1.4rem' }}>🔔</span>
        <div style={{ flex: 1 }}>
          <div style={{ color: 'var(--or)', fontWeight: 700, fontSize: '0.9rem' }}>Activer les notifications</div>
          <div style={{ color: 'rgba(250,250,248,.7)', fontSize: '0.8rem', marginTop: '0.1rem' }}>Recevez vos rappels RDV et nos offres directement sur votre appareil.</div>
        </div>
        <button onClick={subscribe} disabled={state === 'loading'}
          style={{ padding: '0.6rem 1.25rem', background: 'var(--or)', color: 'var(--primaire)', borderRadius: 999, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', border: 'none', flexShrink: 0 }}>
          {state === 'loading' ? '...' : 'Activer'}
        </button>
      </div>
    )
  }

  if (state === 'denied') {
    return (
      <p style={{ fontSize: '0.82rem', color: 'var(--gris-fonce)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <span>🔕</span> Notifications bloquées — activez-les dans les paramètres de votre navigateur.
      </p>
    )
  }

  return (
    <button
      onClick={state === 'subscribed' ? unsubscribe : subscribe}
      disabled={state === 'loading'}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
        padding: '0.6rem 1.25rem', borderRadius: 999, fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', border: 'none', transition: 'all 0.25s',
        background: state === 'subscribed' ? 'rgba(21,23,61,.1)' : 'var(--primaire)',
        color: state === 'subscribed' ? 'var(--primaire)' : 'var(--or)',
      }}
    >
      {state === 'loading' ? (
        <><i className="fas fa-spinner fa-spin" /> Chargement…</>
      ) : state === 'subscribed' ? (
        <><i className="fas fa-bell-slash" /> Désactiver les notifs</>
      ) : (
        <><i className="fas fa-bell" /> Activer les notifications</>
      )}
    </button>
  )
}

// Helper : convertir clé VAPID Base64 → Uint8Array
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = window.atob(base64)
  return Uint8Array.from([...rawData].map(c => c.charCodeAt(0)))
}
