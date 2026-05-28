-- ============================================================
-- Miralocks — Schema complet galerie_photos (version corrigée)
-- Remplace la section galerie du schema.sql original
-- Compatible avec src/lib/supabase.ts et GalerieClient.tsx
-- ============================================================

-- Supprimer et recréer proprement (fresh install seulement)
-- DROP TABLE IF EXISTS galerie_photos;

CREATE TABLE IF NOT EXISTS galerie_photos (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titre       TEXT,
  url         TEXT NOT NULL,                  -- photo principale (réalisation ou thumbnail)
  categorie   TEXT,                            -- Locks, Crochet, Sisterlocks, Entretien, Teinture…
  publie      BOOLEAN DEFAULT true,
  ordre       INTEGER DEFAULT 0,
  -- Type de contenu
  type        TEXT DEFAULT 'realisation'
                CHECK (type IN ('realisation', 'avant_apres', 'video')),
  -- Avant / Après
  url_avant   TEXT,                            -- photo "avant" (type = avant_apres)
  url_apres   TEXT,                            -- photo "après" (type = avant_apres)
  -- Vidéo
  video_url   TEXT,                            -- URL YouTube / Instagram / directe (type = video)
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE galerie_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Photos publiées visibles" ON galerie_photos
  FOR SELECT USING (publie = true OR EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ));

CREATE POLICY "Admin gère galerie" ON galerie_photos
  FOR ALL USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ));

-- Index pour les filtres galerie
CREATE INDEX IF NOT EXISTS idx_galerie_type      ON galerie_photos(type);
CREATE INDEX IF NOT EXISTS idx_galerie_categorie ON galerie_photos(categorie);
CREATE INDEX IF NOT EXISTS idx_galerie_ordre     ON galerie_photos(ordre);

-- ============================================================
-- Données de démonstration (optionnel, à retirer en production)
-- ============================================================
INSERT INTO galerie_photos (titre, url, categorie, type, ordre) VALUES
  ('Locks débutant', '/public/images/apres1.webp', 'Locks', 'realisation', 1),
  ('Crochet locks', '/public/images/apres2.webp', 'Crochet', 'realisation', 2)
ON CONFLICT DO NOTHING;
