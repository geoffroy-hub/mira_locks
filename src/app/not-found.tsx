import Link from 'next/link'
import PageLayout from '@/components/PageLayout'

export default function NotFound() {
  return (
    <PageLayout>
      <div style={{
        minHeight: '80svh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1.5rem',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 560 }}>
          {/* Illustration */}
          <div style={{
            width: 120, height: 120,
            background: 'linear-gradient(135deg, var(--primaire), var(--primaire-clair))',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 2rem',
            fontSize: '3rem',
            boxShadow: '0 12px 40px rgba(21,23,61,.2)',
          }}>
            ✂️
          </div>

          {/* 404 */}
          <div style={{
            fontSize: 'clamp(5rem, 15vw, 9rem)',
            fontFamily: 'Playfair Display, serif',
            fontWeight: 900,
            lineHeight: 1,
            background: 'linear-gradient(135deg, var(--primaire), var(--primaire-clair))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '1rem',
          }}>
            404
          </div>

          <h1 style={{
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            color: 'var(--texte-titre)',
            marginBottom: '1rem',
            fontFamily: 'Playfair Display, serif',
          }}>
            Cette page s&apos;est perdue dans les locks 🌀
          </h1>

          <p style={{
            color: 'var(--gris-fonce)',
            fontSize: '1rem',
            lineHeight: 1.75,
            marginBottom: '2.5rem',
          }}>
            La page que vous cherchez n&apos;existe pas ou a été déplacée.<br />
            Pas de panique, on vous ramène à la maison.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="btn btn-or">
              <i className="fas fa-home" /> Retour à l&apos;accueil
            </Link>
            <Link href="/rendezvous" className="btn btn-vert">
              <i className="fas fa-calendar-plus" /> Réserver un RDV
            </Link>
          </div>

          <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid rgba(21,23,61,.08)' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--gris-fonce)', marginBottom: '0.75rem' }}>
              Ou accédez directement à :
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', fontSize: '0.88rem' }}>
              {[
                { href: '/services', label: 'Services & tarifs' },
                { href: '/gallery', label: 'Galerie' },
                { href: '/about', label: 'À propos' },
                { href: '/contact', label: 'Contact' },
              ].map(link => (
                <Link key={link.href} href={link.href} style={{ color: 'var(--primaire-clair)', fontWeight: 600 }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}
