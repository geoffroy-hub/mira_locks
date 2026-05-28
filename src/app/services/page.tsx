import PageLayout from '@/components/PageLayout'
import Link from 'next/link'
import { db } from '@/lib/supabase'
import { buildMetadata, JsonLd, schemas } from '@/lib/seo'

export const revalidate = 60

export const metadata = buildMetadata({
  title: 'Services & Tarifs',
  description: 'Découvrez tous les services de Miralocks : création de locks, resserrage, entretien, coloration, tresses. Tarifs transparents à Lomé, Togo.',
  path: '/services',
  keywords: ['tarifs locks Lomé', 'prix resserrage locks', 'création dreadlocks Togo', 'entretien locks prix'],
})

export default async function ServicesPage() {
  let services: any[] = []
  try { services = await db.services.list(true) } catch {}

  const categories = [...new Set(services.map((s: any) => s.categorie || 'Général'))]

  // JSON-LD pour chaque service
  const serviceSchemas = services.map((s: any) =>
    schemas.service(s.nom, s.description || s.nom, s.prix)
  )
  const breadcrumb = schemas.breadcrumb([
    { name: 'Accueil', url: '/' },
    { name: 'Services & Tarifs', url: '/services' },
  ])

  return (
    <PageLayout>
      <JsonLd data={[breadcrumb, ...serviceSchemas]} />

      <nav aria-label="Fil d'Ariane" style={{ padding: '1rem 1.5rem', background: 'var(--gris)', fontSize: '0.85rem', color: 'var(--gris-fonce)' }}>
        <div className="container">
          <Link href="/" style={{ color: 'var(--or)' }}>Accueil</Link>
          <span style={{ margin: '0 0.5rem' }}>›</span>
          <span>Services & Tarifs</span>
        </div>
      </nav>

      <header style={{ background: 'linear-gradient(135deg,var(--primaire) 0%,var(--primaire-clair) 100%)', padding: '4rem 1.5rem 3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', color: '#fff', marginBottom: '0.75rem' }}>Services &amp; Tarifs</h1>
        <p style={{ color: 'rgba(250,250,248,.8)', fontSize: '1.1rem', maxWidth: 550, marginInline: 'auto' }}>
          Des soins capillaires d&apos;exception. Tarifs transparents, sans mauvaises surprises.
        </p>
      </header>

      <section className="section">
        <div className="container">
          {services.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--gris)', borderRadius: 'var(--rayon-lg)', color: 'var(--gris-fonce)' }}>
              <i className="fas fa-scissors" style={{ fontSize: '3rem', marginBottom: '1rem', display: 'block', color: 'var(--or)' }} />
              <p>Nos services sont en cours de mise à jour. Contactez-nous pour un devis personnalisé.</p>
              <a href="https://wa.me/22897989001" target="_blank" rel="noopener noreferrer" className="btn btn-or" style={{ marginTop: '1rem', display: 'inline-flex', gap: '0.5rem' }}>
                <i className="fab fa-whatsapp" /> Nous contacter
              </a>
            </div>
          ) : (
            <>
              {categories.map((cat: any) => {
                const catServices = services.filter((s: any) => (s.categorie || 'Général') === cat)
                return (
                  <div key={cat} style={{ marginBottom: '3rem' }}>
                    <div style={{ background: 'var(--primaire)', borderRadius: 'var(--rayon-lg)', padding: '1.25rem 1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <i className="fas fa-leaf" style={{ color: 'var(--or)', fontSize: '1.2rem' }} />
                      <h2 style={{ color: 'var(--or)', fontFamily: 'Playfair Display,serif', fontSize: '1.25rem', margin: 0 }}>{cat}</h2>
                    </div>
                    <div style={{ background: 'var(--gris)', borderRadius: 'var(--rayon)', overflow: 'hidden', border: '1px solid rgba(21,23,61,.08)' }}>
                      {catServices.map((s: any, idx: number) => (
                        <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', borderBottom: idx < catServices.length - 1 ? '1px solid rgba(0,0,0,.06)' : 'none', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <div>
                            <span style={{ fontWeight: 600, color: 'var(--texte-titre)', fontSize: '0.95rem' }}>{s.nom}</span>
                            {s.description && <p style={{ fontSize: '0.82rem', color: 'var(--gris-fonce)', marginTop: '0.2rem', maxWidth: 400 }}>{s.description}</p>}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                            {s.duree && <span style={{ fontSize: '0.82rem', color: 'var(--gris-fonce)' }}><i className="fas fa-clock" style={{ marginRight: '0.25rem' }} />{s.duree} min</span>}
                            {s.prix && <span style={{ fontWeight: 700, color: 'var(--or)', background: 'var(--primaire)', padding: '0.3rem 0.9rem', borderRadius: 999, fontSize: '0.9rem' }}>{Number(s.prix).toLocaleString('fr')} XOF</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}

              <div style={{ background: 'linear-gradient(135deg,var(--primaire),var(--primaire-clair))', borderRadius: 'var(--rayon-lg)', padding: '2.5rem', textAlign: 'center' }}>
                <h3 style={{ fontFamily: 'Playfair Display,serif', color: '#fff', marginBottom: '0.75rem', fontSize: '1.4rem' }}>Prête pour une nouvelle expérience ?</h3>
                <p style={{ color: 'rgba(250,250,248,.8)', marginBottom: '1.5rem' }}>Prenez rendez-vous en ligne ou contactez-nous pour un devis personnalisé.</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link href="/rendezvous" className="btn btn-or"><i className="fas fa-calendar-plus" /> Réserver maintenant</Link>
                  <a href="https://wa.me/22897989001" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 2rem', background: '#25D366', color: '#fff', borderRadius: 999, fontWeight: 700, fontSize: '0.95rem' }}>
                    <i className="fab fa-whatsapp" /> Devis WhatsApp
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </PageLayout>
  )
}
