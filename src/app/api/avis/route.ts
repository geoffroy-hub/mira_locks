import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/supabase'
import { notifications } from '@/lib/webpush'
import { checkRateLimit, getIp } from '@/lib/ratelimit'
import { validateAvis } from '@/lib/validation'

export async function GET() {
  try {
    const data = await db.avis.list(true)
    return NextResponse.json(data)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const ip = getIp(req)
  const rl = checkRateLimit(ip, 'avis', 2, 60 * 60 * 1000)
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Vous avez déjà soumis un avis récemment. Merci de patienter.' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    )
  }

  try {
    const body = await req.json()

    const { valid, errors } = validateAvis(body)
    if (!valid) {
      return NextResponse.json({ error: errors.join(' '), errors }, { status: 400 })
    }

    const avisData = {
      nom:          body.nom.trim(),
      commentaire:  body.commentaire.trim(),
      note:         Number(body.note),
      service:      body.service?.trim() || null,
    }

    await db.avis.create(avisData)
    notifications.nouvelAvis(avisData.nom, avisData.note)
      .catch(err => console.error('[Push] Nouvel avis:', err))

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
