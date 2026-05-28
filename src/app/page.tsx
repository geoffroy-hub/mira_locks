import PageLayout from '@/components/PageLayout'
import Link from 'next/link'
import { db } from '@/lib/supabase'
import { buildMetadata, JsonLd, schemas } from '@/lib/seo'

export const revalidate = 60

export const metadata = buildMetadata({
  title: 'Spécialiste Locks à Lomé, Togo',
  description: 'Miralocks, salon expert en création, entretien et transformation de locks à Lomé, Togo. Beauté naturelle, expertise et passion depuis 5 ans.',
  path: '/',
  keywords: ['salon locks Lomé', 'dreadlocks Togo', 'coiffure afro Lomé', 'resserrage locks', 'création locks Togo'],
})

const faqData = [
  { question: 'Combien coûte la création de locks à Miralocks ?', answer: 'Les prix varient selon la longueur et l\'épaisseur de vos cheveux, à partir de 15 000 XOF. Contactez-nous pour un devis personnalisé.' },
  { question: 'Combien de temps dure une séance de resserrage ?', answer: 'Une séance de resserrage dure en moyenne entre 2 et 5 heures selon le nombre et la longueur de vos locks.' },
  { question: 'Est-ce qu\'on peut prendre rendez-vous en ligne ?', answer: 'Oui ! Vous pouvez réserver directement sur notre site via la page Rendez-vous, ou nous contacter via WhatsApp au +228 97 98 90 01.' },
  { question: 'Où est situé le salon Miralocks ?', answer: 'Miralocks est situé à Agoè Cacaveli, près de l\'école La Source, à Lomé, Togo. Nous sommes ouverts du mardi au samedi de 8h à 18h.' },
]

async function getData() {
  try {
    const [services, avis, photos] = await Promise.all([
      db.services.list(true),
      db.avis.list(true),
      db.galerie.list(true),
    ])
    return {
      services: services.slice(0, 4),
      avis: avis.slice(0, 6),
      photos: photos.filter((p: any) => p.url && p.type !== 'video').slice(0, 6),
    }
  } catch {
    return { services: [], avis: [], photos: [] }
  }
}

