import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'
import './globals.css'
import { JsonLd, schemas } from '@/lib/seo'
import AnalyticsProvider from '@/components/AnalyticsProvider'

export const viewport: Viewport = {
  themeColor: '#982598',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://miralocks.com'),
  title: {
    default: 'Miralocks | Spécialiste Locks à Lomé, Togo',
    template: '%s | Miralocks',
  },
  description: 'Miralocks, spécialiste en création, entretien et transformation de dreadlocks à Lomé, Togo. Beauté naturelle, expertise et passion.',
  keywords: ['locks', 'dreadlocks', 'coiffure afro', 'Lomé', 'Togo', 'salon de coiffure', 'locks naturels', 'tresses', 'resserrage locks'],
  authors: [{ name: 'Institut Miralocks', url: 'https://miralocks.com' }],
  creator: 'Miralocks',
  publisher: 'Institut Miralocks',
  category: 'beauty',
  alternates: {
    canonical: 'https://miralocks.com',
    languages: { 'fr-TG': 'https://miralocks.com', fr: 'https://miralocks.com' },
  },
  openGraph: {
    title: 'Miralocks — Spécialiste Locks à Lomé, Togo',
    description: 'Expert en locks et cheveux naturels à Lomé, Togo. Création, entretien, resserrage, coloration. Réservez votre RDV au +228 97 98 90 01.',
    url: 'https://miralocks.com',
    siteName: 'Miralocks',
    locale: 'fr_TG',
    type: 'website',
    images: [{
      url: 'https://miralocks.com/assets/og-image.jpg',
      width: 1200, height: 630,
      alt: 'Miralocks — Spécialiste locks à Lomé, Togo',
      type: 'image/jpeg',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Miralocks — Spécialiste Locks à Lomé, Togo',
    description: 'Expert en locks et cheveux naturels à Lomé, Togo.',
    images: ['https://miralocks.com/assets/og-image.jpg'],
    site: '@MiralocksTogo',
  },
  robots: {
    index: true, follow: true,
    googleBot: {
      index: true, follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: { google: 'google2888ab3c7bfbcc2f' },
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/assets/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/assets/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/favicon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/assets/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/assets/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: '/assets/favicon.ico',
  },
  appleWebApp: {
    capable: true,
    title: 'Miralocks',
    statusBarStyle: 'black-translucent',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Geo tags */}
        <meta name="geo.region" content="TG-M" />
        <meta name="geo.placename" content="Lomé, Togo" />
        <meta name="geo.position" content="6.2243452;1.19342" />
        <meta name="ICBM" content="6.2243452, 1.19342" />
        <meta name="google" content="notranslate" />

        {/* Preconnect pour performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://mqityrifhiaarwdcacxo.supabase.co" />
        <link rel="dns-prefetch" href="https://cdnjs.cloudflare.com" />

        {/* Fonts non-bloquantes */}
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
          crossOrigin="anonymous"
        />

        {/* Anti-flash thème */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function(){
            var t=localStorage.getItem('Miralocks_theme')||'light';
            document.documentElement.dataset.theme=t;
          })();
        `}} />

        {/* Schema.org JSON-LD */}
        <JsonLd data={[schemas.hairSalon(), schemas.website()]} />
      </head>
      <body>
        {children}
        {/* Analytics — dans Suspense car useSearchParams */}
        <Suspense fallback={null}>
          <AnalyticsProvider />
        </Suspense>
      </body>
    </html>
  )
}
