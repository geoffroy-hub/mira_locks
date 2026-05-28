'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import PageLayout from '@/components/PageLayout'

function UnsubscribeContent() {
  const params = useSearchParams()
  const email = params.get('email') || ''
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  useEffect(() => {
    if (!email) return
    setStatus('loading')
    fetch('/api/newsletter', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
      .then(r => setStatus(r.ok ? 'done' : 'error'))
      .catch(() => setStatus('error'))
  }, [email])

  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: 480 }}>
        {status === 'loading' && <><div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div><p>Désabonnement en cours…</p></>}
        {status === 'done' && (
          <>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👋</div>
            <h2 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', marginBottom: '0.75rem' }}>Vous êtes désabonné(e)</h2>
            <p style={{ color: 'var(--gris-fonce)' }}>L'adresse <strong>{email}</strong> ne recevra plus nos newsletters. Vous pouvez vous réabonner à tout moment depuis notre site.</p>
          </>
        )}
        {status === 'error' && (
          <>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❌</div>
            <h2 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--texte-titre)', marginBottom: '0.75rem' }}>Erreur</h2>
            <p style={{ color: 'var(--gris-fonce)' }}>Impossible de traiter votre demande. Contactez-nous directement à contact@miralocks.com.</p>
          </>
        )}
        {!email && (
          <>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔗</div>
            <p style={{ color: 'var(--gris-fonce)' }}>Lien invalide. Utilisez le lien fourni dans votre email.</p>
          </>
        )}
      </div>
    </div>
  )
}

export default function UnsubscribePage() {
  return (
    <PageLayout>
      <Suspense fallback={<div style={{ padding: '4rem', textAlign: 'center' }}>Chargement…</div>}>
        <UnsubscribeContent />
      </Suspense>
    </PageLayout>
  )
}
