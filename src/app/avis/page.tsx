'use client'
import { useState, useEffect } from 'react'
import PageLayout from '@/components/PageLayout'
import { db } from '@/lib/supabase'

const avisStatiques = [
  { id: 's1', nom: 'Afi K.', initiale: 'A', couleur: '#e53935', note: 5, date: 'Il y a 2 semaines · Lomé', commentaire: 'Akossiwa est une vraie artiste ! Mes locks sont parfaites, le soin est remarquable et l\'accueil chaleureux. Je recommande vivement !' },
  { id: 's2', nom: 'Kossiwa D.', initiale: 'K', couleur: '#2e7d32', note: 5, date: 'Il y a 1 mois · Lomé', commentaire: 'Meilleur salon locks de Lomé, sans hésitation. Personnel compétent, résultats impeccables, tarifs corrects.', verifie: true },
  { id: 's3', nom: 'Mawuli A.', initiale: 'M', couleur: '#f57f17', note: 5, date: 'Il y a 3 mois · Lomé', commentaire: 'J\'ai fait mes Sisterlocks ici il y a 1 an. Suivi excellent et résultats qui dépassent mes attentes. Merci Miralocks !' },
  { id: 's4', nom: 'Efua B.', initiale: 'E', couleur: '#6a1b9a', note: 5, date: 'Il y a 4 mois · Lomé', commentaire: 'Salon très professionnel, ambiance agréable. J\'ai refait mes locks et le résultat est magnifique. Je reviendrai !', verifie: true },
  { id: 's5', nom: 'Sena T.', initiale: 'S', couleur: '#00695c', note: 5, date: 'Il y a 5 mois · Lomé', commentaire: 'Service impeccable du début à la fin. Mon rendez-vous était ponctuel, les techniques maîtrisées, cheveux sublimés !' },
  { id: 's6', nom: 'Yawa M.', initiale: 'Y', couleur: '#1565c0', note: 5, date: 'Il y a 6 mois · Lomé', commentaire: 'Je recommande à 100%. Miriam est passionnée et ça se voit dans son travail. Mes locks n\'ont jamais été aussi belles.' },
]

function Etoiles({ note }: { note: number }) {
  return (
    <div style={{ display: 'flex', gap: '2px', marginBottom: '0.6rem' }}>
      {[1,2,3,4,5].map(n => (
        <span key={n} style={{ color: '#f9ab00', fontSize: '1rem' }}>★</span>
      ))}
    </div>
  )
}

function CarteAvis({ avis }: { avis: any }) {
  return (
    <div className="avis-card">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Avatar */}
          <div style={{
            width: '42px', height: '42px', borderRadius: '50%',
            background: avis.couleur,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 700, fontSize: '1rem',
            flexShrink: 0,
          }}>
            {avis.initiale}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <span className="avis-card-name">{avis.nom}</span>
              {avis.verifie && (
                <span style={{
                  width: '16px', height: '16px', borderRadius: '50%',
                  background: 'var(--accent)', display: 'inline-flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.6rem', color: 'var(--primaire)',
                  fontWeight: 'bold',
                }}>✓</span>
              )}
            </div>
            <div className="avis-card-date">{avis.date}</div>
          </div>
        </div>
        {/* Logo Google */}
        <div style={{ fontSize: '1.4rem', opacity: 0.9 }}>
          <svg width="20" height="20" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
        </div>
      </div>

      {/* Étoiles */}
      <Etoiles note={avis.note} />

      {/* Commentaire */}
      <p className="avis-card-comment">
        « {avis.commentaire} »
      </p>
    </div>
  )
}

