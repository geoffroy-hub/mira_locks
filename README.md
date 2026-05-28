# Miralocks — Next.js

Projet **Miralocks** migré de HTML/CSS/JS vanilla vers **Next.js 15** (App Router) + **Supabase**.

## Stack technique

| Couche | Technologie |
|--------|-------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styles | CSS Variables + Tailwind CSS |
| Backend/DB | Supabase (PostgreSQL + Auth + Storage) |
| Déploiement | Vercel (recommandé) |

## Structure du projet

```
src/
├── app/
│   ├── layout.tsx          # Root layout (meta, fonts, schema.org)
│   ├── page.tsx            # Accueil
│   ├── services/           # Services & tarifs
│   ├── gallery/            # Galerie photos
│   ├── blog/               # Blog + [slug] (articles dynamiques)
│   ├── about/              # À propos
│   ├── contact/            # Page contact
│   ├── rendezvous/         # Formulaire de RDV
│   ├── avis/               # Formulaire d'avis
│   ├── confidentialite/    # Politique de confidentialité
│   ├── mentions-legales/   # Mentions légales
│   ├── suivi/              # Suivi commande
│   ├── admin/              # Tableau de bord admin
│   │   └── login/          # Connexion admin
│   └── api/                # API Routes Next.js
│       ├── rdv/            # POST/GET rendez-vous
│       ├── services/       # GET services
│       ├── blog/           # GET articles
│       ├── avis/           # GET/POST avis
│       └── visites/        # POST tracking
├── components/
│   ├── Navbar.tsx          # Navigation responsive
│   ├── Footer.tsx          # Pied de page
│   ├── PageLayout.tsx      # Layout partagé (Navbar + Footer + WhatsApp)
│   ├── WhatsAppFloat.tsx   # Bouton WhatsApp flottant
│   └── CookieBanner.tsx    # Bandeau cookies RGPD
└── lib/
    └── supabase.ts         # Client Supabase + helpers + types
backend/
├── sql/                    # Schéma SQL Supabase
└── functions/              # Edge Functions Supabase
```

## Installation

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer les variables d'environnement
cp .env.example .env.local
# Éditer .env.local avec vos clés Supabase

# 3. Lancer en développement
npm run dev

# 4. Build production
npm run build
npm start
```

## Variables d'environnement

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_SUPABASE_BUCKET=Miralocks-media
```

## Déploiement sur Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Ou lier à un projet existant
vercel --prod
```

Ajouter les variables d'environnement dans le dashboard Vercel : **Settings > Environment Variables**.

## Pages disponibles

| URL | Description |
|-----|-------------|
| `/` | Accueil avec services et avis |
| `/services` | Liste des services & tarifs Supabase |
| `/gallery` | Galerie photos Supabase |
| `/blog` | Articles de blog Supabase |
| `/blog/[slug]` | Article individuel |
| `/about` | À propos du salon |
| `/contact` | Formulaire de contact |
| `/rendezvous` | Prise de rendez-vous (→ Supabase) |
| `/avis` | Formulaire d'avis (→ Supabase, modéré) |
| `/admin` | Tableau de bord admin |
| `/admin/login` | Connexion admin Supabase Auth |

## Avantages de la migration Next.js

- **SSR/SSG** : Pages générées côté serveur → meilleur SEO
- **ISR** : Revalidation automatique des données (60s)
- **TypeScript** : Types stricts pour Supabase
- **Routing** : URLs propres sans `.html`
- **Redirects** : Anciens URLs `.html` redirigés automatiquement
- **API Routes** : Endpoints intégrés au projet
- **Image optimization** : `next/image` pour les performances
- **PWA** : Manifest conservé, service worker compatible
