import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { sendNewsletter } from '@/lib/resend'
import { auth } from '@/lib/supabase'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function POST(req: NextRequest) {
  try {
    const session = await auth.getSession()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()

    // Récupérer tous les abonnés actifs
    const { data: subs } = await supabase
      .from('newsletter_subscribers')
      .select('email')
      .eq('actif', true)

    const recipients = (subs || []).map((s: any) => s.email)
    if (!recipients.length) {
      return NextResponse.json({ ok: true, sent: 0, message: 'Aucun abonné actif' })
    }

    await sendNewsletter({ ...body, recipients })

    return NextResponse.json({ ok: true, sent: recipients.length })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
