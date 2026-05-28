import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Avis Clients — Institut Miralocks Lomé',
  description: 'Lisez les avis de nos clients sur leurs expériences chez Miralocks, salon spécialisé en locks à Lomé, Togo. Laissez votre propre témoignage.',
  path: '/avis',
  keywords: ['avis Miralocks', 'témoignages salon locks', 'clients Miralocks Lomé'],
})

export default function AvisLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
