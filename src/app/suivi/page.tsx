'use client'
import { useState } from 'react'
import PageLayout from '@/components/PageLayout'

type Statut = 'en_attente' | 'confirme' | 'annule' | 'termine'

interface RdvResult {
  client_nom: string
  service_nom: string
  date_rdv: string
  heure: string
  statut: Statut
}

const statutConfig: Record<Statut, { label: string; emoji: string; color: string; bg: string }> = {
  en_attente: { label: 'En attente de confirmation', emoji: '⏳', color: '#92620a', bg: '#fef3c7' },
  confirme:   { label: 'Confirmé ✓',                 emoji: '✅', color: '#166534', bg: '#dcfce7' },
  annule:     { label: 'Annulé',                      emoji: '❌', color: '#991b1b', bg: '#fee2e2' },
  termine:    { label: 'Terminé',                     emoji: '🎉', color: '#1e40af', bg: '#dbeafe' },
}

export default function SuiviPage() {
  const [email, setEmail] = useState('')
  const [results, setResults] = useState<RdvResult[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true); setError(''); setResults(null)

    try {
      const res = await fetch(`/api/rdv/suivi?email=${encodeURIComponent(email)}`)
      if (!res.ok) throw new Error('Erreur serveur')
      const data = await res.json()
      setResults(data)
    } catch {
      setError('Une erreur est survenue. Réessayez ou contactez-nous sur WhatsApp.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    flex: 1, padding: '0.85rem 1.25rem',
    border: '2px solid rgba(21,23,61,.15)',
    borderRadius: 999, fontSize: '1rem',
    color: 'var(--noir)', background: 'var(--blanc)',
    outline: 'none',
  }

  return (
    <PageLayout>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, var(--primaire) 0%, var(--primaire-clair) 100%)', padding: '5rem 1.5rem 3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', marginBottom: '0.75rem' }}>
          Suivi de rendez-vous
        </h1>
        <p style={{ color: 'rgba(250,250,248,.8)', fontSize: '1.1rem' }}>
          Entrez votre email pour consulter l&apos;état de votre réservation
        </p>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 600 }}>

          {/* Formulaire recherche */}
          <div style={{ background: 'var(--gris)', borderRadius: 'var(--rayon-lg)', padding: '2rem', boxShadow: 'var(--ombre)', marginBottom: '2rem' }}>
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <input
                required
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={inputStyle}
              />
              <button
                type="submit"
                className="btn btn-vert"
                disabled={loading}
                style={{ flexShrink: 0 }}
              >
                {loading ? (
                  <><i className="fas fa-circle-notch fa-spin" /> Recherche…</>
                ) : (
                  <><i className="fas fa-search" /> Rechercher</>
                )}
              </button>
            </form>
          </div>

          {/* Erreur */}
          {error && (
            <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 'var(--rayon)', padding: '1rem 1.25rem', marginBottom: '1.5rem', color: '#991b1b', fontSize: '0.9rem' }}>
              <i className="fas fa-exclamation-circle" style={{ marginRight: '0.5rem' }} />{error}
            </div>
          )}

          {/* Résultats */}
          {results !== null && (
            results.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 2rem', background: 'var(--gris)', borderRadius: 'var(--rayon-lg)' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
                <h3 style={{ color: 'var(--texte-titre)', marginBottom: '0.75rem' }}>Aucun rendez-vous trouvé</h3>
                <p style={{ color: 'var(--gris-fonce)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Aucune réservation associée à cet email. Vérifiez l&apos;adresse ou contactez-nous.
                </p>
                <a href="https://wa.me/22897989001" target="_blank" rel="noopener noreferrer" className="btn btn-or">
                  <i className="fab fa-whatsapp" /> Contacter sur WhatsApp
                </a>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ color: 'var(--gris-fonce)', fontSize: '0.9rem' }}>
                  <strong>{results.length}</strong> rendez-vous trouvé{results.length > 1 ? 's' : ''} pour <strong>{email}</strong>
                </p>
                {results.map((rdv, i) => {
                  const cfg = statutConfig[rdv.statut] || statutConfig.en_attente
                  const dateFormatted = new Date(rdv.date_rdv).toLocaleDateString('fr-FR', {
                    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
                  })
                  return (
                    <div key={i} style={{ background: '#fff', borderRadius: 'var(--rayon-lg)', padding: '1.5rem', boxShadow: 'var(--ombre)', borderLeft: `4px solid ${cfg.color}` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--texte-titre)', fontSize: '1.05rem', marginBottom: '0.2rem' }}>
                            {rdv.client_nom}
                          </div>
                          <div style={{ fontSize: '0.88rem', color: 'var(--primaire-clair)', fontWeight: 600 }}>
                            <i className="fas fa-scissors" style={{ marginRight: '0.35rem' }} />
                            {rdv.service_nom || 'Service à définir'}
                          </div>
                        </div>
                        <span style={{ background: cfg.bg, color: cfg.color, padding: '0.3rem 0.85rem', borderRadius: 999, fontSize: '0.82rem', fontWeight: 700, flexShrink: 0 }}>
                          {cfg.emoji} {cfg.label}
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.88rem', color: 'var(--gris-fonce)' }}>
                        <span>
                          <i className="fas fa-calendar" style={{ color: 'var(--accent)', marginRight: '0.35rem' }} />
                          {dateFormatted}
                        </span>
                        <span>
                          <i className="fas fa-clock" style={{ color: 'var(--accent)', marginRight: '0.35rem' }} />
                          {rdv.heure}
                        </span>
                      </div>
                    </div>
                  )
                })}
                <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
                  <a href="https://wa.me/22897989001?text=Bonjour%20Miralocks%20!%20Je%20souhaite%20modifier%20mon%20rendez-vous." target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85rem', color: 'var(--gris-fonce)' }}>
                    Besoin de modifier ? <span style={{ color: 'var(--primaire-clair)', fontWeight: 600 }}>Contactez-nous sur WhatsApp →</span>
                  </a>
                </div>
              </div>
            )
          )}

        </div>
      </section>
    </PageLayout>
  )
}
