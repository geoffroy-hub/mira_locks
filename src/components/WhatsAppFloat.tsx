'use client'
import { usePathname } from 'next/navigation'

export default function WhatsAppFloat() {
  const pathname = usePathname()

  const getMessage = () => {
    if (pathname.includes('services')) return "Bonjour ! 👋\nJe consulte vos tarifs et j'aimerais un devis ou plus d'infos."
    if (pathname.includes('gallery')) return "Bonjour ! 👋\nJ'adore vos réalisations ! J'aimerais en savoir plus."
    if (pathname.includes('blog')) return "Bonjour ! 👋\nJe viens de lire votre article et j'aurais une question."
    if (pathname.includes('rendezvous') || pathname.includes('contact')) return "Bonjour ! 👋\nJe souhaite prendre rendez-vous. Merci !"
    return "Bonjour Miralocks ! 👋\nJ'aimerais avoir quelques renseignements."
  }

  return (
    <a
      href={`https://wa.me/22897989001?text=${encodeURIComponent(getMessage())}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Contacter via WhatsApp"
    >
      <i className="fab fa-whatsapp" />
    </a>
  )
}
