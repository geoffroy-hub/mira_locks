import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
export const SUPABASE_BUCKET = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || 'Miralocks-media'

// Client Supabase principal
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Service {
  id: string
  nom: string
  description?: string
  prix?: number
  duree?: number
  categorie?: string
  actif: boolean
  ordre: number
  created_at: string
}

export interface RendezVous {
  id: string
  client_nom: string
  client_email: string
  client_tel?: string
  service_id?: string
  service_nom?: string
  date_rdv: string
  heure: string
  statut: 'en_attente' | 'confirme' | 'annule' | 'termine'
  note_admin?: string
  prix_total?: number
  created_at: string
}

export interface BlogPost {
  id: string
  titre: string
  slug: string
  contenu?: string
  extrait?: string
  photo_url?: string
  categorie?: string
  publie: boolean
  created_at: string
}

export interface GaleriePhoto {
  id: string
  titre?: string
  url: string
  categorie?: string
  publie: boolean
  ordre: number
  created_at: string
  // Champs étendus
  type?: 'realisation' | 'avant_apres' | 'video'
  url_avant?: string
  url_apres?: string
  video_url?: string
}

export interface AvisClient {
  id: string
  nom: string
  note: number
  commentaire: string
  service?: string
  approuve: boolean
  created_at: string
}

export interface SiteSetting {
  id: string
  valeur: string
  updated_at: string
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: 'mock-1',
    titre: "Les 5 secrets pour des locks hydratées toute l'année",
    slug: '5-secrets-locks-hydratees',
    categorie: 'Entretien',
    extrait: "L'hydratation est la clé de locks belles et saines. Découvrez nos conseils d'expertes pour maintenir vos locks nourries sous le soleil togolais.",
    contenu: `
      <p>L'hydratation est la base fondamentale pour avoir des locks saines, brillantes et fortes. Sous le soleil du Togo, le vent et la poussière peuvent rapidement assécher la fibre capillaire. Voici nos 5 secrets d'expertes pour en prendre soin au quotidien.</p>
      
      <h3>1. L'eau est votre meilleure alliée</h3>
      <p>Contrairement aux idées reçues, les locks ont besoin d'eau. Utilisez un vaporisateur quotidien avec de l'eau de source ou de l'eau tiède pour réveiller la fibre capillaire.</p>

      <h3>2. Sceller l'hydratation avec des huiles légères</h3>
      <p>L'eau s'évapore rapidement. Pour retenir l'humidité, appliquez une fine couche d'huile végétale légère comme l'huile de jojoba, d'avocat ou d'amande douce.</p>

      <h3>3. Le bain d'huile mensuel</h3>
      <p>Une fois par mois, offrez à vos locks un traitement en profondeur. Un bain d'huile tiède permet de nourrir en profondeur et de prévenir la casse.</p>

      <h3>4. Protéger ses locks la nuit</h3>
      <p>Le frottement contre les draps en coton absorbe l'humidité de vos cheveux. Portez un bonnet ou utilisez une taie d'oreiller en satin ou en soie.</p>

      <h3>5. Éviter les produits lourds</h3>
      <p>Bannissez les cires (wax) et les gels lourds qui créent des résidus et empêchent le cheveu de respirer et de s'hydrater correctement.</p>
    `,
    photo_url: 'https://images.unsplash.com/photo-1595959183075-c1d09e77b34b?auto=format&fit=crop&q=80&w=800',
    publie: true,
    created_at: '2025-01-15T12:00:00.000Z'
  },
  {
    id: 'mock-2',
    titre: "Crochet vs Twist : quelle méthode choisir pour débuter vos locks ?",
    slug: 'crochet-vs-twist-locks',
    categorie: 'Création',
    extrait: "Deux techniques populaires, deux résultats différents. On vous aide à choisir la méthode qui correspond à vos cheveux et à votre style de vie.",
    contenu: `
      <p>Commencer son voyage capillaire vers les locks est une étape importante. Deux méthodes principales s'affrontent pour le départ : la méthode au crochet et la méthode des twists (torsades). Décryptage complet pour vous aider à faire le bon choix.</p>
      
      <h3>La méthode des Twists (Torsades)</h3>
      <p>Cette méthode traditionnelle consiste à réaliser des torsades ou des tresses légères sur cheveux crépus ou frisés.</p>
      <ul>
        <li><strong>Avantages :</strong> Rendu très naturel, évolution fascinante à suivre, douceur pour le cuir chevelu.</li>
        <li><strong>Inconvénients :</strong> Processus de locking plus long (6 à 12 mois), craint l'eau les premiers mois.</li>
      </ul>

      <h3>La méthode au Crochet (Instant Locks)</h3>
      <p>À l'aide d'un micro-crochet de 0.5mm à 0.75mm, le coiffeur emmêle instantanément les cheveux pour créer la locks.</p>
      <ul>
        <li><strong>Avantages :</strong> Locks instantanées et solides dès le premier jour, aucun risque qu'elles ne se défassent au lavage.</li>
        <li><strong>Inconvénients :</strong> Toucher un peu plus rigide au début, nécessite une main d'œuvre qualifiée pour éviter d'abîmer le cheveu.</li>
      </ul>
    `,
    photo_url: 'https://images.unsplash.com/photo-1605497746444-ac9dbd324ce8?auto=format&fit=crop&q=80&w=800',
    publie: true,
    created_at: '2024-12-08T12:00:00.000Z'
  },
  {
    id: 'mock-3',
    titre: "Comment colorer ses locks sans les abîmer : guide complet",
    slug: 'comment-colorer-locks',
    categorie: 'Coloration',
    extrait: "La coloration des locks demande une technique spécifique. Notre experte vous explique tout pour obtenir une belle couleur sans fragiliser vos locks.",
    contenu: `
      <p>Apporter une touche de couleur à ses locks est une excellente façon d'exprimer sa personnalité. Cependant, les cheveux lockés sont particulièrement vulnérables aux traitements chimiques si la technique n'est pas maîtrisée. Voici notre guide complet pour colorer vos locks en toute sécurité.</p>
      
      <h3>1. L'évaluation de la santé de vos locks</h3>
      <p>Avant tout traitement de couleur, vos locks doivent être matures (au moins 1 an) et en parfaite santé. Des cheveux secs ou cassants ne supporteront pas une décoloration.</p>

      <h3>2. Préférer une coloration professionnelle</h3>
      <p>Les produits de coloration pénètrent au cœur de la locks. Si le rinçage n'est pas parfait, des résidus chimiques peuvent consumer la locks de l'intérieur. Un professionnel saura doser et rincer parfaitement.</p>

      <h3>3. L'importance cruciale du rinçage</h3>
      <p>C'est l'étape clé. Il faut rincer abondamment, parfois pendant plus de 20 minutes, pour s'assurer qu'aucun résidu chimique ne reste emprisonné dans les cheveux.</p>

      <h3>4. Les soins post-coloration</h3>
      <p>Une coloration assèche inévitablement les cheveux. Multipliez les soins hydratants et les bains d'huile nourrissants les semaines suivant votre couleur pour redonner force et éclat à votre couronne.</p>
    `,
    photo_url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
    publie: true,
    created_at: '2024-11-22T12:00:00.000Z'
  }
]

