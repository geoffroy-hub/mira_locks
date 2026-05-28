-- Miralocks — Storage bucket + RLS policies

-- Créer le bucket (à exécuter dans Storage UI si pas automatique)
INSERT INTO storage.buckets (id, name, public)
VALUES ('miralocks-media', 'miralocks-media', true)
ON CONFLICT (id) DO NOTHING;

-- RLS Storage
CREATE POLICY "Images publiques en lecture"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'miralocks-media');

CREATE POLICY "Admin upload images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'miralocks-media'
    AND EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admin modifie ses images"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'miralocks-media'
    AND EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admin supprime images"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'miralocks-media'
    AND EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );
