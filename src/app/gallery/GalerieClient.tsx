'use client'
import { useState, useRef, useEffect } from 'react'

const CATEGORIES = ['Tout', 'Locks', 'Crochet', 'Sisterlocks', 'Entretien', 'Teinture']

type Photo = {
  id: string
  titre?: string
  url: string
  categorie?: string
  type?: 'realisation' | 'avant_apres' | 'video'
  url_avant?: string
  url_apres?: string
  video_url?: string
  ordre: number
}

function BeforeAfterSlider({ avant, apres, titre, categorie }: {
  avant: string; apres: string; titre?: string; categorie?: string
}) {
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const move = (clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100))
    setPos(pct)
  }

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', borderRadius: 'var(--rayon)', overflow: 'hidden', aspectRatio: '3/4', userSelect: 'none', cursor: 'col-resize', background: 'var(--gris)' }}
      onMouseDown={() => { dragging.current = true }}
      onMouseMove={e => { if (dragging.current) move(e.clientX) }}
      onMouseUp={() => { dragging.current = false }}
      onMouseLeave={() => { dragging.current = false }}
      onTouchStart={() => { dragging.current = true }}
      onTouchMove={e => { if (dragging.current) move(e.touches[0].clientX) }}
      onTouchEnd={() => { dragging.current = false }}
    >
      {/* APRÈS (fond complet) */}
      <img src={apres} alt="Après" loading="lazy" draggable={false}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />

      {/* AVANT (clip) */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', width: `${pos}%` }}>
        <img src={avant} alt="Avant" loading="lazy" draggable={false}
          style={{ position: 'absolute', inset: 0, width: containerRef.current?.offsetWidth ?? 300, maxWidth: 'none', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Ligne curseur */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0, left: `${pos}%`,
        width: 2, background: '#fff', transform: 'translateX(-50%)',
        pointerEvents: 'none',
      }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 40, height: 40, borderRadius: '50%',
          background: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 12px rgba(0,0,0,.3)',
          fontSize: '1.1rem', color: 'var(--primaire)',
        }}>⇔</div>
      </div>

      {/* Labels */}
      <span style={{ position: 'absolute', bottom: 12, left: 12, background: '#E53935', color: '#fff', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', padding: '3px 10px', borderRadius: 999 }}>AVANT</span>
      <span style={{ position: 'absolute', bottom: 12, right: 12, background: '#43A047', color: '#fff', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', padding: '3px 10px', borderRadius: 999 }}>APRÈS</span>

      {/* Badge catégorie */}
      {categorie && (
        <span style={{ position: 'absolute', top: 12, left: 12, background: 'var(--primaire)', color: '#fff', fontSize: '0.75rem', fontWeight: 700, padding: '4px 12px', borderRadius: 999 }}>
          {categorie}
        </span>
      )}
    </div>
  )
}

function PhotoCard({ photo, onClick }: { photo: Photo; onClick: () => void }) {
  return (
    <div onClick={onClick} style={{ borderRadius: 'var(--rayon)', overflow: 'hidden', aspectRatio: '3/4', position: 'relative', background: 'var(--gris)', cursor: 'pointer' }}>
      <img src={photo.url} alt={photo.titre || 'Réalisation Miralocks'} loading="lazy"
        style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0, transition: 'transform 0.3s ease' }}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
      />
      {photo.categorie && (
        <span style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(21,23,61,.85)', color: 'var(--or)', fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px', borderRadius: 999 }}>
          {photo.categorie}
        </span>
      )}
    </div>
  )
}

function VideoCard({ photo }: { photo: Photo }) {
  const isYoutube = photo.video_url?.includes('youtube') || photo.video_url?.includes('youtu.be')
  const isInstagram = photo.video_url?.includes('instagram')

  return (
    <div style={{ borderRadius: 'var(--rayon)', overflow: 'hidden', aspectRatio: '9/16', position: 'relative', background: '#000' }}>
      {isYoutube ? (
        <iframe
          src={photo.video_url?.replace('watch?v=', 'embed/')}
          style={{ width: '100%', height: '100%', border: 'none', position: 'absolute', inset: 0 }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
          allowFullScreen
        />
      ) : (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <img src={photo.url} alt={photo.titre || 'Vidéo'} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,.35)' }}>
            <a href={photo.video_url} target="_blank" rel="noopener noreferrer"
              style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', color: 'var(--primaire)' }}>
              ▶
            </a>
          </div>
        </div>
      )}
      {photo.categorie && (
        <span style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(21,23,61,.85)', color: 'var(--or)', fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px', borderRadius: 999 }}>
          {photo.categorie}
        </span>
      )}
    </div>
  )
}

