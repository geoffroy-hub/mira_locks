import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/supabase'
import { sendConfirmationClient, sendNotificationAdmin } from '@/lib/resend'
import { notifications } from '@/lib/webpush'
import { checkRateLimit, getIp } from '@/lib/ratelimit'
import { validateRdv } from '@/lib/validation'

export async function GET() {
  try {
    const data = await db.rdv.list()
    return NextResponse.json(data)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  // Rate limit : 5 RDV par IP par 15 min
  const ip = getIp(req)
  const rl = checkRateLimit(ip, 'rdv', 5)
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Trop de demandes. Réessayez dans quelques minutes.' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    )
  }

  try {
    const body = await req.json()

    // Validation stricte des données
    const { valid, errors } = validateRdv(body)
    if (!valid) {
      return NextResponse.json({ error: errors.join(' '), errors }, { status: 400 })
    }

    // Sanitisation : ne garder que les champs attendus
    const rdvData = {
      client_nom:     body.client_nom.trim(),
      client_email:   body.client_email.toLowerCase().trim(),
      client_tel:     body.client_tel?.trim() || null,
      service_nom:    body.service_nom?.trim() || null,
      date_rdv:       body.date_rdv,
      heure:          body.heure,
      message:        body.message?.trim() || null,
    }

    await db.rdv.create(rdvData)

    sendConfirmationClient(rdvData).catch(err => console.error('[Resend] Confirmation client:', err))
    sendNotificationAdmin(rdvData).catch(err => console.error('[Resend] Notification admin:', err))
    notifications.nouveauRdv(rdvData.client_nom, rdvData.date_rdv, rdvData.heure)
      .catch(err => console.error('[Push] Notification admin:', err))

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
