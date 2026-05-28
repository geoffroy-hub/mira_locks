import Link from 'next/link'
import NewsletterForm from './NewsletterForm'

export default function Footer() {
  return (
    <>
      {/* Newsletter section */}
      <NewsletterForm variant="full" />

      <footer style={{ background: 'var(--footer-bg)', color: 'rgba(250,250,248,.8)', padding: '4rem 1.5rem 2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '2.5rem', paddingBottom: '2.5rem', borderBottom: '1px solid rgba(255,255,255,.1)' }}>

            {/* Brand */}
            <div>
              <div style={{ marginBottom: '1rem' }}>
                <img src="/assets/logo-transparent.webp" alt="Miralocks" style={{ width: 140, height: 'auto', opacity: 0.92 }} />
              </div>
              <p style={{ fontSize: '0.9rem', color: 'rgba(250,250,248,.6)', lineHeight: 1.7 }}>
                Spécialiste en création et entretien de locks à Lomé, Togo. Beauté naturelle, expertise et passion.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                {[
                  { href: 'https://www.instagram.com/institut_Miralocks', icon: 'fa-instagram', bg: 'radial-gradient(circle at 30% 107%,#fdf497,#fd5949 45%,#d6249f 60%,#285AEB 90%)' },
                  { href: 'https://www.facebook.com/mira.lachocote', icon: 'fa-facebook-f', bg: '#1877F2' },
                  { href: 'https://www.tiktok.com/@institut_mira_locks228', icon: 'fa-tiktok', bg: '#010101' },
                  { href: 'https://wa.me/22897989001', icon: 'fa-whatsapp', bg: '#25D366' },
                ].map(s => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer"
                    style={{ width: 46, height: 46, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: s.bg, color: '#fff', fontSize: '1.25rem' }}>
                    <i className={`fab ${s.icon}`} />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--or)', marginBottom: '1rem' }}>Navigation</h3>
              <ul style={{ listStyle: 'none' }}>
                {[
                  { href: '/', label: 'Accueil' },
                  { href: '/services', label: 'Services & Tarifs' },
                  { href: '/gallery', label: 'Galerie' },
                  { href: '/blog', label: 'Blog' },
                  { href: '/about', label: 'À propos' },
                  { href: '/rendezvous', label: 'Réserver un RDV' },
                  { href: '/avis', label: 'Laisser un avis' },
                ].map(link => (
                  <li key={link.href} style={{ marginBottom: '0.5rem' }}>
                    <Link href={link.href} style={{ color: 'rgba(250,250,248,.85)', fontSize: '0.9rem' }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--or)', marginBottom: '1rem' }}>Contact</h3>
              <p style={{ fontSize: '0.9rem', color: 'rgba(250,250,248,.7)', marginBottom: '0.5rem' }}>
                <i className="fas fa-map-marker-alt" style={{ color: 'var(--or)', marginRight: '0.5rem' }} />Agoè Cacaveli, Lomé, Togo
              </p>
              <p style={{ fontSize: '0.9rem', color: 'rgba(250,250,248,.7)', marginBottom: '0.5rem' }}>
                <i className="fas fa-phone" style={{ color: 'var(--or)', marginRight: '0.5rem' }} />+228 97 98 90 01
              </p>
              <p style={{ fontSize: '0.9rem', color: 'rgba(250,250,248,.7)', marginBottom: '0.5rem' }}>
                <i className="fas fa-envelope" style={{ color: 'var(--or)', marginRight: '0.5rem' }} />contact@miralocks.com
              </p>
              <p style={{ fontSize: '0.9rem', color: 'rgba(250,250,248,.7)' }}>
                <i className="fas fa-clock" style={{ color: 'var(--or)', marginRight: '0.5rem' }} />Mar–Sam : 8h–18h
              </p>
            </div>

            {/* Légal */}
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--or)', marginBottom: '1rem' }}>Légal</h3>
              <ul style={{ listStyle: 'none' }}>
                {[
                  { href: '/confidentialite', label: 'Politique de confidentialité' },
                  { href: '/mentions-legales', label: 'Mentions légales' },
                  { href: '/suivi', label: 'Suivi commande' },
                  { href: '/unsubscribe', label: 'Se désabonner' },
                ].map(link => (
                  <li key={link.href} style={{ marginBottom: '0.5rem' }}>
                    <Link href={link.href} style={{ color: 'rgba(250,250,248,.85)', fontSize: '0.9rem' }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem', color: 'rgba(250,250,248,.85)' }}>
            <span>© {new Date().getFullYear()} Institut Miralocks — Tous droits réservés</span>
            <span>Fait avec ❤️ à Lomé, Togo 🇹🇬</span>
          </div>
        </div>
      </footer>
    </>
  )
}