export default function AvisPage() {
  const [form, setForm] = useState({ nom: '', note: 5, commentaire: '', service: '' })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [avisDB, setAvisDB] = useState<any[]>([])

  useEffect(() => {
    db.avis?.list?.().then((data: any) => {
      if (data && Array.isArray(data)) setAvisDB(data)
    }).catch(() => {})
  }, [])

  const handleSubmit = async (e: any) => {
    e.preventDefault(); setSending(true); setError('')
    try {
      await db.avis.create(form)
      setSent(true)
    } catch (err: any) {
      setError(err.message || 'Erreur')
    } finally { setSending(false) }
  }

  const inputStyle: any = {
    width: '100%', padding: '0.75rem 1rem',
    border: '2px solid rgba(21,23,61,.2)',
    borderRadius: 'var(--rayon)', fontSize: '1rem',
    color: 'var(--noir)', background: 'var(--gris)', outline: 'none'
  }
  const labelStyle: any = {
    display: 'block', fontSize: '0.9rem',
    fontWeight: 600, color: 'var(--texte-titre)', marginBottom: '0.4rem'
  }

  // Fusionner avis DB + statiques
  const tousAvis = [
    ...avisDB.map((a: any) => ({
      id: a.id,
      nom: a.nom,
      initiale: a.nom?.[0]?.toUpperCase() || 'A',
      couleur: '#982598',
      note: a.note,
      date: 'Récemment · Lomé',
      commentaire: a.commentaire,
    })),
    ...avisStatiques,
  ]

  return (
    <PageLayout>
      <style>{`
        .avis-summary-section {
          background: #111230;
          padding: 2rem 1.5rem;
          color: #ffffff;
          border-bottom: 1px solid rgba(228, 145, 201, 0.1);
        }
        .avis-grid-section {
          background: var(--blanc);
          padding: 4rem 1.5rem;
        }
        .avis-card {
          background: #ffffff;
          border-radius: 20px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          box-shadow: 0 10px 30px rgba(21,23,61,0.03), 0 2px 10px rgba(21,23,61,0.02);
          border: 1px solid rgba(21,23,61,0.03);
          transition: transform 0.3s cubic-bezier(.4,0,.2,1), box-shadow 0.3s cubic-bezier(.4,0,.2,1);
        }
        .avis-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(21,23,61,0.08);
        }
        .avis-card-name {
          color: var(--noir);
          font-weight: 700;
          font-size: 0.95rem;
        }
        .avis-card-date {
          color: var(--gris-fonce);
          font-size: 0.78rem;
        }
        .avis-card-comment {
          color: var(--noir);
          font-size: 0.9rem;
          line-height: 1.65;
          font-style: italic;
          opacity: 0.85;
        }
        [data-theme="dark"] .avis-grid-section {
          background: var(--blanc);
        }
        [data-theme="dark"] .avis-card {
          background: var(--gris);
          border-color: rgba(255, 62, 155, 0.08);
        }
      `}</style>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primaire) 0%, var(--primaire-clair) 100%)',
        padding: '5rem 1.5rem 3rem', textAlign: 'center'
      }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', marginBottom: '0.75rem' }}>
          Avis de nos clientes
        </h1>
        <p style={{ color: 'rgba(250,250,248,.8)', fontSize: '1.1rem' }}>
          Ce que pensent nos clientes de Miralocks
        </p>
      </div>

      {/* Résumé note globale */}
      <section className="avis-summary-section">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3.5rem', fontWeight: 900, color: '#fff', lineHeight: 1 }}>5,0</div>
            <div style={{ display: 'flex', gap: '3px', justifyContent: 'center', margin: '0.4rem 0' }}>
              {[1,2,3,4,5].map(n => <span key={n} style={{ color: '#f9ab00', fontSize: '1.3rem' }}>★</span>)}
            </div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem' }}>500+ avis Google</div>
          </div>
          <div style={{ width: '1px', height: '60px', background: 'rgba(255,255,255,0.15)' }} />
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', maxWidth: '240px' }}>
            <strong style={{ color: '#fff' }}>98% de satisfaction</strong><br/>
            Miralocks est la référence locks à Lomé
          </div>
        </div>
      </section>

      {/* Grille avis */}
      <section className="avis-grid-section">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
            marginBottom: '3rem',
          }}>
            {tousAvis.map(avis => (
              <CarteAvis key={avis.id} avis={avis} />
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section className="section">
        <div className="container" style={{ maxWidth: 600 }}>
          <div className="section-header">
            <h2>Partagez votre expérience</h2>
            <div className="divider" />
            <p style={{ color: 'var(--gris-fonce)', marginTop: '0.5rem' }}>
              Votre avis sera affiché après modération
            </p>
          </div>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--gris)', borderRadius: 'var(--rayon-lg)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⭐</div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', marginBottom: '1rem' }}>Merci pour votre avis !</h2>
              <p style={{ color: 'var(--gris-fonce)' }}>Votre avis sera affiché après modération. Merci de votre confiance !</p>
            </div>
          ) : (
            <div style={{ background: 'var(--gris)', borderRadius: 'var(--rayon-lg)', padding: '2rem', boxShadow: 'var(--ombre)' }}>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>Votre nom *</label>
                  <input required style={inputStyle} value={form.nom} onChange={e => setForm({...form, nom: e.target.value})} placeholder="Votre prénom et nom" />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>Note *</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {[1,2,3,4,5].map(n => (
                      <button key={n} type="button" onClick={() => setForm({...form, note: n})}
                        style={{ fontSize: '1.8rem', background: 'none', cursor: 'pointer', opacity: n <= form.note ? 1 : 0.3, transition: 'opacity 0.2s', color: '#f9ab00' }}>
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>Service reçu</label>
                  <input style={inputStyle} value={form.service} onChange={e => setForm({...form, service: e.target.value})} placeholder="Ex: Création de locks" />
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={labelStyle}>Votre commentaire *</label>
                  <textarea required style={{ ...inputStyle, minHeight: 120, resize: 'vertical' }} value={form.commentaire} onChange={e => setForm({...form, commentaire: e.target.value})} placeholder="Partagez votre expérience..." />
                </div>
                {error && <p style={{ color: '#e53935', marginBottom: '1rem' }}>{error}</p>}
                <button type="submit" className="btn btn-or" disabled={sending} style={{ width: '100%', justifyContent: 'center' }}>
                  {sending ? 'Envoi...' : 'Publier mon avis'}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  )
}
