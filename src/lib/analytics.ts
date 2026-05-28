/**
 * Miralocks Analytics
 * Tracking maison via Supabase + event custom
 * Compatible avec Plausible / GA4 optionnel
 */

const SITE = 'https://miralocks.com'

// ── Types ────────────────────────────────────────────────────────────────────

export type EventName =
  | 'page_view'
  | 'rdv_start'
  | 'rdv_submit'
  | 'rdv_success'
  | 'contact_submit'
  | 'avis_submit'
  | 'whatsapp_click'
  | 'gallery_open'
  | 'blog_read'
  | 'service_view'
  | 'pwa_install'
  | 'search'
  | 'share'
  | 'scroll_depth'
  | 'outbound_link'

export interface AnalyticsEvent {
  name: EventName
  page?: string
  props?: Record<string, string | number | boolean>
}

// ── Core tracker ─────────────────────────────────────────────────────────────

class Analytics {
  private sessionId: string
  private startTime: number
  private scrollDepthFired: Set<number> = new Set()

  constructor() {
    this.sessionId = this.getOrCreateSession()
    this.startTime = Date.now()
  }

  private getOrCreateSession(): string {
    if (typeof window === 'undefined') return ''
    let sid = sessionStorage.getItem('ml_sid')
    if (!sid) {
      sid = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      sessionStorage.setItem('ml_sid', sid)
    }
    return sid
  }

  // Envoie l'event vers notre API Route Next.js (→ Supabase)
  async track(event: AnalyticsEvent): Promise<void> {
    if (typeof window === 'undefined') return
    if (process.env.NODE_ENV === 'development') {
      console.debug('[Analytics]', event.name, event.props)
    }

    const payload = {
      name: event.name,
      page: event.page || window.location.pathname,
      referrer: document.referrer || null,
      ua: navigator.userAgent,
      session_id: this.sessionId,
      props: event.props || {},
      ts: new Date().toISOString(),
    }

    // Fire-and-forget — ne bloque jamais l'UI
    navigator.sendBeacon
      ? navigator.sendBeacon('/api/analytics', JSON.stringify(payload))
      : fetch('/api/analytics', { method: 'POST', body: JSON.stringify(payload), keepalive: true }).catch(() => {})

    // Plausible optionnel (si script chargé)
    if (typeof (window as any).plausible === 'function') {
      (window as any).plausible(event.name, { props: event.props })
    }

    // GA4 optionnel
    if (typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', event.name, event.props)
    }
  }

  // Scroll depth automatique
  initScrollDepth(): () => void {
    if (typeof window === 'undefined') return () => {}
    const thresholds = [25, 50, 75, 90, 100]

    const onScroll = () => {
      const scrolled = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      )
      for (const t of thresholds) {
        if (scrolled >= t && !this.scrollDepthFired.has(t)) {
          this.scrollDepthFired.add(t)
          this.track({ name: 'scroll_depth', props: { depth: t } })
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }

  // Temps passé sur la page
  getTimeOnPage(): number {
    return Math.round((Date.now() - this.startTime) / 1000)
  }

  // Liens sortants
  trackOutbound(url: string): void {
    this.track({ name: 'outbound_link', props: { url } })
  }
}

// Singleton côté client
let _analytics: Analytics | null = null

export function getAnalytics(): Analytics {
  if (!_analytics) _analytics = new Analytics()
  return _analytics
}

// Helpers raccourcis
export const track = (event: AnalyticsEvent) => getAnalytics().track(event)
