import { MetadataRoute } from 'next'
import { db } from '@/lib/supabase'

const BASE = 'https://miralocks.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString()

  // Pages statiques
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/services`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/boutique`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/gallery`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/rendezvous`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/avis`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${BASE}/suivi`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/confidentialite`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/mentions-legales`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ]

  // Articles de blog dynamiques
  let blogPages: MetadataRoute.Sitemap = []
  try {
    const posts = await db.blog.list(true)
    blogPages = posts.map(post => ({
      url: `${BASE}/blog/${post.slug}`,
      lastModified: post.created_at,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  } catch {}

  return [...staticPages, ...blogPages]
}
