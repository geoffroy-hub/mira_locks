/**
 * Rate limiter léger basé sur un Map en mémoire (par IP).
 * Pas de dépendance externe — fonctionne sur Vercel Edge et Node.
 * Pour une prod à fort trafic, remplacer par @upstash/ratelimit.
 */

interface Entry {
  count: number
  resetAt: number
}

const store = new Map<string, Entry>()

// Nettoyage périodique pour éviter les fuites mémoire
setInterval(() => {
  const now = Date.now()
  for (const [key, entry] of store.entries()) {
    if (entry.resetAt < now) store.delete(key)
  }
}, 60_000)

/**
 * @param ip        Adresse IP du client
 * @param route     Identifiant de la route (ex: "rdv", "newsletter")
 * @param limit     Nombre max de requêtes
 * @param windowMs  Fenêtre de temps en ms (défaut: 15 min)
 */
export function checkRateLimit(
  ip: string,
  route: string,
  limit: number,
  windowMs = 15 * 60 * 1000
): { allowed: boolean; remaining: number; resetAt: number } {
  const key = `${route}:${ip}`
  const now = Date.now()

  let entry = store.get(key)

  if (!entry || entry.resetAt < now) {
    entry = { count: 1, resetAt: now + windowMs }
    store.set(key, entry)
    return { allowed: true, remaining: limit - 1, resetAt: entry.resetAt }
  }

  entry.count++

  if (entry.count > limit) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt }
  }

  return { allowed: true, remaining: limit - entry.count, resetAt: entry.resetAt }
}

/** Extrait l'IP depuis une NextRequest */
export function getIp(req: Request): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    '127.0.0.1'
  )
}
