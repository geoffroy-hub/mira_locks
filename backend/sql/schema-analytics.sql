-- ============================================================
-- Miralocks Analytics — Table analytics_events
-- À exécuter dans l'éditeur SQL Supabase
-- ============================================================

CREATE TABLE IF NOT EXISTS analytics_events (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  page        TEXT,
  referrer    TEXT,
  session_id  TEXT,
  props       JSONB DEFAULT '{}',
  country     TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Index pour les requêtes temporelles (dashboard)
CREATE INDEX IF NOT EXISTS idx_analytics_events_created_at
  ON analytics_events (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_analytics_events_name
  ON analytics_events (name, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_analytics_events_session
  ON analytics_events (session_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_analytics_events_page
  ON analytics_events (page, created_at DESC);

-- RLS : écriture publique (tracking), lecture uniquement admin
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- Tout le monde peut insérer (tracking public)
CREATE POLICY "Analytics insert public"
  ON analytics_events FOR INSERT
  WITH CHECK (true);

-- Lecture réservée aux admins
CREATE POLICY "Analytics read admin"
  ON analytics_events FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Cleanup automatique après 1 an (optionnel)
-- SELECT cron.schedule('cleanup-analytics', '0 3 * * 0',
--   $$DELETE FROM analytics_events WHERE created_at < NOW() - INTERVAL '1 year'$$
-- );

COMMENT ON TABLE analytics_events IS 'Événements analytics Miralocks — tracking maison';
