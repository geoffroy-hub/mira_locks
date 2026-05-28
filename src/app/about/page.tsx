import PageLayout from '@/components/PageLayout'
import Link from 'next/link'

export const metadata = { title: 'Notre Histoire | Miralocks' }

const valeurs = [
  { icon: '🌿', titre: 'Naturel', desc: 'Produits respectueux de vos cheveux naturels' },
  { icon: '💎', titre: 'Excellence', desc: 'Expertise et savoir-faire à chaque prestation' },
  { icon: '🤝', titre: 'Bienveillance', desc: 'Un accueil chaleureux et personnalisé' },
  { icon: '✨', titre: 'Créativité', desc: 'Des styles uniques qui vous ressemblent' },
]

const stats = [
  { nombre: '500+', label: 'Clientes satisfaites' },
  { nombre: '98%', label: 'Taux de satisfaction' },
  { nombre: '5+', label: 'Ans d\'expertise' },
  { nombre: '3', label: 'Spécialistes locks' },
]

export default function AboutPage() {
  return (
    <PageLayout>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primaire) 0%, var(--primaire-clair) 100%)',
        padding: '5rem 1.5rem 3rem',
        textAlign: 'center',
      }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', marginBottom: '0.75rem' }}>
          Notre Histoire
        </h1>
        <p style={{ color: 'rgba(250,250,248,.8)', fontSize: '1.1rem' }}>
          Passion, expertise et amour des cheveux naturels
        </p>
      </div>

      {/* Section Fondatrice */}
      <section className="section">
        <div className="container">
          {/* Photo + texte — responsive */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
            marginBottom: '3rem',
          }}>
            {/* Image */}
            <div style={{
              borderRadius: 'var(--rayon-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--ombre-lg)',
              aspectRatio: '3/4',
              background: 'var(--gris)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              maxWidth: '360px',
              margin: '0 auto',
              width: '100%',
              position: 'relative',
            }}>
              <img src="/assets/logo-or.png" alt="Miralocks" style={{ width: '55%', opacity: 0.25 }} />
              {/* Badge fondatrice */}
              <div style={{
                position: 'absolute',
                bottom: '1.25rem',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'linear-gradient(90deg, var(--primaire), var(--primaire-clair))',
                color: '#fff',
                borderRadius: '999px',
                padding: '0.5rem 1.25rem',
                fontSize: '0.85rem',
                fontWeight: 700,
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
              }}>
                ✦ Fondatrice &amp; Experte Locks
              </div>
            </div>

            {/* Texte */}
            <div>
              {/* Divider doré */}
              <div style={{ width: '50px', height: '3px', background: 'linear-gradient(90deg, var(--accent), var(--accent-clair))', borderRadius: '999px', marginBottom: '1.25rem' }} />
              <h2 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(1.6rem, 4vw, 2.2rem)',
                color: 'var(--texte-titre)',
                marginBottom: '1.25rem',
                lineHeight: 1.3,
              }}>
                Akossiwa Miriam <em style={{ color: 'var(--or)', fontStyle: 'normal' }}>ABOTCHI</em>
              </h2>
              <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, marginBottom: '1rem' }}>
                Fondatrice de l&apos;institut Miralocks, Akossiwa Miriam a développé une passion profonde pour les cheveux naturels africains. Après des années de formation et de pratique, elle a ouvert son salon à Lomé avec une mission claire : valoriser et sublimer les cheveux naturels togolais.
              </p>
              <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8, marginBottom: '1rem' }}>
                Spécialisée dans les techniques de locks — des Sisterlocks aux twists en passant par les crochets instantanés — elle forme régulièrement son équipe aux dernières innovations capillaires.
              </p>
              <p style={{ color: 'var(--gris-fonce)', lineHeight: 1.8 }}>
                Aujourd&apos;hui, Miralocks est reconnu comme la référence locks à Lomé, avec plus de 500 clientes satisfaites et un taux de satisfaction de 98%.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '1rem',
            marginBottom: '0',
          }}>
            {stats.map(s => (
              <div key={s.label} style={{
                background: 'linear-gradient(135deg, var(--primaire) 0%, var(--primaire-clair) 100%)',
                borderRadius: 'var(--rayon)',
                padding: '1.25rem 1rem',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: 'clamp(1.6rem, 5vw, 2.2rem)', fontWeight: 900, color: 'var(--accent)', fontFamily: 'Playfair Display, serif' }}>
                  {s.nombre}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)', marginTop: '0.25rem', lineHeight: 1.3 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Nos Valeurs</h2>
            <div className="divider" />
            <p style={{ color: 'var(--gris-fonce)', marginTop: '0.75rem' }}>Ce qui nous guide au quotidien</p>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.25rem',
          }}>
            {valeurs.map(v => (
              <div key={v.titre} style={{
                background: 'var(--blanc)',
                border: '1px solid rgba(21,23,61,.1)',
                borderRadius: 'var(--rayon)',
                padding: '1.75rem 1.25rem',
                textAlign: 'center',
                boxShadow: 'var(--ombre)',
              }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>{v.icon}</div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--or)', marginBottom: '0.5rem' }}>{v.titre}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--gris-fonce)', lineHeight: 1.5 }}>{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', marginBottom: '1rem', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
            Rejoignez la famille Miralocks
          </h2>
          <p style={{ color: 'var(--gris-fonce)', marginBottom: '2rem' }}>
            Prenez rendez-vous et laissez nos expertes sublimer vos cheveux naturels.
          </p>
          <Link href="/rendezvous" className="btn btn-or">Prendre rendez-vous</Link>
        </div>
      </section>
    </PageLayout>
  )
}
