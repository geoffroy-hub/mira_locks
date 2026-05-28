import PageLayout from '@/components/PageLayout'
import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Boutique — Produits capillaires',
  description: 'Découvrez les produits capillaires sélectionnés par Miralocks pour prendre soin de vos locks à domicile. Huiles, crèmes, accessoires.',
  path: '/boutique',
  keywords: ['boutique locks', 'produits capillaires Lomé', 'huile locks', 'entretien locks maison'],
})

const produits = [
  {
    id: 1,
    nom: 'Huile de ricin bio',
    description: 'Fortifie et nourrit les locks en profondeur. Idéale pour le resserrage et l\'hydratation.',
    prix: 4500,
    emoji: '🫙',
    badge: 'Best-seller',
  },
  {
    id: 2,
    nom: 'Spray hydratant locks',
    description: 'Formule légère et non grasse pour hydrater vos locks au quotidien sans résidu.',
    prix: 5500,
    emoji: '💧',
    badge: null,
  },
  {
    id: 3,
    nom: 'Beurre de karité pur',
    description: 'Beurre artisanal 100 % naturel, parfait pour sceller l\'hydratation et faire briller les locks.',
    prix: 3500,
    emoji: '✨',
    badge: 'Naturel',
  },
  {
    id: 4,
    nom: 'Kit entretien locks',
    description: 'Coffret complet : aiguille à locks, élastiques fins, filet de protection nuit et guide d\'entretien.',
    prix: 7500,
    emoji: '🎁',
    badge: 'Pack',
  },
  {
    id: 5,
    nom: 'Shampooing clarifiant',
    description: 'Nettoie en douceur sans dessécher. Élimine les résidus accumulés entre les séances.',
    prix: 6000,
    emoji: '🧴',
    badge: null,
  },
  {
    id: 6,
    nom: 'Huile essentielle tea tree',
    description: 'Anti-pelliculaire et assainissante. À mélanger à votre huile de base pour un soin du cuir chevelu.',
    prix: 3000,
    emoji: '🌿',
    badge: null,
  },
]

export default function BoutiquePage() {
  return (
    <PageLayout>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, var(--primaire) 0%, var(--primaire-clair) 100%)', padding: '5rem 1.5rem 3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', marginBottom: '0.75rem' }}>
          Boutique Miralocks
        </h1>
        <p style={{ color: 'rgba(250,250,248,.8)', fontSize: '1.1rem', maxWidth: 540, marginInline: 'auto' }}>
          Des produits soigneusement sélectionnés pour sublimer et entretenir vos locks à domicile.
        </p>
      </div>

      {/* Annonce commande */}
      <div style={{ background: 'var(--accent-clair)', borderBottom: '1px solid var(--accent)', padding: '0.9rem 1.5rem', textAlign: 'center' }}>
        <p style={{ fontSize: '0.92rem', color: 'var(--primaire)', fontWeight: 600 }}>
          🚚 Commandez via WhatsApp et recevez votre colis sous 24–48h à Lomé.{' '}
          <a href="https://wa.me/22897989001?text=Bonjour%20Miralocks%20!%20Je%20souhaite%20commander%20un%20produit." target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primaire-clair)', textDecoration: 'underline' }}>
            Passer commande →
          </a>
        </p>
      </div>

      {/* Grille produits */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {produits.map(produit => (
              <article key={produit.id} style={{ background: '#fff', borderRadius: 'var(--rayon-lg)', border: '1px solid rgba(21,23,61,.1)', overflow: 'hidden', boxShadow: 'var(--ombre)', display: 'flex', flexDirection: 'column', transition: 'transform 0.25s, box-shadow 0.25s' }}>
                {/* Visuel produit */}
                <div style={{ background: 'linear-gradient(135deg, var(--gris) 0%, var(--accent-clair) 100%)', padding: '2.5rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', position: 'relative' }}>
                  {produit.emoji}
                  {produit.badge && (
                    <span style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', background: 'var(--primaire)', color: '#fff', fontSize: '0.72rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: 999, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                      {produit.badge}
                    </span>
                  )}
                </div>

                {/* Contenu */}
                <div style={{ padding: '1.25rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--texte-titre)', fontSize: '1.05rem', marginBottom: '0.5rem' }}>
                    {produit.nom}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--gris-fonce)', lineHeight: 1.65, flex: 1, marginBottom: '1rem' }}>
                    {produit.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--primaire-clair)' }}>
                      {produit.prix.toLocaleString('fr')} XOF
                    </span>
                    <a
                      href={`https://wa.me/22897989001?text=Bonjour%20Miralocks%20!%20Je%20souhaite%20commander%20%3A%20${encodeURIComponent(produit.nom)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#25D366', color: '#fff', padding: '0.5rem 1rem', borderRadius: 999, fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none' }}
                    >
                      <i className="fab fa-whatsapp" /> Commander
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA bas de page */}
          <div style={{ marginTop: '3rem', background: 'var(--gris)', borderRadius: 'var(--rayon-lg)', padding: '2.5rem', textAlign: 'center' }}>
            <p style={{ fontSize: '1rem', color: 'var(--gris-fonce)', marginBottom: '1.25rem' }}>
              Vous avez une question sur un produit ou besoin d'un conseil personnalisé ?
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="https://wa.me/22897989001" target="_blank" rel="noopener noreferrer" className="btn btn-or">
                <i className="fab fa-whatsapp" /> Nous contacter
              </a>
              <Link href="/rendezvous" className="btn btn-vert">
                <i className="fas fa-calendar-plus" /> Réserver un soin
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
