import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { checkRateLimit, getIp } from '@/lib/ratelimit'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function GET(req: NextRequest) {
  // Rate limit : 10 recherches par IP par 10 min
  const ip = getIp(req)
  const rl = checkRateLimit(ip, 'suivi', 10, 10 * 60 * 1000)
  if (!rl.allowed) {
    return NextResponse.json({ error: 'Trop de recherches. Réessayez dans quelques minutes.' }, { status: 429 })
  }

  const email = req.nextUrl.searchParams.get('email')
  if (!email) return NextResponse.json({ error: 'Email requis' }, { status: 400 })

  try {
    const { data, error } = await supabase
      .from('rendez_vous')
      .select('client_nom, service_nom, date_rdv, heure, statut')
      .eq('client_email', email.toLowerCase().trim())
      .order('date_rdv', { ascending: false })
      .limit(10)

    if (error) throw error

    return NextResponse.json(data || [])
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
