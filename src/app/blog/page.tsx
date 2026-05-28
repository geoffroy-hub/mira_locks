import PageLayout from '@/components/PageLayout'
import Link from 'next/link'
import { db } from '@/lib/supabase'
import { buildMetadata, JsonLd, schemas } from '@/lib/seo'
import BlogClient from './BlogClient'

export const revalidate = 60

export const metadata = buildMetadata({
  title: 'Blog — Conseils Locks & Cheveux Naturels',
  description: 'Conseils d\'experts sur les locks, le soin des cheveux naturels, les tendances coiffure afro à Lomé, Togo. Blog de l\'Institut Miralocks.',
  path: '/blog',
  keywords: ['blog locks', 'conseils cheveux naturels', 'entretien dreadlocks', 'coiffure afro Togo'],
})

export default async function BlogPage() {
  let posts: any[] = []
  try { posts = await db.blog.list(true) } catch {}

  const breadcrumb = schemas.breadcrumb([
    { name: 'Accueil', url: '/' },
    { name: 'Blog', url: '/blog' },
  ])

  return (
    <PageLayout>
      <JsonLd data={breadcrumb} />

      <nav aria-label="Fil d'Ariane" style={{ padding: '1rem 1.5rem', background: 'var(--gris)', fontSize: '0.85rem', color: 'var(--gris-fonce)' }}>
        <div className="container">
          <Link href="/" style={{ color: 'var(--accent)' }}>Accueil</Link>
          <span style={{ margin: '0 0.5rem' }}>›</span>
          <span>Blog</span>
        </div>
      </nav>

      {/* Header amélioré */}
      <header style={{ background: 'linear-gradient(135deg,var(--primaire) 0%,#2d0a3e 60%,var(--primaire-clair) 100%)', padding: '5rem 1.5rem 4rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Décors fond */}
        <div style={{ position: 'absolute', top: '-20%', right: '-5%', width: '40vw', height: '40vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(228,145,201,.2) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-15%', left: '-5%', width: '30vw', height: '30vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(152,37,152,.18) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(228,145,201,.15)', border: '1px solid rgba(228,145,201,.35)', color: '#E491C9', padding: '0.35rem 1rem', borderRadius: 999, fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
            <i className="fas fa-pen-nib" /> Conseils & Inspiration
          </div>
          <h1 style={{ fontSize: 'clamp(2.2rem,5vw,3.5rem)', color: '#fff', marginBottom: '1rem', fontFamily: 'Playfair Display, Georgia, serif', lineHeight: 1.1 }}>
            Blog <em style={{ color: '#E491C9', fontStyle: 'italic' }}>Miralocks</em>
          </h1>
          <p style={{ color: 'rgba(250,250,248,.75)', fontSize: '1.05rem', maxWidth: 520, marginInline: 'auto', lineHeight: 1.7 }}>
            Expertise, tendances et conseils pour sublimer vos locks au quotidien.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          {posts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--gris)', borderRadius: 'var(--rayon-lg)', color: 'var(--gris-fonce)' }}>
              <i className="fas fa-pen-nib" style={{ fontSize: '3rem', marginBottom: '1rem', display: 'block', color: 'var(--accent)' }} />
              <p>Les articles arrivent bientôt. Suivez-nous sur Instagram !</p>
              <a href="https://www.instagram.com/institut_Miralocks" target="_blank" rel="noopener noreferrer" className="btn btn-or" style={{ marginTop: '1rem', display: 'inline-flex', gap: '0.5rem' }}>
                <i className="fab fa-instagram" /> @institut_Miralocks
              </a>
            </div>
          ) : (
            <BlogClient posts={posts} />
          )}
        </div>
      </section>
    </PageLayout>
  )
}
