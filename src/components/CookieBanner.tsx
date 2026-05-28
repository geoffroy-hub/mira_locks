'use client'
import { useState, useEffect } from 'react'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem('Miralocks_cookies')) {
      setTimeout(() => setVisible(true), 1500)
    }
  }, [])

  const accept = () => { localStorage.setItem('Miralocks_cookies', '1'); setVisible(false) }
  const refuse = () => { localStorage.setItem('Miralocks_cookies', '0'); setVisible(false) }

  return (
    <div className={`cookie-banner ${visible ? 'visible' : ''}`}>
      <span style={{ flex: 1, fontSize: '0.8rem', color: 'rgba(250,250,248,1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        🍪 Nous utilisons des cookies pour améliorer votre expérience.
      </span>
      <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
        <button onClick={refuse} className="btn" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', background: 'transparent', color: 'rgba(250,250,248,.7)', border: '1px solid rgba(250,250,248,.3)' }}>
          Refuser
        </button>
        <button onClick={accept} className="btn btn-or" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
          Accepter
        </button>
      </div>
    </div>
  )
}
