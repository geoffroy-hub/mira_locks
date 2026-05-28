import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Contact — Institut Miralocks Lomé',
  description: 'Contactez l\'Institut Miralocks à Lomé, Togo. Téléphone, email, adresse et formulaire de contact pour toutes vos questions sur les locks.',
  path: '/contact',
  keywords: ['contact Miralocks', 'adresse salon locks Lomé', 'téléphone Miralocks Togo'],
})

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