export default function GalerieClient({ photos }: { photos: Photo[] }) {
  const [tab, setTab] = useState<'realisation' | 'avant_apres' | 'video'>('realisation')
  const [cat, setCat] = useState('Tout')
  const [lightbox, setLightbox] = useState<Photo | null>(null)

  // Séparation par type (fallback : tout est "realisation" si pas de champ type)
  const realisations = photos.filter(p => !p.type || p.type === 'realisation')
  const avantApres = photos.filter(p => p.type === 'avant_apres' && p.url_avant && p.url_apres)
  const videos = photos.filter(p => p.type === 'video')

  const filterByCat = (list: Photo[]) =>
    cat === 'Tout' ? list : list.filter(p => p.categorie?.toLowerCase() === cat.toLowerCase())

  const counts = {
    realisation: realisations.length,
    avant_apres: avantApres.length,
    video: videos.length,
  }

  const tabStyle = (t: typeof tab) => ({
    display: 'flex', alignItems: 'center', gap: '0.45rem',
    padding: '0.55rem 1.4rem', borderRadius: 999,
    fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
    border: '2px solid',
    transition: 'all 0.22s ease',
    background: tab === t ? 'var(--primaire)' : 'transparent',
    borderColor: tab === t ? 'var(--primaire)' : 'rgba(21,23,61,.25)',
    color: tab === t ? '#fff' : 'var(--primaire)',
  } as React.CSSProperties)

  const catStyle = (c: string) => ({
    padding: '0.4rem 1.1rem', borderRadius: 999, fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
    border: '2px solid',
    transition: 'all 0.2s ease',
    background: cat === c ? 'var(--or)' : 'transparent',
    borderColor: cat === c ? 'var(--or)' : 'rgba(21,23,61,.2)',
    color: cat === c ? 'var(--primaire)' : 'var(--gris-fonce)',
  } as React.CSSProperties)

  const Badge = ({ n }: { n: number }) => n > 0 ? (
    <span style={{ background: 'var(--or)', color: 'var(--primaire)', borderRadius: 999, padding: '1px 7px', fontSize: '0.75rem', fontWeight: 800 }}>{n}</span>
  ) : null

  const currentList = filterByCat(
    tab === 'realisation' ? realisations : tab === 'avant_apres' ? avantApres : videos
  )

  const isEmpty = photos.length === 0

  return (
    <section className="section">
      <div className="container">
        {/* ─── Onglets ─── */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '1.75rem' }}>
          <button style={tabStyle('realisation')} onClick={() => setTab('realisation')}>
            <span>🖼</span> Réalisations <Badge n={counts.realisation} />
          </button>
          <button style={tabStyle('avant_apres')} onClick={() => setTab('avant_apres')}>
            <span>⇄</span> Avant / Après <Badge n={counts.avant_apres} />
          </button>
          <button style={tabStyle('video')} onClick={() => setTab('video')}>
            <span>▶</span> Vidéos <Badge n={counts.video} />
          </button>
        </div>

        {/* ─── Filtres catégories (pas pour vidéos) ─── */}
        {tab !== 'video' && (
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2.5rem' }}>
            {CATEGORIES.map(c => (
              <button key={c} style={catStyle(c)} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
        )}

        {/* ─── Contenu ─── */}
        {isEmpty ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gris-fonce)' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Suivez-nous sur Instagram pour voir nos créations !</p>
            <a href="https://www.instagram.com/institut_Miralocks" target="_blank" rel="noopener noreferrer" className="btn btn-or">
              Instagram
            </a>
          </div>
        ) : currentList.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--gris-fonce)' }}>
            <p>Aucun contenu dans cette catégorie pour le moment.</p>
          </div>
        ) : tab === 'avant_apres' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {currentList.map(p => (
              <BeforeAfterSlider key={p.id} avant={p.url_avant!} apres={p.url_apres!} titre={p.titre} categorie={p.categorie} />
            ))}
          </div>
        ) : tab === 'video' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.25rem' }}>
            {currentList.map(p => <VideoCard key={p.id} photo={p} />)}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
            {currentList.map(p => <PhotoCard key={p.id} photo={p} onClick={() => setLightbox(p)} />)}
          </div>
        )}

        {/* ─── Lightbox ─── */}
        {lightbox && (
          <div
            onClick={() => setLightbox(null)}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,.88)', zIndex: 9000,
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem',
            }}
          >
            <button onClick={() => setLightbox(null)} style={{
              position: 'absolute', top: 20, right: 20, width: 44, height: 44, borderRadius: '50%',
              background: 'rgba(255,255,255,.15)', color: '#fff', fontSize: '1.4rem', cursor: 'pointer',
            }}>✕</button>
            <img
              src={lightbox.url}
              alt={lightbox.titre || 'Photo'}
              onClick={e => e.stopPropagation()}
              style={{ maxWidth: '90vw', maxHeight: '88vh', borderRadius: 'var(--rayon)', objectFit: 'contain' }}
            />
            {lightbox.titre && (
              <p style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', color: '#fff', fontWeight: 600, background: 'rgba(0,0,0,.5)', padding: '6px 18px', borderRadius: 999 }}>
                {lightbox.titre}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
