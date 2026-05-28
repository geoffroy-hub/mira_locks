-- ============================================================
-- Miralocks — Migration galerie_photos
-- Aligne la table avec le code Next.js (GalerieClient + supabase.ts)
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

-- 1. Corriger les colonnes de base (le schema.sql original utilise
--    "image_url" mais le code utilise "url" et "categorie")
ALTER TABLE galerie_photos
  ADD COLUMN IF NOT EXISTS url        TEXT,
  ADD COLUMN IF NOT EXISTS categorie  TEXT,
  ADD COLUMN IF NOT EXISTS extrait    TEXT;

-- Copier image_url → url pour les lignes existantes
UPDATE galerie_photos SET url = image_url WHERE url IS NULL AND image_url IS NOT NULL;

-- Rendre url NOT NULL (après migration des données)
-- ALTER TABLE galerie_photos ALTER COLUMN url SET NOT NULL;

-- 2. Ajouter les champs pour les 3 types de contenu
ALTER TABLE galerie_photos
  ADD COLUMN IF NOT EXISTS type       TEXT DEFAULT 'realisation'
    CHECK (type IN ('realisation', 'avant_apres', 'video')),
  ADD COLUMN IF NOT EXISTS url_avant  TEXT,
  ADD COLUMN IF NOT EXISTS url_apres  TEXT,
  ADD COLUMN IF NOT EXISTS video_url  TEXT;

-- 3. Corriger la colonne "photo_url" du blog_posts
--    (le code utilise "photo_url" mais schema.sql crée "image_url")
ALTER TABLE blog_posts
  ADD COLUMN IF NOT EXISTS photo_url TEXT,
  ADD COLUMN IF NOT EXISTS extrait   TEXT,
  ADD COLUMN IF NOT EXISTS categorie TEXT;

UPDATE blog_posts SET photo_url = image_url WHERE photo_url IS NULL AND image_url IS NOT NULL;

-- 4. Corriger avis_clients
--    (le code utilise "nom", "service" mais schema crée "client_nom")
ALTER TABLE avis_clients
  ADD COLUMN IF NOT EXISTS nom        TEXT,
  ADD COLUMN IF NOT EXISTS note       INTEGER CHECK (note BETWEEN 1 AND 5),
  ADD COLUMN IF NOT EXISTS service    TEXT,
  ADD COLUMN IF NOT EXISTS commentaire TEXT;

UPDATE avis_clients
SET nom = client_nom
WHERE nom IS NULL AND client_nom IS NOT NULL;

-- 5. Corriger site_settings
--    (le code utilise id TEXT + valeur TEXT mais schema crée id SERIAL + key + value JSONB)
-- Option : créer une vue de compatibilité
CREATE TABLE IF NOT EXISTS site_settings_v2 (
  id          TEXT PRIMARY KEY,
  valeur      TEXT NOT NULL,
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE site_settings_v2 ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS "Settings visibles par tous v2" ON site_settings_v2
  FOR SELECT USING (true);

CREATE POLICY IF NOT EXISTS "Admin modifie settings v2" ON site_settings_v2
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Si vous préférez renommer la table existante et recréer :
-- DROP TABLE IF EXISTS site_settings;
-- ALTER TABLE site_settings_v2 RENAME TO site_settings;

-- ============================================================
-- Vérification rapide
-- ============================================================
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'galerie_photos'
ORDER BY ordinal_position;
