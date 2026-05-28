import PageLayout from '@/components/PageLayout'
import { db } from '@/lib/supabase'
import GalerieClient from './GalerieClient'

export const revalidate = 60
import { buildMetadata } from '@/lib/seo'
export const metadata = buildMetadata({
  title: 'Galerie — Réalisations Locks & Coiffures Afro',
  description: "Découvrez les réalisations de l'Institut Miralocks à Lomé : créations de locks, resserrages, colorations et transformations capillaires.",
  path: '/gallery',
  keywords: ['galerie locks Lomé', 'photos locks Togo', 'réalisations coiffure afro', 'avant après locks'],
})

export default async function GalleryPage() {
  let photos: any[] = []
  try { photos = await db.galerie.list(true) } catch {}

  return (
    <PageLayout>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primaire) 0%, var(--primaire-clair) 100%)',
        padding: '5rem 1.5rem 2.5rem',
        textAlign: 'center',
      }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', marginBottom: '0.5rem' }}>
          Notre Galerie
        </h1>
        <p style={{ color: 'rgba(250,250,248,.75)', fontSize: '1.1rem' }}>
          Réalisations · Avant/Après · Vidéos
        </p>
      </div>

      <GalerieClient photos={photos} />
    </PageLayout>
  )
}
