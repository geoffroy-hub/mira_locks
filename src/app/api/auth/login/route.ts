import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { checkRateLimit, getIp } from '@/lib/ratelimit'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function POST(req: NextRequest) {
  // ── Brute-force protection : 5 essais / 15 min / IP ─────────────────────
  const ip = getIp(req)
  const rl = checkRateLimit(ip, 'login', 5, 15 * 60 * 1000)

  if (!rl.allowed) {
    const retryAfterMin = Math.ceil((rl.resetAt - Date.now()) / 60000)
    return NextResponse.json(
      { error: `Trop de tentatives. Réessayez dans ${retryAfterMin} minute(s).` },
      { status: 429, headers: { 'Retry-After': String(retryAfterMin * 60) } }
    )
  }

  try {
    const { email, password } = await req.json()
    if (!email || !password) {
      return NextResponse.json({ error: 'Email et mot de passe requis.' }, { status: 400 })
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error || !data.session) {
      return NextResponse.json(
        { error: 'Identifiants incorrects.', remaining: rl.remaining },
        { status: 401 }
      )
    }

    return NextResponse.json({ ok: true, session: data.session })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
