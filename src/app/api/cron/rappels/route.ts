import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { sendRappelRdv } from '@/lib/resend'
import { notifications } from '@/lib/webpush'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// Vercel Cron appelle cette route tous les jours à 9h (cf. vercel.json)
export async function GET(req: NextRequest) {
  // Vérification du secret cron
  const secret = req.headers.get('authorization')?.replace('Bearer ', '')
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    // Trouver les RDV de demain avec statut confirmé
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const tomorrowStr = tomorrow.toISOString().split('T')[0]

    const { data: rdvs, error } = await supabase
      .from('rendezvous')
      .select('*')
      .eq('date_rdv', tomorrowStr)
      .eq('statut', 'confirme')

    if (error) throw error
    if (!rdvs?.length) {
      return NextResponse.json({ ok: true, processed: 0, message: 'Aucun RDV demain' })
    }

    let emailSent = 0
    let pushSent = 0
    const errors: string[] = []

    await Promise.allSettled(
      rdvs.map(async (rdv) => {
        try {
          // Email rappel
          if (rdv.client_email) {
            await sendRappelRdv(rdv)
            emailSent++
          }

          // Push rappel
          if (rdv.client_email) {
            const result = await notifications.rappelRdvClient(
              rdv.client_email,
              rdv.service_nom || 'Votre rendez-vous',
              rdv.heure
            )
            pushSent += result.sent
          }
        } catch (err: any) {
          errors.push(`RDV ${rdv.id}: ${err.message}`)
        }
      })
    )

    console.log(`[Cron Rappels] ${rdvs.length} RDV · ${emailSent} emails · ${pushSent} push · ${errors.length} erreurs`)

    return NextResponse.json({
      ok: true,
      date: tomorrowStr,
      rdvs: rdvs.length,
      emailSent,
      pushSent,
      errors,
    })
  } catch (e: any) {
    console.error('[Cron Rappels]', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
