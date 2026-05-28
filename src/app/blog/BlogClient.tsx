'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'

const POSTS_PER_PAGE = 9

const CATEGORIE_COLORS: Record<string, { bg: string; color: string }> = {
  'Entretien':  { bg: '#EAF3DE', color: '#3B6D11' },
  'Création':   { bg: '#E6F1FB', color: '#185FA5' },
  'Coloration': { bg: '#FAEEDA', color: '#854F0B' },
  'Tendances':  { bg: '#EEEDFE', color: '#534AB7' },
  'Conseils':   { bg: '#FAECE7', color: '#993C1D' },
  'Tutoriel':   { bg: '#E1F5EE', color: '#0F6E56' },
}
const DEFAULT_COLOR = { bg: '#F1EFE8', color: '#5F5E5A' }

function getCatStyle(cat: string) {
  return CATEGORIE_COLORS[cat] || DEFAULT_COLOR
}

function readTime(post: any): number {
  const words = ((post.extrait || '') + (post.contenu || '')).split(/\s+/).length
  return Math.max(2, Math.round(words / 200))
}

export default function BlogClient({ posts }: { posts: any[] }) {
  const [page, setPage] = useState(1)
  const [categorie, setCategorie] = useState<string>('Tous')

  const categories = useMemo(() => {
    const cats = Array.from(new Set(posts.map((p: any) => p.categorie).filter(Boolean)))
    return ['Tous', ...cats]
  }, [posts])

  const filtered = useMemo(() =>
    categorie === 'Tous' ? posts : posts.filter((p: any) => p.categorie === categorie),
    [posts, categorie]
  )
  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE)

  const handleCategorie = (cat: string) => { setCategorie(cat); setPage(1) }

  return (
    <>
      <style>{`
        .blog-card {
          display: flex;
          flex-direction: column;
          background: #FAF9F6;
          border-radius: 24px;
          padding: 1.25rem;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(21,23,61,0.03), 0 2px 8px rgba(21,23,61,0.02);
          transition: transform 0.3s cubic-bezier(.4,0,.2,1), box-shadow 0.3s cubic-bezier(.4,0,.2,1);
          text-decoration: none;
          color: inherit;
          border: 1px solid rgba(21,23,61,0.03);
        }
        .blog-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(21,23,61,0.08);
        }
        .blog-card-img {
          width: 100%;
          height: 220px;
          border-radius: 16px;
          overflow: hidden;
          position: relative;
          flex-shrink: 0;
        }
        .blog-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(.4,0,.2,1);
        }
        .blog-card:hover .blog-card-img img {
          transform: scale(1.04);
        }
        .blog-card-img-placeholder {
          width: 100%;
          height: 220px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          background: linear-gradient(135deg, #F1E9E9 0%, #E8DCDC 100%);
        }
        .blog-card-body {
          padding: 1.25rem 0.25rem 0.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .cat-badge {
          display: inline-block;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 999px;
          margin-bottom: 0.85rem;
          letter-spacing: 0.03em;
          background: #EAEAE4;
          color: #5A5854;
          width: fit-content;
        }
        .blog-card-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.2rem;
          font-weight: 700;
          color: #15173D;
          line-height: 1.4;
          margin-bottom: 0.75rem;
          transition: color 0.2s;
        }
        .blog-card:hover .blog-card-title {
          color: var(--primaire-clair);
        }
        .blog-card-excerpt {
          font-size: 0.875rem;
          color: #5A4E6B;
          line-height: 1.6;
          margin-bottom: 1.25rem;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .blog-card-meta {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          font-size: 12px;
          color: #7A7874;
          padding-top: 0;
          margin-top: auto;
          border-top: none;
        }
        .blog-card-meta-item {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }
        .blog-card-meta-item i {
          color: #8C8A84;
          font-size: 13px;
        }
        .filter-btn {
          padding: 0.45rem 1.2rem;
          border-radius: 999px;
          border: 1.5px solid;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.02em;
          font-family: inherit;
        }
        .filter-btn:hover { transform: translateY(-1px); }
        @media (max-width: 640px) {
          .blog-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Filtres catégories */}
      {categories.length > 2 && (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem', justifyContent: 'center' }}>
          {categories.map(cat => {
            const active = categorie === cat
            return (
              <button
                key={cat}
                onClick={() => handleCategorie(cat)}
                className="filter-btn"
                style={{
                  borderColor: active ? '#15173D' : 'rgba(21,23,61,.18)',
                  background: active ? '#15173D' : 'transparent',
                  color: active ? '#fff' : 'var(--gris-fonce)',
                }}
              >
                {cat}
              </button>
            )
          })}
        </div>
      )}

      {/* Compteur */}
      <p style={{ fontSize: '0.82rem', color: 'var(--gris-fonce)', marginBottom: '1.75rem', textAlign: 'center', letterSpacing: '0.03em' }}>
        <strong style={{ color: 'var(--primaire)' }}>{filtered.length}</strong> article{filtered.length > 1 ? 's' : ''}
        {categorie !== 'Tous' && <> · <em>{categorie}</em></>}
      </p>

      {/* Grille des articles */}
      <div
        className="blog-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem',
        }}
      >
        {paginated.map((post: any) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="blog-card">
            {/* Image */}
            <div className="blog-card-img">
              {post.photo_url ? (
                <img src={post.photo_url} alt={post.titre} loading="lazy" />
              ) : (
                <div className="blog-card-img-placeholder">
                  <i className="fas fa-pen-nib" style={{ color: 'rgba(21,23,61,0.2)' }} />
                </div>
              )}
            </div>

            {/* Contenu */}
            <div className="blog-card-body">
              {post.categorie && (
                <span className="cat-badge">
                  {post.categorie}
                </span>
              )}

              <h2 className="blog-card-title">{post.titre}</h2>

              {post.extrait && (
                <p className="blog-card-excerpt">{post.extrait}</p>
              )}

              <div className="blog-card-meta">
                <span className="blog-card-meta-item">
                  <i className="fas fa-calendar-alt" />
                  <time dateTime={post.created_at}>
                    {new Date(post.created_at).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </time>
                </span>
                <span className="blog-card-meta-item">
                  <i className="fas fa-clock" />
                  <span>{readTime(post)} min</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            style={{
              padding: '0.55rem 1.1rem',
              borderRadius: 999,
              border: '1.5px solid rgba(21,23,61,.15)',
              background: 'transparent',
              cursor: page === 1 ? 'not-allowed' : 'pointer',
              opacity: page === 1 ? 0.35 : 1,
              color: '#15173D',
              fontWeight: 600,
            }}
          >
            <i className="fas fa-chevron-left" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              style={{
                width: 40, height: 40, borderRadius: '50%',
                border: '1.5px solid',
                borderColor: p === page ? '#15173D' : 'rgba(21,23,61,.15)',
                background: p === page ? '#15173D' : 'transparent',
                color: p === page ? '#fff' : '#15173D',
                fontWeight: p === page ? 700 : 500,
                cursor: 'pointer',
                fontSize: '0.88rem',
                transition: 'all 0.2s',
              }}
            >
              {p}
            </button>
          ))}

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            style={{
              padding: '0.55rem 1.1rem',
              borderRadius: 999,
              border: '1.5px solid rgba(21,23,61,.15)',
              background: 'transparent',
              cursor: page === totalPages ? 'not-allowed' : 'pointer',
              opacity: page === totalPages ? 0.35 : 1,
              color: '#15173D',
              fontWeight: 600,
            }}
          >
            <i className="fas fa-chevron-right" />
          </button>
        </div>
      )}
    </>
  )
}
