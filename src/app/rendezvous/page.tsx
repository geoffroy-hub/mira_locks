'use client'
import { useState, useEffect } from 'react'
import PageLayout from '@/components/PageLayout'
import { db } from '@/lib/supabase'

export default function RendezvousPage() {
  const [services, setServices] = useState<any[]>([])
  const [form, setForm] = useState({ client_nom: '', client_email: '', client_tel: '', service_id: '', service_nom: '', date_rdv: '', heure: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    db.services.list(true).then(setServices).catch(() => {})
  }, [])

  const heures = ['08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30']

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setSending(true); setError('')
    try {
      const selectedService = services.find(s => s.id === form.service_id)
      await db.rdv.create({
        client_nom: form.client_nom,
        client_email: form.client_email,
        client_tel: form.client_tel,
        service_id: form.service_id || undefined,
        service_nom: selectedService?.nom || form.service_nom,
        date_rdv: form.date_rdv,
        heure: form.heure,
      })
      setSent(true)
    } catch (err: any) {
      setError(err.message || 'Erreur lors de l\'envoi.')
    } finally {
      setSending(false)
    }
  }

  const inputStyle = { width: '100%', padding: '0.75rem 1rem', border: '2px solid rgba(21,23,61,.2)', borderRadius: 'var(--rayon)', fontSize: '1rem', color: 'var(--noir)', background: 'var(--gris)', transition: 'border-color 0.25s' }
  const labelStyle = { display: 'block', fontSize: '0.9rem', fontWeight: 600, color: 'var(--texte-titre)', marginBottom: '0.4rem' }

  return (
    <PageLayout>
      <div style={{ background: 'linear-gradient(135deg, var(--primaire) 0%, var(--primaire-clair) 100%)', padding: '5rem 1.5rem 3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', marginBottom: '0.75rem' }}>Prendre rendez-vous</h1>
        <p style={{ color: 'rgba(250,250,248,.8)', fontSize: '1.1rem' }}>Réservez votre séance en ligne, c&apos;est simple et rapide</p>
      </div>
      <section className="section">
        <div className="container" style={{ maxWidth: 640 }}>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--gris)', borderRadius: 'var(--rayon-lg)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', marginBottom: '1rem' }}>Demande envoyée !</h2>
              <p style={{ color: 'var(--gris-fonce)' }}>Nous vous confirmerons votre rendez-vous par email ou WhatsApp très bientôt.</p>
              <a href="https://wa.me/22897989001" target="_blank" rel="noopener noreferrer" className="btn btn-or" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
                Nous écrire sur WhatsApp
              </a>
            </div>
          ) : (
            <div style={{ background: 'var(--gris)', borderRadius: 'var(--rayon-lg)', padding: '2rem', boxShadow: 'var(--ombre)' }}>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={labelStyle}>Nom complet *</label>
                    <input required style={inputStyle} value={form.client_nom} onChange={e => setForm({...form, client_nom: e.target.value})} placeholder="Ex: Amira Koffi" />
                  </div>
                  <div>
                    <label style={labelStyle}>Téléphone</label>
                    <input style={inputStyle} value={form.client_tel} onChange={e => setForm({...form, client_tel: e.target.value})} placeholder="+228 XX XX XX XX" />
                  </div>
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>Email *</label>
                  <input required type="email" style={inputStyle} value={form.client_email} onChange={e => setForm({...form, client_email: e.target.value})} placeholder="votre@email.com" />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>Service souhaité</label>
                  <select style={inputStyle} value={form.service_id} onChange={e => setForm({...form, service_id: e.target.value})}>
                    <option value="">-- Choisir un service --</option>
                    {services.map(s => <option key={s.id} value={s.id}>{s.nom}{s.prix ? ` — ${Number(s.prix).toLocaleString('fr')} XOF` : ''}</option>)}
                    <option value="autre">Autre / Je ne sais pas encore</option>
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label style={labelStyle}>Date souhaitée *</label>
                    <input required type="date" style={inputStyle} value={form.date_rdv} onChange={e => setForm({...form, date_rdv: e.target.value})} min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div>
                    <label style={labelStyle}>Heure souhaitée *</label>
                    <select required style={inputStyle} value={form.heure} onChange={e => setForm({...form, heure: e.target.value})}>
                      <option value="">-- Heure --</option>
                      {heures.map(h => <option key={h} value={h}>{h}</option>)}
                    </select>
                  </div>
                </div>
                {error && <p style={{ color: '#e53935', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</p>}
                <button type="submit" className="btn btn-or" disabled={sending} style={{ width: '100%', justifyContent: 'center' }}>
                  {sending ? 'Envoi en cours...' : 'Confirmer ma demande'}
                </button>
                <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--gris-fonce)', marginTop: '1rem' }}>
                  Ou contactez-nous directement :{' '}
                  <a href="https://wa.me/22897989001" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--or)', fontWeight: 600 }}>WhatsApp</a>
                </p>
              </form>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  )
}
