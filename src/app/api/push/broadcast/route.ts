import { NextRequest, NextResponse } from 'next/server'
import { notifications } from '@/lib/webpush'
import { auth } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    // Vérif auth admin
    const session = await auth.getSession()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { titre, corps, url } = await req.json()
    if (!titre || !corps) return NextResponse.json({ error: 'titre et corps requis' }, { status: 400 })

    const result = await notifications.broadcast(titre, corps, url)
    return NextResponse.json(result)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
