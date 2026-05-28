'use client'
import { useState } from 'react'
import PageLayout from '@/components/PageLayout'

export default function ContactPage() {
  const [form, setForm] = useState({ nom: '', email: '', sujet: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e: any) => {
    e.preventDefault(); setSending(true)
    await new Promise(r => setTimeout(r, 1000))
    setSent(true); setSending(false)
  }

  const inputStyle: any = {
    width: '100%', padding: '0.75rem 1rem',
    border: '2px solid rgba(21,23,61,.15)',
    borderRadius: 'var(--rayon)', fontSize: '1rem',
    color: 'var(--noir)', background: '#fff',
    transition: 'border-color 0.25s', outline: 'none',
  }
  const labelStyle: any = {
    display: 'block', fontSize: '0.9rem',
    fontWeight: 600, color: 'var(--texte-titre)', marginBottom: '0.4rem',
  }

  const iconBox = (emoji: string) => ({
    width: 52, height: 52,
    background: 'rgba(21,23,61,.07)',
    borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '1.3rem', flexShrink: 0,
  } as any)

  return (
    <PageLayout>

      {/* ── Hero ───────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primaire) 0%, var(--primaire-clair) 100%)',
        padding: '5rem 1.5rem 3rem', textAlign: 'center',
      }}>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', color: '#fff', marginBottom: '0.75rem' }}>
          Contactez-nous
        </h1>
        <p style={{ color: 'rgba(250,250,248,.8)', fontSize: '1.1rem' }}>
          Notre équipe est à votre écoute
        </p>
      </div>

      {/* ── Section principale : infos + formulaire ─── */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>

            {/* ── Colonne gauche ── */}
            <div>
              <h2 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(1.6rem,3vw,2rem)',
                color: 'var(--texte-titre)',
                marginBottom: '2.5rem',
              }}>
                Retrouvez-nous
              </h2>

              {/* Adresse */}
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div style={iconBox('📍')}><span>📍</span></div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--texte-titre)', marginBottom: '0.35rem' }}>Adresse</h4>
                  <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.7 }}>
                    Agoè Cacaveli, près de l'école La Source<br />
                    En face du terrain — Lomé, Togo
                  </p>
                </div>
              </div>

              {/* Téléphone */}
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div style={iconBox('📞')}><span style={{ color: 'var(--primaire-clair)' }}>📞</span></div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--texte-titre)', marginBottom: '0.35rem' }}>Téléphone / WhatsApp</h4>
                  <a href="tel:+22897989001" style={{ color: 'var(--gris-fonce)', textDecoration: 'none' }}>
                    +228 97 98 90 01
                  </a>
                </div>
              </div>

              {/* Email */}
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div style={iconBox('✉️')}><span>✉️</span></div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--texte-titre)', marginBottom: '0.35rem' }}>Email</h4>
                  <a href="mailto:abotchimiriam@miralocks.com" style={{ color: 'var(--gris-fonce)', textDecoration: 'none' }}>
                    abotchimiriam@miralocks.com
                  </a>
                </div>
              </div>

              {/* Horaires */}
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div style={iconBox('🕐')}><span>🕐</span></div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--texte-titre)', marginBottom: '0.35rem' }}>Horaires d'ouverture</h4>
                  <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.7 }}>
                    Mardi – Samedi : 08h00 – 18h00<br />
                    Fermé Dimanche et Lundi
                  </p>
                </div>
              </div>

              {/* Réseaux sociaux */}
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', marginBottom: '2.5rem' }}>
                <div style={iconBox('📱')}><span>📱</span></div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--texte-titre)', marginBottom: '0.75rem' }}>Réseaux sociaux</h4>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {/* Instagram */}
                    <a href="https://instagram.com/miralocks_togo" target="_blank" rel="noopener noreferrer"
                      style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', color: '#fff', textDecoration: 'none' }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    </a>
                    {/* Facebook */}
                    <a href="https://facebook.com/miralocks" target="_blank" rel="noopener noreferrer"
                      style={{ width: 48, height: 48, borderRadius: 14, background: '#1877F2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', color: '#fff', textDecoration: 'none' }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    </a>
                    {/* TikTok */}
                    <a href="https://tiktok.com/@miralocks" target="_blank" rel="noopener noreferrer"
                      style={{ width: 48, height: 48, borderRadius: 14, background: '#010101', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textDecoration: 'none' }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/></svg>
                    </a>
                    {/* WhatsApp */}
                    <a href="https://wa.me/22897989001" target="_blank" rel="noopener noreferrer"
                      style={{ width: 48, height: 48, borderRadius: 14, background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textDecoration: 'none' }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* ── Carte Google Maps + boutons ── */}
              <div>
                {/* Boutons */}
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'nowrap' }}>
                  <a
                    href="https://maps.google.com/?q=Institut+Miralocks+Lomé+Togo"
                    target="_blank" rel="noopener noreferrer"
                    className="btn"
                    style={{
                      flex: 1, justifyContent: 'center', whiteSpace: 'nowrap',
                      background: 'var(--primaire)', color: '#fff',
                      padding: '0.55rem 0.5rem', fontSize: '0.88rem', gap: '0.35rem',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    Google Maps
                  </a>
                  <a
                    href="https://maps.apple.com/?q=Institut+Miralocks+Lomé+Togo"
                    target="_blank" rel="noopener noreferrer"
                    className="btn"
                    style={{
                      flex: 1, justifyContent: 'center', whiteSpace: 'nowrap',
                      background: '#fff', color: '#000',
                      border: '1.5px solid rgba(0,0,0,.15)',
                      padding: '0.55rem 0.5rem', fontSize: '0.88rem', gap: '0.35rem',
                      boxShadow: '0 2px 8px rgba(0,0,0,.08)',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                    Apple Maps
                  </a>
                </div>

                {/* Iframe */}
                <div style={{ borderRadius: 'var(--rayon-lg)', overflow: 'hidden', boxShadow: 'var(--ombre-lg)', border: '1px solid rgba(21,23,61,.1)' }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d1.1784!3d6.2143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023e1c113b32f8b%3A0x3aafc8b06f4bfe78!2sInstitut%20Miralocks!5e0!3m2!1sfr!2stg!4v1700000000000!5m2!1sfr!2stg"
                    width="100%" height="320"
                    style={{ border: 0, display: 'block' }}
                    allowFullScreen loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Carte Institut Miralocks – Lomé, Togo"
                  />
                  {/* Adresse sous la carte */}
                  <div style={{ background: '#fff', padding: '0.6rem 1rem', borderTop: '1px solid rgba(21,23,61,.08)', fontSize: '0.82rem', color: 'var(--gris-fonce)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span style={{ color: '#EA4335' }}>📍</span>
                    Agoè Cacaveli, près de l'école La Source — Lomé, Togo
                  </div>
                </div>
              </div>
            </div>

            {/* ── Colonne droite : formulaire ── */}
            <div style={{ background: 'var(--gris)', borderRadius: 'var(--rayon-lg)', padding: '2.5rem', boxShadow: 'var(--ombre)' }}>
              {sent ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>✅</div>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', marginBottom: '0.5rem' }}>Message envoyé !</h3>
                  <p style={{ color: 'var(--gris-fonce)' }}>Nous vous répondrons dans les plus brefs délais.</p>
                  <button onClick={() => setSent(false)} className="btn btn-or" style={{ marginTop: '1.5rem' }}>
                    Nouveau message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1.75rem' }}>
                    Envoyer un message
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <label style={labelStyle}>Nom *</label>
                      <input required style={inputStyle} value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} placeholder="Votre nom" />
                    </div>
                    <div>
                      <label style={labelStyle}>Email *</label>
                      <input required type="email" style={inputStyle} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="votre@email.com" />
                    </div>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={labelStyle}>Sujet</label>
                    <input style={inputStyle} value={form.sujet} onChange={e => setForm({ ...form, sujet: e.target.value })} placeholder="Sujet de votre message" />
                  </div>
                  <div style={{ marginBottom: '1.75rem' }}>
                    <label style={labelStyle}>Message *</label>
                    <textarea required style={{ ...inputStyle, minHeight: 150, resize: 'vertical' }} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Votre message..." />
                  </div>
                  <button type="submit" className="btn btn-or" disabled={sending} style={{ width: '100%', justifyContent: 'center' }}>
                    {sending ? 'Envoi en cours…' : 'Envoyer le message'}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

    </PageLayout>
  )
}
