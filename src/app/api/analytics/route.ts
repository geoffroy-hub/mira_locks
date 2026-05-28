import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Extraire IP (pour géoloc basique, anonymisée)
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown'
    // On ne stocke pas l'IP en clair — on garde juste le pays si disponible
    const country = req.headers.get('x-vercel-ip-country') || null

    await supabase.from('analytics_events').insert({
      name: body.name,
      page: body.page,
      referrer: body.referrer,
      session_id: body.session_id,
      props: body.props || {},
      country,
      created_at: body.ts || new Date().toISOString(),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 }) // silencieux
  }
}

// Stats agrégées pour le dashboard admin
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const days = parseInt(searchParams.get('days') || '30')

    const since = new Date()
    since.setDate(since.getDate() - days)

    const [
      { count: totalEvents },
      { data: pageViews },
      { data: topPages },
      { data: topReferrers },
      { data: conversionEvents },
      { data: dailyData },
    ] = await Promise.all([
      // Total events
      supabase
        .from('analytics_events')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', since.toISOString()),

      // Sessions uniques (page_view)
      supabase
        .from('analytics_events')
        .select('session_id')
        .eq('name', 'page_view')
        .gte('created_at', since.toISOString()),

      // Top pages
      supabase
        .from('analytics_events')
        .select('page')
        .eq('name', 'page_view')
        .gte('created_at', since.toISOString()),

      // Top referrers
      supabase
        .from('analytics_events')
        .select('referrer')
        .eq('name', 'page_view')
        .gte('created_at', since.toISOString())
        .not('referrer', 'is', null),

      // Conversions (rdv, contact, avis)
      supabase
        .from('analytics_events')
        .select('name, created_at')
        .in('name', ['rdv_success', 'contact_submit', 'avis_submit', 'whatsapp_click'])
        .gte('created_at', since.toISOString()),

      // Données journalières
      supabase
        .from('analytics_events')
        .select('created_at, name')
        .gte('created_at', since.toISOString())
        .order('created_at', { ascending: true }),
    ])

    // Agréger sessions uniques
    const uniqueSessions = new Set((pageViews || []).map((r: any) => r.session_id)).size

    // Agréger top pages
    const pageCount: Record<string, number> = {}
    ;(topPages || []).forEach((r: any) => {
      const p = r.page || '/'
      pageCount[p] = (pageCount[p] || 0) + 1
    })
    const topPagesAgg = Object.entries(pageCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([page, views]) => ({ page, views }))

    // Agréger referrers
    const refCount: Record<string, number> = {}
    ;(topReferrers || []).forEach((r: any) => {
      if (!r.referrer) return
      try {
        const host = new URL(r.referrer).hostname.replace('www.', '')
        refCount[host] = (refCount[host] || 0) + 1
      } catch {}
    })
    const topReferrersAgg = Object.entries(refCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([source, visits]) => ({ source, visits }))

    // Conversions par type
    const convByType: Record<string, number> = {}
    ;(conversionEvents || []).forEach((r: any) => {
      convByType[r.name] = (convByType[r.name] || 0) + 1
    })

    // Daily chart (30 derniers jours)
    const dailyMap: Record<string, number> = {}
    for (let i = 0; i < days; i++) {
      const d = new Date(since)
      d.setDate(d.getDate() + i)
      dailyMap[d.toISOString().slice(0, 10)] = 0
    }
    ;(dailyData || [])
      .filter((r: any) => r.name === 'page_view')
      .forEach((r: any) => {
        const key = r.created_at.slice(0, 10)
        if (key in dailyMap) dailyMap[key]++
      })

    return NextResponse.json({
      period: days,
      totalEvents,
      uniqueSessions,
      topPages: topPagesAgg,
      topReferrers: topReferrersAgg,
      conversions: convByType,
      daily: Object.entries(dailyMap).map(([date, views]) => ({ date, views })),
    })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
