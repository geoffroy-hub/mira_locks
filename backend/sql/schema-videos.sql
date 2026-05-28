-- Miralocks — Schema projet VIDÉOS (jihpbaeozvksgsipljsb)
-- Table galerie_videos + Storage policies

-- TABLE GALERIE VIDÉOS
CREATE TABLE IF NOT EXISTS galerie_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titre TEXT,
  description TEXT,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  publie BOOLEAN DEFAULT true,
  ordre INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE galerie_videos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Vidéos publiées visibles" ON galerie_videos
  FOR SELECT USING (publie = true);

CREATE POLICY "Admin gère vidéos" ON galerie_videos
  FOR ALL USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ));

-- STORAGE BUCKET (à créer dans Storage UI si nécessaire)
INSERT INTO storage.buckets (id, name, public)
VALUES ('miralocks-videos', 'miralocks-videos', true)
ON CONFLICT (id) DO NOTHING;

-- STORAGE POLICIES
CREATE POLICY "Vidéos publiques lecture"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'miralocks-videos');

CREATE POLICY "Admin upload vidéos"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'miralocks-videos'
    AND EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admin supprime vidéos"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'miralocks-videos'
    AND EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );
