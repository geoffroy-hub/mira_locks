import PageLayout from '@/components/PageLayout'

export default function PrivacyPage() {
  return (
    <PageLayout>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primaire) 0%, var(--primaire-clair) 100%)',
        padding: '5rem 1.5rem 3rem', textAlign: 'center'
      }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', marginBottom: '0.75rem', fontFamily: 'Playfair Display, serif' }}>
          Politique de Confidentialité
        </h1>
      </div>

      <section className="section" style={{ background: 'var(--blanc)' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          
          <p style={{ color: 'var(--gris-fonce)', fontStyle: 'italic', fontSize: '0.9rem', marginBottom: '3rem', textAlign: 'center' }}>
            Dernière mise à jour : Janvier 2025
          </p>

          <div style={{ marginBottom: '2.5rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>1. Responsable du traitement</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Miralocks, représenté par Akossiwa Miriam ABOTCHI, Agoè Cacaveli, Lomé, Togo.<br />
              <strong>Contact :</strong> +228 97 98 90 01
            </p>
          </div>

          <div style={{ marginBottom: '2.5rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>2. Données collectées</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '0.5rem' }}>
              Nous collectons les données suivantes :
            </p>
            <ul style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem', listStyleType: 'none', paddingLeft: 0 }}>
              <li style={{ paddingLeft: '1.5rem', marginBottom: '0.5rem', position: 'relative' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--primaire-clair)' }}>•</span>
                <strong>Formulaire de RDV :</strong> nom, téléphone, service souhaité, date, message
              </li>
              <li style={{ paddingLeft: '1.5rem', position: 'relative' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--primaire-clair)' }}>•</span>
                <strong>Données de navigation :</strong> pages visitées, durée, appareil (via cookies analytiques)
              </li>
            </ul>
          </div>

          <div style={{ marginBottom: '2.5rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>3. Finalités du traitement</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '0.5rem' }}>
              Vos données sont utilisées pour :
            </p>
            <ul style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem', listStyleType: 'none', paddingLeft: 0 }}>
              <li style={{ paddingLeft: '1.5rem', marginBottom: '0.5rem', position: 'relative' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--primaire-clair)' }}>•</span>
                Gérer vos réservations et prises de rendez-vous
              </li>
              <li style={{ paddingLeft: '1.5rem', marginBottom: '0.5rem', position: 'relative' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--primaire-clair)' }}>•</span>
                Vous contacter concernant nos services
              </li>
              <li style={{ paddingLeft: '1.5rem', position: 'relative' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--primaire-clair)' }}>•</span>
                Améliorer notre site et nos services
              </li>
            </ul>
          </div>

          <div style={{ marginBottom: '2.5rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>4. Cookies</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '0.5rem' }}>
              Ce site utilise :
            </p>
            <ul style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem', listStyleType: 'none', paddingLeft: 0, marginBottom: '1rem' }}>
              <li style={{ paddingLeft: '1.5rem', marginBottom: '0.5rem', position: 'relative' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--primaire-clair)' }}>•</span>
                <strong>Cookies fonctionnels :</strong> essentiels au bon fonctionnement (préférences, session)
              </li>
              <li style={{ paddingLeft: '1.5rem', position: 'relative' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--primaire-clair)' }}>•</span>
                <strong>Cookies analytiques :</strong> pour comprendre comment vous utilisez notre site
              </li>
            </ul>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Vous pouvez refuser les cookies non essentiels via la bannière de consentement.
            </p>
          </div>

          <div style={{ marginBottom: '2.5rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>5. Conservation des données</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Les données de prise de rendez-vous sont conservées 1 an. Les données analytiques sont anonymisées après 26 mois.
            </p>
          </div>

          <div style={{ marginBottom: '2.5rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>6. Vos droits</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Conformément aux lois applicables, vous disposez d'un droit d'accès, de rectification, de suppression et de portabilité de vos données. Contactez-nous au <strong>+228 97 98 90 01</strong> pour exercer ces droits.
            </p>
          </div>

          <div style={{ marginBottom: '2.5rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>7. Sécurité</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé.
            </p>
          </div>

        </div>
      </section>
    </PageLayout>
  )
}
