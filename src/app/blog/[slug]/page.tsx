import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import Link from 'next/link'
import { db } from '@/lib/supabase'
import { buildMetadata, JsonLd, schemas } from '@/lib/seo'

export const revalidate = 60

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  let post = null
  try { post = await db.blog.get(slug) } catch {}

  if (!post) return buildMetadata({ title: 'Article introuvable', description: '' })

  return buildMetadata({
    title: post.titre,
    description: post.extrait || `Article de blog Miralocks : ${post.titre}`,
    path: `/blog/${post.slug}`,
    image: post.photo_url,
    type: 'article',
    publishedAt: post.created_at,
    keywords: ['blog locks', post.categorie || 'coiffure', 'Miralocks Lomé'],
  })
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  let post = null
  try { post = await db.blog.get(slug) } catch {}
  if (!post) notFound()

  const breadcrumb = schemas.breadcrumb([
    { name: 'Accueil', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: post.titre, url: `/blog/${post.slug}` },
  ])

  return (
    <PageLayout>
      <JsonLd data={[breadcrumb, schemas.blogPost(post)]} />

      <nav aria-label="Fil d'Ariane" style={{ padding: '1rem 1.5rem', background: 'var(--gris)', fontSize: '0.85rem', color: 'var(--gris-fonce)' }}>
        <div className="container">
          <Link href="/" style={{ color: 'var(--or)' }}>Accueil</Link>
          <span style={{ margin: '0 0.5rem' }}>›</span>
          <Link href="/blog" style={{ color: 'var(--or)' }}>Blog</Link>
          <span style={{ margin: '0 0.5rem' }}>›</span>
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 200, display: 'inline-block', verticalAlign: 'bottom' }}>{post.titre}</span>
        </div>
      </nav>

      <article itemScope itemType="https://schema.org/BlogPosting">
        <header style={{ background: 'linear-gradient(135deg,var(--primaire) 0%,var(--primaire-clair) 100%)', padding: '4rem 1.5rem 3rem', textAlign: 'center' }}>
          {post.categorie && (
            <span style={{ display: 'inline-block', background: 'rgba(201,168,76,.2)', color: 'var(--or)', padding: '0.35rem 1rem', borderRadius: 999, fontSize: '0.85rem', marginBottom: '1rem' }}>
              {post.categorie}
            </span>
          )}
          <h1 itemProp="headline" style={{ fontSize: 'clamp(1.8rem,4vw,3rem)', color: '#fff', maxWidth: 700, marginInline: 'auto', lineHeight: 1.3 }}>{post.titre}</h1>
          <div style={{ color: 'rgba(250,250,248,.7)', marginTop: '1rem', fontSize: '0.9rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <span><i className="fas fa-user" style={{ marginRight: '0.4rem' }} />Institut Miralocks</span>
            <time itemProp="datePublished" dateTime={post.created_at}>
              <i className="fas fa-calendar-alt" style={{ marginRight: '0.4rem' }} />
              {new Date(post.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
            </time>
          </div>
        </header>

        <section className="section">
          <div className="container" style={{ maxWidth: 800 }}>
            {post.photo_url && (
              <img src={post.photo_url} alt={post.titre} loading="lazy" itemProp="image"
                style={{ width: '100%', borderRadius: 'var(--rayon-lg)', marginBottom: '2rem', objectFit: 'cover', maxHeight: 450, display: 'block' }} />
            )}

            {post.extrait && (
              <p style={{ fontSize: '1.1rem', color: 'var(--gris-fonce)', fontStyle: 'italic', borderLeft: '3px solid var(--or)', paddingLeft: '1.25rem', marginBottom: '2rem', lineHeight: 1.8 }}>
                {post.extrait}
              </p>
            )}

            <div itemProp="articleBody" style={{ fontSize: '1rem', lineHeight: 1.85, color: 'var(--noir)' }}
              dangerouslySetInnerHTML={{ __html: post.contenu || post.extrait || '' }} />

            {/* Share */}
            <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(21,23,61,.1)', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 600, color: 'var(--texte-titre)', fontSize: '0.9rem' }}>Partager :</span>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=https://miralocks.com/blog/${post.slug}`} target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 1rem', background: '#1877F2', color: '#fff', borderRadius: 999, fontSize: '0.85rem', fontWeight: 600 }}>
                <i className="fab fa-facebook-f" /> Facebook
              </a>
              <a href={`https://wa.me/?text=${encodeURIComponent(post.titre + ' — https://miralocks.com/blog/' + post.slug)}`} target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 1rem', background: '#25D366', color: '#fff', borderRadius: 999, fontSize: '0.85rem', fontWeight: 600 }}>
                <i className="fab fa-whatsapp" /> WhatsApp
              </a>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <Link href="/blog" style={{ color: 'var(--or)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <i className="fas fa-arrow-left" /> Retour au blog
              </Link>
            </div>
          </div>
        </section>
      </article>
    </PageLayout>
  )
}