export default async function HomePage() {
  const { services, avis, photos } = await getData()

  return (
    <PageLayout>
      <JsonLd data={schemas.faq(faqData)} />

      {/* Hero — split: texte gauche + image droite */}
      <section style={{ minHeight: '100svh', background: 'linear-gradient(135deg, var(--primaire) 0%, #1a1040 50%, #2d0a3e 100%)', display: 'flex', alignItems: 'center', paddingTop: 'calc(60px + 1.5rem)', paddingBottom: '2rem', position: 'relative', overflow: 'hidden' }}>
        {/* Cercles déco fond */}
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '45vw', height: '45vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(152,37,152,.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: '35vw', height: '35vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(228,145,201,.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div id="hero-grid" className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center', width: '100%' }}>

          {/* Gauche — texte */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,.08)', border: '1px solid rgba(228,145,201,.35)', color: 'var(--accent)', padding: '0.4rem 1rem', borderRadius: 999, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.75rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
              Lomé · Togo · Spécialiste Locks
            </div>
            <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', color: '#fff', lineHeight: 1.1, marginBottom: '1.25rem', fontFamily: 'Playfair Display, serif' }}>
              L&apos;art des locks,{' '}
              <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>sublimé</em>
              <br />pour vous
            </h1>
            <p style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)', color: 'rgba(250,250,248,.75)', marginBottom: '2.5rem', lineHeight: 1.75, maxWidth: 440 }}>
              Création, entretien, resserrage et coloration de locks à Lomé. Révélez la beauté naturelle de vos cheveux.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'nowrap', marginBottom: '2.5rem' }}>
              <Link href="/rendezvous" className="btn btn-or" style={{ padding: '0.75rem 1.25rem', whiteSpace: 'nowrap' }}><i className="fas fa-calendar-plus" /> Réserver un RDV</Link>
              <Link href="/gallery" className="btn btn-vert" style={{ padding: '0.75rem 1.25rem', whiteSpace: 'nowrap' }}><i className="fas fa-images" /> Voir la galerie</Link>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ display: 'flex' }}>
                  {['#E491C9','#982598','#C9A84C','#E491C9','#982598'].map((c, i) => (
                    <div key={i} style={{ width: 30, height: 30, borderRadius: '50%', background: c, border: '2px solid rgba(255,255,255,.3)', marginLeft: i > 0 ? -8 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.65rem', fontWeight: 700 }}>
                      {['A','F','M','S','K'][i]}
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ color: '#fff', fontSize: '0.82rem', fontWeight: 700 }}>500+ clientes</div>
                  <div style={{ color: 'rgba(250,250,248,.5)', fontSize: '0.75rem' }}>nous font confiance</div>
                </div>
              </div>
              <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,.15)' }} />
              <div>
                <div style={{ color: '#f9ab00', fontSize: '0.95rem', letterSpacing: 2 }}>★★★★★</div>
                <div style={{ color: 'rgba(250,250,248,.5)', fontSize: '0.75rem' }}>4.8 · Note moyenne</div>
              </div>
            </div>
          </div>

          {/* Droite — image */}
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center' }}>
            {photos.length > 0 ? (
              <div id="hero-img-main" style={{ position: 'relative', width: '100%', maxWidth: 420 }}>
                <div style={{ borderRadius: '2rem', overflow: 'hidden', aspectRatio: '3/4', boxShadow: '0 32px 80px rgba(0,0,0,.5), 0 0 0 1px rgba(228,145,201,.2)', position: 'relative' }}>
                  <img src={photos[0].url} alt={photos[0].titre || 'Réalisation Miralocks'} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(to top, rgba(21,23,61,.8), transparent)' }} />
                  {photos[0].titre && (
                    <div style={{ position: 'absolute', bottom: '1rem', left: '1.25rem', right: '1.25rem' }}>
                      <span style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem' }}>{photos[0].titre}</span>
                    </div>
                  )}
                </div>
                {photos[1] && (
                  <div style={{ position: 'absolute', bottom: '1.5rem', right: '-1.25rem', width: 110, height: 110, borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,.4)', border: '3px solid rgba(228,145,201,.4)' }}>
                    <img src={photos[1].url} alt={photos[1].titre || 'Réalisation'} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}
                <div style={{ position: 'absolute', top: '1.5rem', left: '-1rem', background: 'rgba(21,23,61,.9)', backdropFilter: 'blur(8px)', border: '1px solid rgba(228,145,201,.3)', borderRadius: '1rem', padding: '0.6rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.2rem' }}>✂️</span>
                  <div>
                    <div style={{ color: '#fff', fontSize: '0.78rem', fontWeight: 700 }}>5 ans</div>
                    <div style={{ color: 'rgba(250,250,248,.5)', fontSize: '0.68rem' }}>d&apos;expertise</div>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ width: '100%', maxWidth: 420, aspectRatio: '3/4', borderRadius: '2rem', background: 'rgba(255,255,255,.05)', border: '2px dashed rgba(228,145,201,.3)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: 'rgba(250,250,248,.4)' }}>
                <i className="fas fa-camera" style={{ fontSize: '3rem' }} />
                <span style={{ fontSize: '0.9rem' }}>Photo à venir</span>
              </div>
            )}
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)', color: 'var(--accent)', fontSize: '1.3rem', animation: 'bounce 2s ease-in-out infinite' }}>
          <i className="fas fa-chevron-down" />
        </div>

        <style>{`
          @media (max-width: 768px) {
            #hero-grid {
              grid-template-columns: 1fr !important;
              gap: 2rem !important;
              padding-bottom: 3rem;
            }
            #hero-grid > div:first-child {
              text-align: center;
              padding: 0 1.25rem;
            }
            #hero-grid > div:first-child > div:last-child {
              justify-content: center;
            }
            #hero-grid > div:last-child {
              display: flex !important;
              justify-content: center;
              padding: 0 1.25rem;
            }
            #hero-img-main {
              max-width: 300px !important;
              margin: 0 auto;
              padding: 0 1.25rem;
            }
            #hero-img-main > div:nth-child(2) {
              right: 0 !important;
            }
          }
        `}</style>
      </section>

      {/* Stats */}
      <section aria-label="Chiffres clés" style={{ background: 'var(--primaire)', padding: '3rem 1.5rem', display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
        {[{ value: '500+', label: 'Clientes satisfaites' }, { value: '5 ans', label: "D'expertise" }, { value: '4.8★', label: 'Note moyenne' }, { value: '20+', label: 'Prestations' }].map(s => (
          <div key={s.label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(2rem,5vw,3rem)', color: 'var(--or)', fontFamily: 'Playfair Display,serif', fontWeight: 700 }}>{s.value}</div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(250,250,248,.75)', marginTop: '0.25rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* Services */}
      {services.length > 0 && (
        <section className="section" aria-labelledby="services-heading">
          <div className="container">
            <div className="section-header">
              <h2 id="services-heading">Nos prestations</h2>
              <div className="divider" />
              <p style={{ color: 'var(--gris-fonce)' }}>Des soins capillaires d&apos;exception pour révéler votre beauté naturelle</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '1.5rem' }}>
              {services.map(service => (
                <article key={service.id} style={{ background: 'var(--gris)', borderRadius: 'var(--rayon-lg)', border: '1px solid rgba(21,23,61,.1)', overflow: 'hidden' }}>
                  <div style={{ background: 'var(--primaire)', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: 48, height: 48, background: 'rgba(201,168,76,.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>
                      <i className="fas fa-scissors" style={{ color: 'var(--or)' }} />
                    </div>
                    <h3 style={{ color: 'var(--or)', fontFamily: 'Playfair Display,serif' }}>{service.nom}</h3>
                  </div>
                  <div style={{ padding: '1.25rem' }}>
                    {service.description && <p style={{ fontSize: '0.9rem', color: 'var(--gris-fonce)', marginBottom: '1rem' }}>{service.description}</p>}
                    {service.prix && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 700, color: 'var(--or)' }}>{Number(service.prix).toLocaleString('fr')} XOF</span>
                        {service.duree && <span style={{ fontSize: '0.85rem', color: 'var(--gris-fonce)' }}>{service.duree} min</span>}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <Link href="/services" className="btn btn-vert">Voir tous les services →</Link>
            </div>
          </div>
        </section>
      )}

      {/* Réalisations */}
      <section className="section section-alt" aria-labelledby="realisations-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="realisations-heading">Nos réalisations</h2>
            <div className="divider" />
            <p style={{ color: 'var(--gris-fonce)' }}>Un aperçu de notre travail — chaque lock raconte une histoire</p>
          </div>

          {photos.length > 0 ? (
            <>
              {/* Grille masonry-style */}
              <div id="grid-realisations" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gridTemplateRows: 'auto',
                gap: '0.75rem',
              }}>
                {photos.slice(0, 6).map((photo: any, i: number) => (
                  <div
                    key={photo.id}
                    style={{
                      gridColumn: i === 0 ? 'span 2' : 'span 1',
                      gridRow: i === 0 ? 'span 2' : 'span 1',
                      borderRadius: 'var(--rayon-lg)',
                      overflow: 'hidden',
                      position: 'relative',
                      aspectRatio: i === 0 ? '4/3' : '1/1',
                      background: 'var(--gris)',
                      boxShadow: 'var(--ombre)',
                    }}
                  >
                    <img
                      src={photo.url}
                      alt={photo.titre || `Réalisation Miralocks ${i + 1}`}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform 0.4s ease',
                      }}
                    />
                    {/* Overlay au hover */}
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(to top, rgba(21,23,61,.75) 0%, transparent 50%)',
                      opacity: 0,
                      transition: 'opacity 0.3s',
                      display: 'flex',
                      alignItems: 'flex-end',
                      padding: '1rem',
                    }}
                      className="photo-overlay"
                    >
                      {photo.titre && (
                        <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 600 }}>
                          {photo.titre}
                        </span>
                      )}
                    </div>
                    {photo.categorie && (
                      <span style={{
                        position: 'absolute', top: 10, left: 10,
                        background: 'rgba(21,23,61,.85)',
                        color: 'var(--or)',
                        fontSize: '0.72rem', fontWeight: 700,
                        padding: '3px 10px', borderRadius: 999,
                      }}>
                        {photo.categorie}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Fallback mobile : grille 2 colonnes */}
              <style>{`
                @media (max-width: 640px) {
                  #grid-realisations {
                    grid-template-columns: repeat(2, 1fr) !important;
                  }
                  #grid-realisations > div:first-child {
                    grid-column: span 2 !important;
                    grid-row: span 1 !important;
                  }
                }
                #grid-realisations > div:hover img { transform: scale(1.05); }
                #grid-realisations > div:hover .photo-overlay { opacity: 1; }
              `}</style>

              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <Link href="/gallery" className="btn btn-vert">
                  <i className="fas fa-images" /> Voir toute la galerie
                </Link>
              </div>
            </>
          ) : (
            /* Fallback si pas encore de photos en DB */
            <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--gris)', borderRadius: 'var(--rayon-lg)', color: 'var(--gris-fonce)' }}>
              <i className="fas fa-camera" style={{ fontSize: '3rem', marginBottom: '1rem', display: 'block', color: 'var(--accent)', opacity: 0.5 }} />
              <p style={{ marginBottom: '1.25rem' }}>Les photos de réalisations arrivent bientôt !</p>
              <a href="https://www.instagram.com/institut_Miralocks" target="_blank" rel="noopener noreferrer" className="btn btn-or">
                <i className="fab fa-instagram" /> Suivez-nous sur Instagram
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Avis */}
      {avis.length > 0 && (
        <section className="section section-alt" aria-labelledby="avis-heading">
          <div className="container">
            <div className="section-header">
              <h2 id="avis-heading">Ce que disent nos clientes</h2>
              <div className="divider" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '1.25rem' }}>
              {avis.map(a => (
                <article key={a.id} itemScope itemType="https://schema.org/Review" style={{ background: '#fff', borderRadius: 16, padding: '1.4rem 1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--primaire)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem' }}>
                      {a.nom.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div itemProp="author" itemScope itemType="https://schema.org/Person" style={{ fontWeight: 700, fontSize: '0.93rem', color: 'var(--texte-titre)' }}>
                        <span itemProp="name">{a.nom}</span>
                      </div>
                      <div itemProp="reviewRating" itemScope itemType="https://schema.org/Rating" style={{ color: '#f9ab00', fontSize: '1rem' }}>
                        <meta itemProp="ratingValue" content={String(a.note)} />
                        <meta itemProp="bestRating" content="5" />
                        {'★'.repeat(a.note)}{'☆'.repeat(5 - a.note)}
                      </div>
                    </div>
                  </div>
                  <p itemProp="reviewBody" style={{ color: 'var(--gris-fonce)', fontStyle: 'italic', fontSize: '0.9rem', lineHeight: 1.65 }}>&ldquo;{a.commentaire}&rdquo;</p>
                </article>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <Link href="/avis" className="btn btn-vert">Laisser un avis →</Link>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-heading">
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="section-header">
            <h2 id="faq-heading">Questions fréquentes</h2>
            <div className="divider" />
          </div>
          <div>
            {faqData.map((faq, i) => (
              <details key={i} style={{ background: 'var(--gris)', borderRadius: 'var(--rayon)', marginBottom: '0.75rem', border: '1px solid rgba(21,23,61,.12)', overflow: 'hidden' }}>
                <summary style={{ padding: '1.25rem 1.5rem', fontWeight: 600, color: 'var(--texte-titre)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', listStyle: 'none' }}>
                  {faq.question}
                  <i className="fas fa-plus" style={{ color: 'var(--or)', fontSize: '0.9rem', flexShrink: 0, marginLeft: '1rem' }} />
                </summary>
                <div style={{ padding: '0 1.5rem 1.25rem', color: 'var(--gris-fonce)', lineHeight: 1.75, borderTop: '1px solid rgba(201,168,76,.15)', paddingTop: '1rem' }}>
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'linear-gradient(135deg,var(--primaire) 0%,var(--primaire-clair) 100%)', padding: '5rem 1.5rem', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', color: '#fff', lineHeight: 1.1, marginBottom: '1.5rem' }}>Prête à transformer votre look ?</h2>
          <p style={{ color: 'rgba(250,250,248,.8)', fontSize: '1.1rem', marginBottom: '2rem', maxWidth: 550, marginInline: 'auto' }}>
            Prenez rendez-vous dès maintenant et laissez nos expertes sublimer vos cheveux naturels.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/rendezvous" className="btn btn-or"><i className="fas fa-calendar-plus" /> Réserver maintenant</Link>
            <a href="https://wa.me/22897989001?text=Bonjour%20Miralocks%20!%20Je%20souhaite%20prendre%20rendez-vous." target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ background: '#25D366', color: '#fff', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 2rem', borderRadius: 999, fontWeight: 700 }}>
              <i className="fab fa-whatsapp" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
