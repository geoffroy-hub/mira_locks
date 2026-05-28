'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/gallery', label: 'Galerie' },
  { href: '/services', label: 'Services' },
  { href: '/boutique', label: 'Boutique' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'À propos' },
  { href: '/avis', label: 'Avis' },
  { href: '/contact', label: 'Contact' },
  { href: '/rendezvous', label: 'Réserver', cta: true },
]

const LANGS = ['FR', 'EN']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [lang, setLang] = useState('FR')
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const saved = localStorage.getItem('Miralocks_theme') as 'light' | 'dark' || 'light'
    setTheme(saved)
    document.documentElement.dataset.theme = saved
    const savedLang = localStorage.getItem('Miralocks_lang') || 'FR'
    setLang(savedLang)
  }, [])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('Miralocks_theme', next)
    document.documentElement.dataset.theme = next
  }

  const selectLang = (l: string) => {
    setLang(l)
    localStorage.setItem('Miralocks_lang', l)
    setLangOpen(false)
  }

  return (
    <>
      {/* ── Navbar flottante ── */}
      <nav style={{
        position: 'fixed',
        top: scrolled ? '0.6rem' : '0.9rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        width: 'calc(100% - 2.5rem)',
        maxWidth: 1100,
        height: 60,
        background: scrolled
          ? 'rgba(255,255,255,0.92)'
          : 'rgba(255,255,255,0.88)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: 999,
        border: '1px solid rgba(21,23,61,.1)',
        padding: '0 0.5rem 0 1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'top 0.3s ease, box-shadow 0.3s ease, background 0.3s ease',
        boxShadow: scrolled
          ? '0 8px 32px rgba(21,23,61,.18)'
          : '0 4px 24px rgba(21,23,61,.12)',
      }}>

        {/* Logo */}
        <Link href="/" style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          color: 'var(--primaire)', fontFamily: 'Playfair Display, serif',
          fontSize: '1.15rem', fontWeight: 700, flexShrink: 0,
          textDecoration: 'none',
        }}>
          <img
            src="/assets/logo-or.png"
            alt="Miralocks"
            width={38} height={38}
            style={{ objectFit: 'contain' }}
          />
          <span>Miralocks</span>
        </Link>

        {/* Liens desktop */}
        <div className="desktop-nav" style={{
          display: 'flex', alignItems: 'center', gap: '0.15rem',
          flex: 1, justifyContent: 'center',
        }}>
          {navLinks.map(link => (
            link.cta ? (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  background: 'linear-gradient(135deg, var(--primaire), var(--primaire-clair))',
                  color: '#fff',
                  padding: '0.45rem 1.1rem',
                  borderRadius: 999,
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  marginLeft: '0.25rem',
                  boxShadow: '0 2px 12px rgba(152,37,152,.35)',
                  transition: 'opacity 0.2s, transform 0.2s',
                }}
              >
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  color: pathname === link.href ? 'var(--primaire)' : 'rgba(21,23,61,.7)',
                  background: pathname === link.href ? 'rgba(152,37,152,.1)' : 'transparent',
                  padding: '0.4rem 0.75rem',
                  borderRadius: 999,
                  fontWeight: pathname === link.href ? 700 : 500,
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s, background 0.2s',
                }}
              >
                {link.label}
              </Link>
            )
          ))}
        </div>

        {/* Actions droite */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexShrink: 0 }}>

          {/* Langue */}
          <div ref={langRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setLangOpen(v => !v)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.3rem',
                padding: '0.3rem 0.65rem',
                border: '1.5px solid rgba(152,37,152,.3)',
                borderRadius: 999,
                color: 'var(--primaire)',
                fontSize: '0.78rem', fontWeight: 700,
                cursor: 'pointer',
                background: 'rgba(152,37,152,.06)',
                letterSpacing: '0.05em',
              }}
              aria-label="Langue"
            >
              {lang}
              <svg width="9" height="6" viewBox="0 0 10 6" fill="none" style={{ transition: 'transform 0.2s', transform: langOpen ? 'rotate(180deg)' : 'none' }}>
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            {langOpen && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                background: '#fff',
                border: '1px solid rgba(21,23,61,.12)',
                borderRadius: 12,
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(0,0,0,.12)',
                minWidth: 72,
                zIndex: 2000,
              }}>
                {LANGS.map(l => (
                  <button
                    key={l}
                    onClick={() => selectLang(l)}
                    style={{
                      display: 'block', width: '100%', textAlign: 'center',
                      padding: '0.55rem 1rem',
                      color: l === lang ? 'var(--primaire)' : 'rgba(21,23,61,.7)',
                      fontSize: '0.82rem', fontWeight: l === lang ? 700 : 500,
                      cursor: 'pointer',
                      background: l === lang ? 'rgba(152,37,152,.08)' : 'transparent',
                    }}
                  >
                    {l}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark mode */}
          <button
            onClick={toggleTheme}
            style={{
              width: 34, height: 34, borderRadius: '50%',
              color: 'var(--primaire)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.95rem',
              border: '1.5px solid rgba(152,37,152,.3)',
              background: 'rgba(152,37,152,.06)',
            }}
            aria-label="Changer le thème"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {/* Hamburger mobile */}
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Menu"
            className="hamburger-btn"
            style={{
              display: 'none',
              flexDirection: 'column', justifyContent: 'center', gap: 5,
              width: 36, height: 36, cursor: 'pointer',
              background: 'transparent', border: 'none', padding: 4,
            }}
          >
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--primaire)', borderRadius: 2, transition: 'transform 0.3s', transform: open ? 'translateY(7px) rotate(45deg)' : 'none' }} />
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--primaire)', borderRadius: 2, transition: 'opacity 0.3s', opacity: open ? 0 : 1 }} />
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--primaire)', borderRadius: 2, transition: 'transform 0.3s', transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
          </button>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .desktop-nav { display: none !important; }
            .hamburger-btn { display: flex !important; }
          }
        `}</style>
      </nav>

      {/* ── Menu mobile overlay ── */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,.45)',
          zIndex: 1100,
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.3s',
        }}
      />

      {/* Drawer mobile — style carte flottante */}
      <div style={{
        position: 'fixed',
        top: '5rem', left: '50%',
        transform: open ? 'translateX(-50%) scaleY(1)' : 'translateX(-50%) scaleY(0.92)',
        transformOrigin: 'top center',
        width: 'calc(100% - 2.5rem)',
        maxWidth: 400,
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(20px)',
        borderRadius: 24,
        border: '1px solid rgba(21,23,61,.1)',
        boxShadow: '0 16px 48px rgba(0,0,0,.18)',
        padding: '1.25rem 0.75rem',
        zIndex: 1150,
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity 0.25s ease, transform 0.25s ease',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.2rem',
      }}>
        {navLinks.map(link => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            style={{
              display: 'block',
              padding: '0.75rem 1.25rem',
              borderRadius: 14,
              color: link.cta ? '#fff' : (pathname === link.href ? 'var(--primaire)' : 'rgba(21,23,61,.8)'),
              background: link.cta
                ? 'linear-gradient(135deg, var(--primaire), var(--primaire-clair))'
                : (pathname === link.href ? 'rgba(152,37,152,.08)' : 'transparent'),
              fontSize: '0.95rem',
              fontWeight: link.cta || pathname === link.href ? 700 : 500,
              textDecoration: 'none',
              textAlign: link.cta ? 'center' : 'left',
              marginTop: link.cta ? '0.5rem' : 0,
            }}
          >
            {link.label}
          </Link>
        ))}

        <div style={{ display: 'flex', gap: '0.6rem', padding: '0.75rem 1.25rem 0.25rem', borderTop: '1px solid rgba(21,23,61,.07)', marginTop: '0.25rem' }}>
          {LANGS.map(l => (
            <button key={l} onClick={() => selectLang(l)} style={{
              padding: '0.3rem 0.85rem', borderRadius: 999,
              border: '1.5px solid rgba(152,37,152,.3)',
              color: l === lang ? '#fff' : 'var(--primaire)',
              background: l === lang ? 'var(--primaire)' : 'transparent',
              fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer',
            }}>{l}</button>
          ))}
          <button onClick={toggleTheme} style={{
            marginLeft: 'auto', padding: '0.3rem 0.65rem', borderRadius: 999,
            border: '1.5px solid rgba(152,37,152,.3)',
            color: 'var(--primaire)', background: 'transparent', cursor: 'pointer', fontSize: '0.95rem',
          }}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </>
  )
}
