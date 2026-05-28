'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { auth } from '@/lib/supabase'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')

    // Vérification côté client du nombre de tentatives
    if (attempts >= 5) {
      setError('Trop de tentatives. Réessayez dans 15 minutes.')
      setLoading(false)
      return
    }

    try {
      // Passer par l'API sécurisée avec rate limiting
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (res.status === 429) {
        const data = await res.json()
        setError(data.error || 'Trop de tentatives. Réessayez dans 15 minutes.')
        return
      }

      if (!res.ok) {
        const data = await res.json()
        setAttempts(a => a + 1)
        const remaining = 5 - (attempts + 1)
        setError(
          remaining > 0
            ? `Identifiants incorrects. ${remaining} tentative(s) restante(s).`
            : 'Compte temporairement bloqué. Réessayez dans 15 minutes.'
        )
        return
      }

      // Synchroniser la session Supabase côté client
      await auth.signIn(email, password)
      router.push('/admin')
    } catch {
      setError('Erreur de connexion. Vérifiez votre connexion internet.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', padding: '0.75rem 1rem',
    background: 'rgba(255,255,255,.08)',
    border: `1px solid ${error ? 'rgba(255,107,107,.5)' : 'rgba(228,145,201,.3)'}`,
    borderRadius: 'var(--rayon)', color: '#fff', fontSize: '1rem',
    outline: 'none',
  }

  const isBlocked = attempts >= 5

  return (
    <div style={{ minHeight: '100svh', background: 'linear-gradient(135deg, var(--primaire) 0%, #1a1c4a 60%, var(--primaire-clair) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
      <div style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(228,145,201,.15)', borderRadius: 24, padding: '2.5rem 2rem', backdropFilter: 'blur(10px)', maxWidth: 420, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <img src="/assets/logo-transparent.webp" alt="Miralocks" style={{ width: 60, marginInline: 'auto', marginBottom: '1rem' }} />
          <h1 style={{ color: 'var(--accent)', fontFamily: 'Playfair Display, serif', fontSize: '1.5rem' }}>Administration</h1>
          <p style={{ color: 'rgba(250,250,248,.6)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Connectez-vous pour accéder au panneau admin</p>
        </div>

        {isBlocked ? (
          <div style={{ background: 'rgba(255,107,107,.1)', border: '1px solid rgba(255,107,107,.3)', borderRadius: 'var(--rayon)', padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔒</div>
            <p style={{ color: '#ff6b6b', fontSize: '0.9rem', lineHeight: 1.6 }}>
              Accès temporairement bloqué après 5 tentatives échouées.<br />
              Réessayez dans 15 minutes ou contactez l'administrateur.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', color: 'rgba(250,250,248,.8)', fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                Email
              </label>
              <input
                required type="email" value={email}
                onChange={e => setEmail(e.target.value)}
                style={inputStyle}
                placeholder="admin@miralocks.com"
                autoComplete="email"
                disabled={loading}
              />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', color: 'rgba(250,250,248,.8)', fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                Mot de passe
              </label>
              <input
                required type="password" value={password}
                onChange={e => setPassword(e.target.value)}
                style={inputStyle}
                placeholder="••••••••"
                autoComplete="current-password"
                disabled={loading}
              />
            </div>

            {error && (
              <div style={{ background: 'rgba(255,107,107,.1)', border: '1px solid rgba(255,107,107,.3)', borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1rem' }}>
                <p style={{ color: '#ff6b6b', fontSize: '0.88rem', textAlign: 'center', margin: 0 }}>
                  <i className="fas fa-exclamation-triangle" style={{ marginRight: '0.4rem' }} />
                  {error}
                </p>
              </div>
            )}

            {attempts > 0 && attempts < 5 && (
              <p style={{ color: 'rgba(250,250,248,.4)', fontSize: '0.8rem', textAlign: 'center', marginBottom: '1rem' }}>
                {5 - attempts} tentative(s) restante(s) avant blocage temporaire
              </p>
            )}

            <button type="submit" className="btn btn-or" disabled={loading || isBlocked} style={{ width: '100%', justifyContent: 'center' }}>
              {loading
                ? <><i className="fas fa-circle-notch fa-spin" style={{ marginRight: '0.5rem' }} />Connexion…</>
                : <><i className="fas fa-lock-open" style={{ marginRight: '0.5rem' }} />Se connecter</>
              }
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
