import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Miralocks — Spécialiste Locks à Lomé, Togo'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #15173D 0%, #982598 55%, #E491C9 100%)',
          position: 'relative',
          fontFamily: 'Georgia, serif',
          overflow: 'hidden',
        }}
      >
        {/* Cercles décoratifs */}
        <div style={{
          position: 'absolute', top: -120, right: -120,
          width: 500, height: 500, borderRadius: '50%',
          background: 'rgba(228, 145, 201, 0.15)',
          display: 'flex',
        }} />
        <div style={{
          position: 'absolute', bottom: -80, left: -80,
          width: 380, height: 380, borderRadius: '50%',
          background: 'rgba(152, 37, 152, 0.2)',
          display: 'flex',
        }} />

        {/* Badge */}
        <div style={{
          display: 'flex',
          background: 'rgba(228, 145, 201, 0.2)',
          border: '1px solid rgba(228, 145, 201, 0.5)',
          borderRadius: 999,
          padding: '0.4rem 1.4rem',
          marginBottom: '1.5rem',
        }}>
          <span style={{ color: '#E491C9', fontSize: 20, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            ✨ Lomé, Togo
          </span>
        </div>

        {/* Titre principal */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0,
        }}>
          <span style={{ fontSize: 88, fontWeight: 900, color: '#fff', letterSpacing: '-0.02em', lineHeight: 1 }}>
            Mira
          </span>
          <span style={{ fontSize: 88, fontWeight: 900, color: '#E491C9', letterSpacing: '-0.02em', lineHeight: 1, marginTop: -8 }}>
            locks
          </span>
        </div>

        {/* Séparateur */}
        <div style={{
          width: 80, height: 3,
          background: 'linear-gradient(90deg, transparent, #E491C9, transparent)',
          margin: '1.5rem 0',
          display: 'flex',
        }} />

        {/* Tagline */}
        <div style={{
          fontSize: 28,
          color: 'rgba(241, 233, 233, 0.9)',
          textAlign: 'center',
          maxWidth: 700,
          lineHeight: 1.45,
          display: 'flex',
        }}>
          Spécialiste en création & entretien de locks
        </div>

        {/* Chips infos */}
        <div style={{ display: 'flex', gap: 16, marginTop: 36 }}>
          {['Création', 'Resserrage', 'Coloration', 'Transformation'].map(label => (
            <div key={label} style={{
              display: 'flex',
              background: 'rgba(255,255,255,.12)',
              border: '1px solid rgba(255,255,255,.25)',
              borderRadius: 999,
              padding: '0.35rem 1rem',
            }}>
              <span style={{ color: '#fff', fontSize: 18, fontFamily: 'sans-serif' }}>{label}</span>
            </div>
          ))}
        </div>

        {/* URL bas */}
        <div style={{
          position: 'absolute', bottom: 32,
          fontSize: 18, color: 'rgba(228, 145, 201, 0.8)',
          letterSpacing: '0.05em',
          display: 'flex',
        }}>
          miralocks.com
        </div>
      </div>
    ),
    { ...size }
  )
}
