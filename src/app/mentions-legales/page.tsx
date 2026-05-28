import PageLayout from '@/components/PageLayout'

export default function LegalPage() {
  return (
    <PageLayout>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primaire) 0%, var(--primaire-clair) 100%)',
        padding: '5rem 1.5rem 3rem', textAlign: 'center'
      }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', marginBottom: '0.75rem', fontFamily: 'Playfair Display, serif' }}>
          Mentions légales
        </h1>
      </div>

      <section className="section" style={{ background: 'var(--blanc)' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          
          <div style={{ marginBottom: '3rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>1. Éditeur du site</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              <strong>Dénomination sociale :</strong> Miralocks<br />
              <strong>Fondatrice :</strong> Akossiwa Miriam ABOTCHI<br />
              <strong>Adresse :</strong> Agoè Cacaveli, près de l'école La Source, Lomé, Togo<br />
              <strong>Téléphone :</strong> +228 97 98 90 01<br />
              <strong>Site web :</strong> miralocks.com
            </p>
          </div>

          <div style={{ marginBottom: '3rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>2. Hébergement</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Ce site est hébergé par Hostinger International Ltd<br />
              61 Lordou Vironos Street, 6023 Larnaca, Chypre<br />
              <strong>Site :</strong> www.hostinger.com
            </p>
          </div>

          <div style={{ marginBottom: '3rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>3. Propriété intellectuelle</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              L'ensemble des contenus présents sur ce site (textes, images, vidéos, logos) est la propriété exclusive de Miralocks, sauf mention contraire. Toute reproduction, distribution ou utilisation sans autorisation écrite préalable est interdite.
            </p>
          </div>

          <div style={{ marginBottom: '3rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>4. Responsabilité</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Miralocks ne saurait être tenu responsable des dommages directs ou indirects résultant de l'utilisation de ce site.<br />
              Les informations présentées sont données à titre indicatif et peuvent être modifiées sans préavis.
            </p>
          </div>

          <div style={{ marginBottom: '3rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>5. Cookies</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Ce site utilise des cookies pour améliorer l'expérience utilisateur et analyser le trafic. Vous pouvez gérer vos préférences via la bannière de cookies affichée lors de votre première visite. Consultez notre <a href="/confidentialite" style={{ color: 'var(--primaire-clair)', textDecoration: 'underline' }}>politique de confidentialité</a> pour plus d'informations.
            </p>
          </div>

          <div style={{ marginBottom: '3rem', background: '#fff', padding: '2rem', borderRadius: 'var(--rayon-lg)', boxShadow: 'var(--ombre)' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.4rem', marginBottom: '1rem' }}>6. Droit applicable</h2>
            <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Les présentes mentions légales sont soumises au droit togolais. Tout litige relatif à l'utilisation du site sera soumis à la compétence des tribunaux de Lomé, Togo.
            </p>
          </div>

        </div>
      </section>
    </PageLayout>
  )
}
