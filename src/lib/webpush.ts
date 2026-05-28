import webpush from 'web-push'
import { createClient } from '@supabase/supabase-js'

// Initialisation VAPID (une seule fois, côté serveur)
webpush.setVapidDetails(
  process.env.VAPID_SUBJECT || 'mailto:contact@miralocks.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
)

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// ── Types ────────────────────────────────────────────────────────────────────

export interface PushSubscriptionDB {
  id: string
  endpoint: string
  p256dh: string
  auth: string
  role: 'admin' | 'client'
  user_email?: string
  created_at: string
}

export interface PushPayload {
  title: string
  body: string
  icon?: string
  badge?: string
  url?: string
  tag?: string
  data?: Record<string, unknown>
}

// ── DB helpers ────────────────────────────────────────────────────────────────

export const pushDB = {
  /** Sauvegarder une subscription push */
  async save(sub: PushSubscriptionJSON, role: 'admin' | 'client', email?: string) {
    const keys = sub.keys as { p256dh: string; auth: string }
    const { error } = await supabase
      .from('push_subscriptions')
      .upsert({
        endpoint: sub.endpoint,
        p256dh: keys.p256dh,
        auth: keys.auth,
        role,
        user_email: email || null,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'endpoint' })
    if (error) throw error
  },

  /** Supprimer une subscription (désabonnement) */
  async remove(endpoint: string) {
    await supabase.from('push_subscriptions').delete().eq('endpoint', endpoint)
  },

  /** Récupérer toutes les subscriptions d'un rôle */
  async getByRole(role: 'admin' | 'client'): Promise<PushSubscriptionDB[]> {
    const { data, error } = await supabase
      .from('push_subscriptions')
      .select('*')
      .eq('role', role)
    if (error) throw error
    return data || []
  },

  /** Récupérer toutes les subscriptions clients */
  async getAllClients(): Promise<PushSubscriptionDB[]> {
    const { data } = await supabase
      .from('push_subscriptions')
      .select('*')
      .eq('role', 'client')
    return data || []
  },
}

// ── Envoi push ────────────────────────────────────────────────────────────────

/**
 * Envoie une notification push à une liste de subscriptions.
 * Retire automatiquement les endpoints expirés (410 Gone).
 */
export async function sendPush(
  subscriptions: PushSubscriptionDB[],
  payload: PushPayload
): Promise<{ sent: number; failed: number }> {
  const icon = payload.icon || 'https://miralocks.com/assets/favicon-192.png'
  const badge = payload.badge || 'https://miralocks.com/assets/favicon-96.png'

  const body = JSON.stringify({
    title: payload.title,
    body: payload.body,
    icon,
    badge,
    url: payload.url || 'https://miralocks.com',
    tag: payload.tag || 'miralocks',
    data: payload.data || {},
  })

  let sent = 0
  let failed = 0

  await Promise.allSettled(
    subscriptions.map(async (sub) => {
      try {
        await webpush.sendNotification(
          { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
          body,
          { TTL: 60 * 60 * 24 } // 24h
        )
        sent++
      } catch (err: any) {
        // Endpoint expiré → nettoyage automatique
        if (err.statusCode === 410 || err.statusCode === 404) {
          await pushDB.remove(sub.endpoint)
        }
        failed++
      }
    })
  )

  return { sent, failed }
}

// ── Notifications prêtes à l'emploi ──────────────────────────────────────────

export const notifications = {
  /** Admins : nouveau RDV soumis */
  async nouveauRdv(clientNom: string, date: string, heure: string) {
    const subs = await pushDB.getByRole('admin')
    return sendPush(subs, {
      title: '🔔 Nouveau rendez-vous !',
      body: `${clientNom} — ${new Date(date).toLocaleDateString('fr-FR')} à ${heure}`,
      url: 'https://miralocks.com/admin',
      tag: 'nouveau-rdv',
    })
  },

  /** Admins : nouvel avis soumis */
  async nouvelAvis(clientNom: string, note: number) {
    const subs = await pushDB.getByRole('admin')
    return sendPush(subs, {
      title: '⭐ Nouvel avis à modérer',
      body: `${clientNom} a laissé ${'★'.repeat(note)} — En attente d'approbation`,
      url: 'https://miralocks.com/admin',
      tag: 'nouvel-avis',
    })
  },

  /** Client : rappel RDV J-1 */
  async rappelRdvClient(email: string, service: string, heure: string) {
    const { data: subs } = await supabase
      .from('push_subscriptions')
      .select('*')
      .eq('role', 'client')
      .eq('user_email', email)
    if (!subs?.length) return { sent: 0, failed: 0 }
    return sendPush(subs, {
      title: '💆‍♀️ Votre RDV est demain !',
      body: `${service} à ${heure} — Miralocks, Agoè Cacaveli`,
      url: 'https://miralocks.com/rendezvous',
      tag: 'rappel-rdv',
    })
  },

  /** Tous les clients : promo / actualité */
  async broadcast(titre: string, corps: string, url = 'https://miralocks.com') {
    const subs = await pushDB.getAllClients()
    return sendPush(subs, {
      title: titre,
      body: corps,
      url,
      tag: 'promo',
    })
  },
}
