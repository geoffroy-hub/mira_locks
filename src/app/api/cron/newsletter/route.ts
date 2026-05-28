import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { sendNewsletter } from '@/lib/resend'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function GET(req: NextRequest) {
  const secret = req.headers.get('authorization')?.replace('Bearer ', '')
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    // Récupérer les newsletters programmées pour aujourd'hui
    const today = new Date().toISOString().split('T')[0]
    const { data: newsletters } = await supabase
      .from('newsletters')
      .select('*, newsletter_subscribers(email)')
      .eq('statut', 'programme')
      .eq('date_envoi', today)

    if (!newsletters?.length) {
      return NextResponse.json({ ok: true, processed: 0 })
    }

    let processed = 0
    for (const nl of newsletters) {
      const recipients = nl.newsletter_subscribers?.map((s: any) => s.email) || []
      if (!recipients.length) continue

      await sendNewsletter({
        subject: nl.sujet,
        titre: nl.titre,
        corps: nl.contenu,
        cta_label: nl.cta_label,
        cta_url: nl.cta_url,
        recipients,
      })

      // Marquer comme envoyée
      await supabase
        .from('newsletters')
        .update({ statut: 'envoye', date_envoi_reel: new Date().toISOString() })
        .eq('id', nl.id)

      processed++
    }

    return NextResponse.json({ ok: true, processed })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
