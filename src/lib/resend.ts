import { Resend } from 'resend'
import type { RendezVous } from './supabase'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM = process.env.RESEND_FROM_EMAIL || 'Miralocks <noreply@miralocks.com>'
const ADMIN = process.env.RESEND_ADMIN_EMAIL || 'admin@miralocks.com'
const BASE  = 'https://miralocks.com'

// ── Helpers ────────────────────────────────────────────────────────────────

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })
}

// ── Base HTML template ─────────────────────────────────────────────────────

function baseTemplate(content: string, preheader = ''): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Miralocks</title>
  <!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->
</head>
<body style="margin:0;padding:0;background:#F1E9E9;font-family:'Segoe UI',Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  ${preheader ? `<div style="display:none;max-height:0;overflow:hidden;color:#F5F3EF;">${preheader}</div>` : ''}
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F1E9E9;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#15173D 0%,#982598 100%);border-radius:16px 16px 0 0;padding:32px 40px;text-align:center;">
            <img src="${BASE}/assets/logo-transparent.webp" alt="Miralocks" width="80" style="display:block;margin:0 auto 12px;" />
            <h1 style="margin:0;color:#E491C9;font-family:Georgia,serif;font-size:22px;font-weight:700;letter-spacing:0.05em;">Institut Miralocks</h1>
            <p style="margin:6px 0 0;color:rgba(250,250,248,.65);font-size:13px;">Spécialiste Locks à Lomé, Togo</p>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="background:#fff;padding:40px;">
            ${content}
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#15173D;border-radius:0 0 16px 16px;padding:24px 40px;text-align:center;">
            <p style="margin:0 0 8px;color:rgba(250,250,248,.55);font-size:12px;">
              Agoè Cacaveli, Lomé, Togo · +228 97 98 90 01
            </p>
            <p style="margin:0;font-size:12px;">
              <a href="${BASE}" style="color:#E491C9;text-decoration:none;">miralocks.com</a>
              &nbsp;·&nbsp;
              <a href="https://wa.me/22897989001" style="color:#E491C9;text-decoration:none;">WhatsApp</a>
              &nbsp;·&nbsp;
              <a href="https://www.instagram.com/institut_Miralocks" style="color:#E491C9;text-decoration:none;">Instagram</a>
            </p>
            <p style="margin:12px 0 0;color:rgba(250,250,248,.3);font-size:11px;">
              © ${new Date().getFullYear()} Institut Miralocks · Tous droits réservés
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`
}

// ── 1. Confirmation RDV → Client ───────────────────────────────────────────

export async function sendConfirmationClient(rdv: Partial<RendezVous>) {
  const dateFormatted = rdv.date_rdv ? formatDate(rdv.date_rdv) : '—'

  const html = baseTemplate(`
    <h2 style="margin:0 0 8px;color:#15173D;font-family:Georgia,serif;font-size:24px;">
      Votre demande de RDV est reçue ! 🎉
    </h2>
    <p style="margin:0 0 24px;color:#5A4E6B;font-size:15px;line-height:1.6;">
      Bonjour <strong>${rdv.client_nom}</strong>, merci pour votre confiance.<br/>
      Nous avons bien reçu votre demande de rendez-vous et vous confirmerons sous peu.
    </p>

    <!-- Récap RDV -->
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#F1E9E9;border-radius:12px;margin-bottom:28px;">
      <tr><td style="padding:24px;">
        <p style="margin:0 0 12px;font-size:13px;font-weight:700;color:#15173D;text-transform:uppercase;letter-spacing:0.08em;">Récapitulatif</p>
        ${[
          ['Service', rdv.service_nom || 'À définir'],
          ['Date', dateFormatted],
          ['Heure', rdv.heure || '—'],
          ['Statut', '⏳ En attente de confirmation'],
        ].map(([k, v]) => `
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:10px;">
            <tr>
              <td style="color:#5A4E6B;font-size:13px;width:40%;">${k}</td>
              <td style="color:#15173D;font-size:14px;font-weight:600;">${v}</td>
            </tr>
          </table>
        `).join('')}
      </td></tr>
    </table>

    <p style="margin:0 0 20px;color:#5A4E6B;font-size:14px;line-height:1.7;">
      Vous recevrez une confirmation dès que nous aurons vérifié nos disponibilités. 
      En cas d'urgence, contactez-nous directement via WhatsApp.
    </p>

    <!-- CTA WhatsApp -->
    <table cellpadding="0" cellspacing="0" style="margin:0 auto 28px;">
      <tr><td style="background:#25D366;border-radius:999px;padding:14px 28px;">
        <a href="https://wa.me/22897989001?text=Bonjour%2C%20j'ai%20un%20RDV%20prévu%20le%20${encodeURIComponent(rdv.date_rdv || '')}"
           style="color:#fff;font-weight:700;font-size:15px;text-decoration:none;">
          💬 Nous contacter sur WhatsApp
        </a>
      </td></tr>
    </table>

    <p style="margin:0;color:#5A4E6B;font-size:13px;line-height:1.7;border-top:1px solid #F5F3EF;padding-top:20px;">
      <strong style="color:#15173D;">📍 Nous trouver :</strong><br/>
      Agoè Cacaveli, près école La Source, Lomé, Togo<br/>
      Ouvert Mardi – Samedi : 8h00 – 18h00
    </p>
  `, `Votre RDV Miralocks du ${dateFormatted} — confirmation en cours`)

  return resend.emails.send({
    from: FROM,
    to: rdv.client_email!,
    subject: `✅ Demande de RDV reçue — ${dateFormatted}`,
    html,
  })
}

// ── 2. Notification nouveau RDV → Admin ───────────────────────────────────

export async function sendNotificationAdmin(rdv: Partial<RendezVous>) {
  const dateFormatted = rdv.date_rdv ? formatDate(rdv.date_rdv) : '—'

  const html = baseTemplate(`
    <h2 style="margin:0 0 8px;color:#15173D;font-family:Georgia,serif;font-size:22px;">
      🔔 Nouveau rendez-vous !
    </h2>
    <p style="margin:0 0 24px;color:#5A4E6B;font-size:14px;">
      Un nouveau RDV vient d'être soumis sur miralocks.com.
    </p>

    <table width="100%" cellpadding="0" cellspacing="0" style="background:#F1E9E9;border-radius:12px;margin-bottom:24px;">
      <tr><td style="padding:24px;">
        ${[
          ['👤 Client', rdv.client_nom || '—'],
          ['📧 Email', rdv.client_email || '—'],
          ['📱 Tél.', rdv.client_tel || 'Non renseigné'],
          ['✂️ Service', rdv.service_nom || 'À définir'],
          ['📅 Date', dateFormatted],
          ['🕐 Heure', rdv.heure || '—'],
        ].map(([k, v]) => `
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:10px;">
            <tr>
              <td style="color:#5A4E6B;font-size:13px;width:35%;vertical-align:top;">${k}</td>
              <td style="color:#15173D;font-size:14px;font-weight:600;">${v}</td>
            </tr>
          </table>
        `).join('')}
      </td></tr>
    </table>

    <table cellpadding="0" cellspacing="0">
      <tr>
        <td style="background:#15173D;border-radius:999px;padding:12px 24px;margin-right:8px;">
          <a href="${BASE}/admin" style="color:#E491C9;font-weight:700;font-size:14px;text-decoration:none;">
            ✅ Gérer dans l'admin
          </a>
        </td>
        <td style="width:12px;"></td>
        <td style="background:#25D366;border-radius:999px;padding:12px 24px;">
          <a href="https://wa.me/${(rdv.client_tel || '').replace(/\D/g,'')}" style="color:#fff;font-weight:700;font-size:14px;text-decoration:none;">
            💬 Répondre WhatsApp
          </a>
        </td>
      </tr>
    </table>
  `, `Nouveau RDV de ${rdv.client_nom} le ${dateFormatted}`)

  return resend.emails.send({
    from: FROM,
    to: ADMIN,
    subject: `🔔 Nouveau RDV — ${rdv.client_nom} · ${dateFormatted}`,
    html,
  })
}

// ── 3. Rappel RDV J-1 → Client ────────────────────────────────────────────

export async function sendRappelRdv(rdv: Partial<RendezVous>) {
  const dateFormatted = rdv.date_rdv ? formatDate(rdv.date_rdv) : '—'

  const html = baseTemplate(`
    <h2 style="margin:0 0 8px;color:#15173D;font-family:Georgia,serif;font-size:24px;">
      Rappel : votre RDV est demain ! 💆‍♀️
    </h2>
    <p style="margin:0 0 24px;color:#5A4E6B;font-size:15px;line-height:1.6;">
      Bonjour <strong>${rdv.client_nom}</strong>,<br/>
      Nous vous rappelons que votre rendez-vous chez Miralocks est prévu <strong>demain</strong>.
    </p>

    <table width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#15173D,#982598);border-radius:14px;margin-bottom:28px;">
      <tr><td style="padding:28px;text-align:center;">
        <p style="margin:0 0 4px;color:rgba(250,250,248,.65);font-size:13px;text-transform:uppercase;letter-spacing:0.08em;">Votre rendez-vous</p>
        <p style="margin:0;color:#E491C9;font-family:Georgia,serif;font-size:26px;font-weight:700;">${rdv.heure}</p>
        <p style="margin:4px 0 0;color:#fff;font-size:16px;">${dateFormatted}</p>
        ${rdv.service_nom ? `<p style="margin:8px 0 0;color:rgba(250,250,248,.75);font-size:14px;">${rdv.service_nom}</p>` : ''}
      </td></tr>
    </table>

    <p style="margin:0 0 16px;color:#5A4E6B;font-size:14px;line-height:1.7;">
      <strong>📍 Adresse :</strong><br/>
      Agoè Cacaveli, près école La Source, Lomé
    </p>

    <p style="margin:0 0 24px;color:#5A4E6B;font-size:14px;line-height:1.7;">
      Besoin d'annuler ou de modifier votre RDV ? Contactez-nous au moins 2h à l'avance.
    </p>

    <table cellpadding="0" cellspacing="0" style="margin:0 auto;">
      <tr>
        <td style="background:#25D366;border-radius:999px;padding:14px 28px;">
          <a href="https://wa.me/22897989001?text=Bonjour%2C%20j'ai%20un%20RDV%20demain%20et%20souhaite%20le%20modifier."
             style="color:#fff;font-weight:700;font-size:15px;text-decoration:none;">
            💬 Modifier via WhatsApp
          </a>
        </td>
      </tr>
    </table>

    <p style="margin:24px 0 0;color:#5A4E6B;font-size:13px;text-align:center;">
      À demain ! Toute l'équipe Miralocks vous attend avec impatience. 🌿
    </p>
  `, `Rappel : votre RDV Miralocks est demain à ${rdv.heure}`)

  return resend.emails.send({
    from: FROM,
    to: rdv.client_email!,
    subject: `🔔 Rappel RDV demain à ${rdv.heure} — Miralocks`,
    html,
  })
}

// ── 4. Newsletter ──────────────────────────────────────────────────────────

export interface NewsletterPayload {
  subject: string
  titre: string
  corps: string
  cta_label?: string
  cta_url?: string
  recipients: string[]
}

export async function sendNewsletter(payload: NewsletterPayload) {
  const { subject, titre, corps, cta_label, cta_url, recipients } = payload

  const html = baseTemplate(`
    <h2 style="margin:0 0 16px;color:#15173D;font-family:Georgia,serif;font-size:24px;">
      ${titre}
    </h2>
    <div style="color:#5A4E6B;font-size:15px;line-height:1.8;margin-bottom:28px;">
      ${corps}
    </div>
    ${cta_label && cta_url ? `
    <table cellpadding="0" cellspacing="0" style="margin:0 auto 28px;">
      <tr><td style="background:#982598;border-radius:999px;padding:14px 32px;">
        <a href="${cta_url}" style="color:#fff;font-weight:700;font-size:15px;text-decoration:none;">
          ${cta_label}
        </a>
      </td></tr>
    </table>` : ''}
    <p style="margin:0;font-size:12px;color:#aaa;border-top:1px solid #F5F3EF;padding-top:16px;text-align:center;">
      Vous recevez cet email car vous êtes abonné(e) à la newsletter Miralocks.<br/>
      <a href="${BASE}/unsubscribe?email={{email}}" style="color:#982598;">Se désabonner</a>
    </p>
  `)

  // Envoi par batch de 50 (limite Resend)
  const batches: string[][] = []
  for (let i = 0; i < recipients.length; i += 50) {
    batches.push(recipients.slice(i, i + 50))
  }

  const results = []
  for (const batch of batches) {
    const result = await resend.emails.send({
      from: FROM,
      to: batch,
      subject,
      html,
    })
    results.push(result)
    // Rate limit courtesy pause
    if (batches.length > 1) await new Promise(r => setTimeout(r, 300))
  }

  return results
}
