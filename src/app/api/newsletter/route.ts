import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'
import { checkRateLimit, getIp } from '@/lib/ratelimit'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
const resend = new Resend(process.env.RESEND_API_KEY)
const FROM = process.env.RESEND_FROM_EMAIL || 'Miralocks <noreply@miralocks.com>'
const BASE = 'https://miralocks.com'

// POST → inscription newsletter
export async function POST(req: NextRequest) {
  // ── Rate limit : 3 inscriptions par IP par heure ──────────────────────────
  const ip = getIp(req)
  const rl = checkRateLimit(ip, 'newsletter', 3, 60 * 60 * 1000)
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Trop de demandes. Réessayez plus tard.' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    )
  }

  try {
    const { email, nom } = await req.json()
    if (!email) return NextResponse.json({ error: 'Email requis' }, { status: 400 })

    // Validation format email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Email invalide' }, { status: 400 })
    }

    const { error } = await supabase
      .from('newsletter_subscribers')
      .upsert({ email, nom: nom || null, actif: true, updated_at: new Date().toISOString() }, { onConflict: 'email' })

    if (error) throw error

    // Email de bienvenue aux nouvelles couleurs rose/violet
    await resend.emails.send({
      from: FROM,
      to: email,
      subject: '💌 Bienvenue dans la famille Miralocks !',
      html: `<!DOCTYPE html>
<html lang="fr"><head><meta charset="UTF-8"></head>
<body style="margin:0;padding:32px 16px;background:#F1E9E9;font-family:Arial,sans-serif;">
  <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#15173D,#982598);padding:32px;text-align:center;">
      <h1 style="margin:0;color:#E491C9;font-size:22px;">Bienvenue chez Miralocks ! 💌</h1>
    </div>
    <div style="padding:32px;">
      <p style="color:#5A4E6B;font-size:15px;line-height:1.7;">
        Bonjour ${nom || 'chère cliente'},<br/><br/>
        Merci de rejoindre la famille Miralocks ! Vous recevrez désormais nos actualités, conseils capillaires et offres exclusives.
      </p>
      <div style="text-align:center;margin:24px 0;">
        <a href="${BASE}/rendezvous" style="background:#982598;color:#fff;padding:14px 28px;border-radius:999px;font-weight:700;text-decoration:none;font-size:15px;">
          Réserver un RDV
        </a>
      </div>
      <p style="color:#aaa;font-size:12px;text-align:center;margin-top:24px;">
        <a href="${BASE}/unsubscribe?email=${encodeURIComponent(email)}" style="color:#aaa;">Se désabonner</a>
      </p>
    </div>
  </div>
</body></html>`,
    }).catch(() => {})

    return NextResponse.json({ ok: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

// DELETE → désabonnement
export async function DELETE(req: NextRequest) {
  try {
    const { email } = await req.json()
    if (!email) return NextResponse.json({ error: 'Email requis' }, { status: 400 })

    await supabase
      .from('newsletter_subscribers')
      .update({ actif: false })
      .eq('email', email)

    return NextResponse.json({ ok: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
