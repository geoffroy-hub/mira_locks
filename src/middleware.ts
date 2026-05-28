import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Routes admin accessibles sans authentification
const PUBLIC_ADMIN_PATHS = ['/admin/login']

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protéger uniquement les routes /admin (sauf la page de login)
  if (!pathname.startsWith('/admin')) {
    return NextResponse.next()
  }

  if (PUBLIC_ADMIN_PATHS.some(p => pathname.startsWith(p))) {
    return NextResponse.next()
  }

  // Vérifier le token Supabase depuis les cookies
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    // Variables d'environnement manquantes → rediriger vers login par sécurité
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  // Récupérer le token depuis les cookies (Supabase stocke la session dans sb-*-auth-token)
  const cookieHeader = request.headers.get('cookie') || ''

  // Chercher le cookie de session Supabase (format: sb-<project_ref>-auth-token)
  const authCookieMatch = cookieHeader.match(/sb-[^=]+-auth-token=([^;]+)/)

  if (!authCookieMatch) {
    // Pas de cookie de session → rediriger vers login
    const loginUrl = new URL('/admin/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  try {
    const tokenValue = decodeURIComponent(authCookieMatch[1])
    const parsed = JSON.parse(tokenValue)
    const accessToken = Array.isArray(parsed) ? parsed[0] : parsed?.access_token

    if (!accessToken) {
      throw new Error('Token manquant')
    }

    // Vérifier la validité du token avec Supabase
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: `Bearer ${accessToken}` } },
    })

    const { data: { user }, error } = await supabase.auth.getUser(accessToken)

    if (error || !user) {
      throw new Error('Session invalide')
    }

    // Utilisateur authentifié → laisser passer
    return NextResponse.next()
  } catch {
    // Token invalide ou expiré
    const loginUrl = new URL('/admin/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }
}

export const config = {
  // Appliquer le middleware sur toutes les routes /admin/* sauf les assets statiques
  matcher: ['/admin/:path*'],
}