export const db = {
  services: {
    async list(onlyActive = true): Promise<Service[]> {
      let query = supabase.from('services').select('*').order('ordre', { ascending: true })
      if (onlyActive) query = query.eq('actif', true)
      const { data, error } = await query
      if (error) throw error
      return data || []
    },
    async create(data: Partial<Service>) {
      const { data: result, error } = await supabase.from('services').insert(data).select()
      if (error) throw error
      return result
    },
    async update(id: string, data: Partial<Service>) {
      const { data: result, error } = await supabase.from('services').update(data).eq('id', id).select()
      if (error) throw error
      return result
    },
    async delete(id: string) {
      const { error } = await supabase.from('services').delete().eq('id', id)
      if (error) throw error
    },
  },

  rdv: {
    async create(data: Partial<RendezVous>) {
      const { error } = await supabase.from('rendezvous').insert({ ...data, statut: 'en_attente' })
      if (error) throw error
    },
    async list(statut?: string): Promise<RendezVous[]> {
      let query = supabase.from('rendezvous').select('*').order('date_rdv', { ascending: true })
      if (statut) query = query.eq('statut', statut)
      const { data, error } = await query
      if (error) throw error
      return data || []
    },
    async setStatut(id: string, statut: string) {
      const { error } = await supabase.from('rendezvous').update({ statut }).eq('id', id)
      if (error) throw error
    },
    async delete(id: string) {
      const { error } = await supabase.from('rendezvous').delete().eq('id', id)
      if (error) throw error
    },
  },

  blog: {
    async list(onlyPublished = true): Promise<BlogPost[]> {
      try {
        let query = supabase.from('blog_posts').select('*').order('created_at', { ascending: false })
        if (onlyPublished) query = query.eq('publie', true)
        const { data, error } = await query
        if (error) throw error
        if (data && data.length > 0) return data
      } catch (err) {
        console.error("Supabase blog list error, using mock fallback:", err)
      }
      return MOCK_BLOG_POSTS
    },
    async get(slug: string): Promise<BlogPost | null> {
      try {
        const { data, error } = await supabase.from('blog_posts').select('*').eq('slug', slug).single()
        if (error) throw error
        if (data) return data
      } catch (err) {
        console.error("Supabase blog get error, using mock fallback:", err)
      }
      return MOCK_BLOG_POSTS.find(p => p.slug === slug) || null
    },
    async create(data: Partial<BlogPost>) {
      const { data: result, error } = await supabase.from('blog_posts').insert(data).select()
      if (error) throw error
      return result
    },
    async update(id: string, data: Partial<BlogPost>) {
      const { error } = await supabase.from('blog_posts').update(data).eq('id', id)
      if (error) throw error
    },
    async delete(id: string) {
      const { error } = await supabase.from('blog_posts').delete().eq('id', id)
      if (error) throw error
    },
  },

  galerie: {
    async list(onlyPublished = true): Promise<GaleriePhoto[]> {
      let query = supabase.from('galerie_photos').select('*').order('ordre', { ascending: true })
      if (onlyPublished) query = query.eq('publie', true)
      const { data, error } = await query
      if (error) throw error
      return data || []
    },
    async create(data: Partial<GaleriePhoto>) {
      const { error } = await supabase.from('galerie_photos').insert(data)
      if (error) throw error
    },
    async update(id: string, data: Partial<GaleriePhoto>) {
      const { error } = await supabase.from('galerie_photos').update(data).eq('id', id)
      if (error) throw error
    },
    async delete(id: string) {
      const { error } = await supabase.from('galerie_photos').delete().eq('id', id)
      if (error) throw error
    },
  },

  avis: {
    async list(onlyApproved = true): Promise<AvisClient[]> {
      let query = supabase.from('avis_clients').select('*').order('created_at', { ascending: false })
      if (onlyApproved) query = query.eq('approuve', true)
      const { data, error } = await query
      if (error) throw error
      return data || []
    },
    async create(data: Partial<AvisClient>) {
      const { error } = await supabase.from('avis_clients').insert({ ...data, approuve: false })
      if (error) throw error
    },
    async approve(id: string) {
      const { error } = await supabase.from('avis_clients').update({ approuve: true }).eq('id', id)
      if (error) throw error
    },
    async delete(id: string) {
      const { error } = await supabase.from('avis_clients').delete().eq('id', id)
      if (error) throw error
    },
  },

  settings: {
    async get(key: string): Promise<string | null> {
      const { data } = await supabase.from('site_settings').select('valeur').eq('id', key).single()
      return data?.valeur || null
    },
    async set(key: string, valeur: string) {
      const { error } = await supabase.from('site_settings').upsert({ id: key, valeur, updated_at: new Date().toISOString() })
      if (error) throw error
    },
    async getAll(): Promise<SiteSetting[]> {
      const { data, error } = await supabase.from('site_settings').select('*')
      if (error) throw error
      return data || []
    },
  },

  visites: {
    async track(page: string) {
      const { error: _e } = await supabase.from('visites').insert({ page, referrer: null, user_agent: '' }); void _e
    },
    async stats() {
      const now = new Date()
      const todayStart = new Date(now); todayStart.setHours(0,0,0,0)
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

      const [{ count: jour }, { count: mois }, { count: total }] = await Promise.all([
        supabase.from('visites').select('*', { count: 'exact', head: true }).gte('created_at', todayStart.toISOString()),
        supabase.from('visites').select('*', { count: 'exact', head: true }).gte('created_at', monthStart.toISOString()),
        supabase.from('visites').select('*', { count: 'exact', head: true }),
      ])
      return { jour: jour || 0, mois: mois || 0, total: total || 0 }
    },
  },
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const auth = {
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return data
  },
  async signOut() {
    await supabase.auth.signOut()
  },
  async getSession() {
    const { data } = await supabase.auth.getSession()
    return data.session
  },
  async isAdmin() {
    const session = await this.getSession()
    return !!session
  },
}

// ─── Storage ─────────────────────────────────────────────────────────────────

export const storage = {
  async upload(folder: string, file: File): Promise<string> {
    const ext = file.name.split('.').pop()?.toLowerCase()
    const name = `${folder}/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`
    const { error } = await supabase.storage.from(SUPABASE_BUCKET).upload(name, file)
    if (error) throw error
    const { data } = supabase.storage.from(SUPABASE_BUCKET).getPublicUrl(name)
    return data.publicUrl
  },
  async delete(url: string) {
    const path = url.split(`/${SUPABASE_BUCKET}/`)[1]
    if (!path) return
    await supabase.storage.from(SUPABASE_BUCKET).remove([path])
  },
}
