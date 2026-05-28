'use client'
import { useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { getAnalytics } from '@/lib/analytics'

export default function AnalyticsProvider() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const analytics = useRef(getAnalytics())

  // Page view à chaque navigation
  useEffect(() => {
    analytics.current.track({
      name: 'page_view',
      page: pathname + (searchParams.toString() ? `?${searchParams}` : ''),
    })
  }, [pathname, searchParams])

  // Scroll depth sur chaque page
  useEffect(() => {
    const cleanup = analytics.current.initScrollDepth()
    return cleanup
  }, [pathname])

  // Liens sortants auto-trackés
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest('a')
      if (!el) return
      const href = el.getAttribute('href') || ''
      if (href.startsWith('http') && !href.includes('miralocks.com')) {
        analytics.current.trackOutbound(href)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return null
}
