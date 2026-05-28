import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { checkRateLimit, getIp } from '@/lib/ratelimit'
import { validateCommande } from '@/lib/validation'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('commandes')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw error
    return NextResponse.json(data || [])
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const ip = getIp(req)
  const rl = checkRateLimit(ip, 'commandes', 3, 60 * 60 * 1000)
  if (!rl.allowed) {
    return NextResponse.json({ error: 'Trop de demandes. Réessayez plus tard.' }, { status: 429 })
  }

  try {
    const body = await req.json()
    const { valid, errors } = validateCommande(body)
    if (!valid) return NextResponse.json({ error: errors.join(' ') }, { status: 400 })

    const commande = {
      client_nom:        body.client_nom.trim(),
      client_email:      body.client_email.toLowerCase().trim(),
      client_tel:        body.client_tel?.trim() || null,
      produits:          body.produits,
      montant_total:     body.montant_total || 0,
      adresse_livraison: body.adresse_livraison.trim(),
      notes:             body.notes?.trim() || null,
      statut:            'en_attente',
    }

    const { error } = await supabase.from('commandes').insert(commande)
    if (error) throw error

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, statut } = await req.json()
    if (!id || !statut) return NextResponse.json({ error: 'id et statut requis' }, { status: 400 })
    const { error } = await supabase.from('commandes').update({ statut }).eq('id', id)
    if (error) throw error
    return NextResponse.json({ ok: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
