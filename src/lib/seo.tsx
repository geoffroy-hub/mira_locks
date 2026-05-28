import type { Metadata } from 'next'

const BASE_URL = 'https://miralocks.com'
const SITE_NAME = 'Miralocks'
const DEFAULT_IMAGE = `${BASE_URL}/og`

export interface SeoConfig {
  title: string
  description: string
  path?: string
  image?: string
  type?: 'website' | 'article'
  publishedAt?: string
  modifiedAt?: string
  noindex?: boolean
  keywords?: string[]
}

/**
 * Génère un objet Metadata Next.js complet et optimisé
 */
export function buildMetadata(config: SeoConfig): Metadata {
  const url = `${BASE_URL}${config.path || ''}`
  const image = config.image || DEFAULT_IMAGE
  const titleFull = `${config.title} | ${SITE_NAME}`

  return {
    title: titleFull,
    description: config.description,
    keywords: config.keywords,
    authors: [{ name: 'Institut Miralocks', url: BASE_URL }],
    creator: 'Miralocks',
    publisher: 'Institut Miralocks',
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: url,
      languages: {
        'fr-TG': url,
        'fr': url,
      },
    },
    openGraph: {
      title: config.title,
      description: config.description,
      url,
      siteName: SITE_NAME,
      locale: 'fr_TG',
      type: config.type || 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: config.title,
          type: image.endsWith('.webp') ? 'image/webp' : 'image/jpeg',
        },
      ],
      ...(config.publishedAt && { publishedTime: config.publishedAt }),
      ...(config.modifiedAt && { modifiedTime: config.modifiedAt }),
    },
    twitter: {
      card: 'summary_large_image',
      title: config.title,
      description: config.description,
      images: [image],
      site: '@MiralocksTogo',
      creator: '@MiralocksTogo',
    },
    robots: config.noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    verification: {
      google: 'google2888ab3c7bfbcc2f', // Google Search Console
    },
  }
}

// ── Schema.org JSON-LD builders ───────────────────────────────────────────────

export const schemas = {
  /** HairSalon principal (toutes les pages) */
  hairSalon() {
    return {
      '@context': 'https://schema.org',
      '@type': 'HairSalon',
      '@id': `${BASE_URL}/#salon`,
      name: 'Institut Miralocks',
      url: BASE_URL,
      image: `${BASE_URL}/assets/logo-vert.png`,
      telephone: '+22897989001',
      email: 'contact@miralocks.com',
      priceRange: 'XOF 2000 - 100000',
      currenciesAccepted: 'XOF',
      paymentAccepted: 'Cash, Mobile Money',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Agoè Cacaveli, près école La Source',
        addressLocality: 'Lomé',
        addressRegion: 'Maritime',
        addressCountry: 'TG',
        postalCode: 'BP 00',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 6.2243452,
        longitude: 1.19342,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '08:00',
          closes: '18:00',
        },
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.8',
        bestRating: '5',
        worstRating: '1',
        ratingCount: '47',
      },
      sameAs: [
        'https://www.instagram.com/institut_Miralocks',
        'https://www.facebook.com/mira.lachocote',
        'https://www.tiktok.com/@institut_mira_locks228',
      ],
      hasMap: 'https://maps.google.com/?q=6.2243452,1.19342',
    }
  },

  /** WebSite + Sitelinks SearchBox */
  website() {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      name: SITE_NAME,
      url: BASE_URL,
      description: 'Spécialiste en locks et cheveux naturels à Lomé, Togo',
      inLanguage: 'fr-TG',
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${BASE_URL}/blog?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    }
  },

  /** BreadcrumbList */
  breadcrumb(items: { name: string; url: string }[]) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: `${BASE_URL}${item.url}`,
      })),
    }
  },

  /** Service individuel */
  service(nom: string, description: string, prix?: number) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: nom,
      description,
      provider: { '@id': `${BASE_URL}/#salon` },
      areaServed: { '@type': 'City', name: 'Lomé', containedInPlace: { '@type': 'Country', name: 'Togo' } },
      ...(prix && {
        offers: {
          '@type': 'Offer',
          price: prix,
          priceCurrency: 'XOF',
          availability: 'https://schema.org/InStock',
        },
      }),
    }
  },

  /** BlogPosting */
  blogPost(post: { titre: string; extrait?: string; photo_url?: string; created_at: string; slug: string }) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.titre,
      description: post.extrait,
      image: post.photo_url,
      datePublished: post.created_at,
      dateModified: post.created_at,
      author: { '@type': 'Organization', name: SITE_NAME, url: BASE_URL },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        logo: { '@type': 'ImageObject', url: `${BASE_URL}/assets/logo-vert.png` },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/blog/${post.slug}` },
    }
  },

  /** FAQPage */
  faq(items: { question: string; answer: string }[]) {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    }
  },
}

// ── Composant JSON-LD réutilisable ───────────────────────────────────────────

export function JsonLd({ data }: { data: object | object[] }) {
  const json = Array.isArray(data) ? data : [data]
  return (
    <>
      {json.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  )
}
