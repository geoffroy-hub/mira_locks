-- Miralocks — Schema principal
-- Tables: profils, services, rendez-vous, blog, galerie, avis, boutique, visites

-- 1. PROFILES (étend auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  nom TEXT,
  telephone TEXT,
  role TEXT DEFAULT 'client' CHECK (role IN ('client','admin')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profil visible par soi-même" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Profil modifiable par soi-même" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admin voit tout" ON profiles
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- 2. SERVICES
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nom TEXT NOT NULL,
  description TEXT,
  prix DECIMAL(10,2),
  duree INTEGER, -- en minutes
  categorie TEXT,
  actif BOOLEAN DEFAULT true,
  ordre INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Services visibles par tous" ON services
  FOR SELECT USING (true);

CREATE POLICY "Admin gère services" ON services
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- 3. RENDEZ-VOUS
CREATE TABLE IF NOT EXISTS rendezvous (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  client_nom TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_tel TEXT,
  service_id UUID REFERENCES services(id),
  service_nom TEXT,
  date_rdv DATE NOT NULL,
  heure TIME NOT NULL,
  statut TEXT DEFAULT 'en_attente' CHECK (statut IN ('en_attente','confirme','annule','termine')),
  note_admin TEXT,
  prix_total DECIMAL(10,2),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE rendezvous ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Client voit ses RDV" ON rendezvous
  FOR SELECT USING (client_id = auth.uid());

CREATE POLICY "Client crée RDV" ON rendezvous
  FOR INSERT WITH CHECK (client_id = auth.uid());

CREATE POLICY "Admin gère RDV" ON rendezvous
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- 4. BOUTIQUE (produits)
CREATE TABLE IF NOT EXISTS produits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nom TEXT NOT NULL,
  description TEXT,
  prix DECIMAL(10,2) NOT NULL,
  stock INTEGER DEFAULT 0,
  categorie TEXT,
  image_url TEXT,
  actif BOOLEAN DEFAULT true,
  ordre INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE produits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Produits actifs visibles" ON produits
  FOR SELECT USING (actif = true OR EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admin gère produits" ON produits
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- 5. COMMANDES
CREATE TABLE IF NOT EXISTS commandes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  client_nom TEXT,
  client_email TEXT,
  client_tel TEXT,
  adresse TEXT,
  items JSONB NOT NULL,
  sous_total DECIMAL(10,2),
  frais_livraison DECIMAL(10,2) DEFAULT 0,
  total DECIMAL(10,2) NOT NULL,
  statut TEXT DEFAULT 'en_attente' CHECK (statut IN ('en_attente','confirme','en_cours','expedie','livre','annule','rembourse')),
  methode_paiement TEXT,
  transaction_id TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE commandes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Client voit ses commandes" ON commandes
  FOR SELECT USING (client_id = auth.uid());

CREATE POLICY "Client crée commande" ON commandes
  FOR INSERT WITH CHECK (client_id = auth.uid());

CREATE POLICY "Admin gère commandes" ON commandes
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- 6. BLOG POSTS
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titre TEXT NOT NULL,
  slug TEXT UNIQUE,
  contenu TEXT,
  image_url TEXT,
  publie BOOLEAN DEFAULT false,
  auteur_id UUID REFERENCES profiles(id),
  ordre INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Posts publiés visibles" ON blog_posts
  FOR SELECT USING (publie = true OR EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admin gère posts" ON blog_posts
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- 7. GALERIE
CREATE TABLE IF NOT EXISTS galerie_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titre TEXT,
  description TEXT,
  image_url TEXT NOT NULL,
  publie BOOLEAN DEFAULT true,
  ordre INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE galerie_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Photos publiées visibles" ON galerie_photos
  FOR SELECT USING (publie = true OR EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admin gère galerie" ON galerie_photos
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- 8. AVIS CLIENTS
CREATE TABLE IF NOT EXISTS avis_clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  client_nom TEXT,
  note INTEGER CHECK (note BETWEEN 1 AND 5),
  commentaire TEXT,
  approuve BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE avis_clients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Avis approuvés visibles" ON avis_clients
  FOR SELECT USING (approuve = true OR EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Client crée avis" ON avis_clients
  FOR INSERT WITH CHECK (client_id = auth.uid());

CREATE POLICY "Admin gère avis" ON avis_clients
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- 9. VISITES (analytics)
CREATE TABLE IF NOT EXISTS visites (
  id BIGSERIAL PRIMARY KEY,
  page TEXT,
  referrer TEXT,
  user_agent TEXT,
  ip_hash TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE visites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin voit visites" ON visites
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Tout le monde peut insérer" ON visites
  FOR INSERT WITH CHECK (true);

-- 10. SITE SETTINGS
CREATE TABLE IF NOT EXISTS site_settings (
  id SERIAL PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value JSONB,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Settings visibles par tous" ON site_settings
  FOR SELECT USING (true);

CREATE POLICY "Admin modifie settings" ON site_settings
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- 11. HISTORIQUE (logs admin)
CREATE TABLE IF NOT EXISTS historique (
  id BIGSERIAL PRIMARY KEY,
  type TEXT,
  message TEXT,
  detail TEXT,
  admin_id UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE historique ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin voit historique" ON historique
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Fonction trigger updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER blog_posts_updated_at BEFORE UPDATE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER site_settings_updated_at BEFORE UPDATE ON site_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
