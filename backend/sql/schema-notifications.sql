-- ============================================================
-- Miralocks — Tables Notifications (Resend + VAPID)
-- À exécuter dans l'éditeur SQL Supabase
-- ============================================================

-- ── Push subscriptions ─────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS push_subscriptions (
  id          BIGSERIAL PRIMARY KEY,
  endpoint    TEXT UNIQUE NOT NULL,
  p256dh      TEXT NOT NULL,
  auth        TEXT NOT NULL,
  role        TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('admin', 'client')),
  user_email  TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_push_role ON push_subscriptions (role);
CREATE INDEX IF NOT EXISTS idx_push_email ON push_subscriptions (user_email);

ALTER TABLE push_subscriptions ENABLE ROW LEVEL SECURITY;

-- Tout le monde peut s'inscrire/désinscrire (son propre endpoint)
CREATE POLICY "Push subscribe public"
  ON push_subscriptions FOR INSERT WITH CHECK (true);

CREATE POLICY "Push delete own"
  ON push_subscriptions FOR DELETE
  USING (true); -- contrôlé par l'endpoint dans le code

-- Lecture admin uniquement
CREATE POLICY "Push read admin"
  ON push_subscriptions FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ));

-- ── Newsletter subscribers ──────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id         BIGSERIAL PRIMARY KEY,
  email      TEXT UNIQUE NOT NULL,
  nom        TEXT,
  actif      BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_newsletter_actif ON newsletter_subscribers (actif);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Newsletter subscribe public"
  ON newsletter_subscribers FOR INSERT WITH CHECK (true);

CREATE POLICY "Newsletter update own"
  ON newsletter_subscribers FOR UPDATE USING (true);

CREATE POLICY "Newsletter read admin"
  ON newsletter_subscribers FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ));

-- ── Newsletters planifiées ─────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS newsletters (
  id               BIGSERIAL PRIMARY KEY,
  sujet            TEXT NOT NULL,
  titre            TEXT NOT NULL,
  contenu          TEXT NOT NULL,
  cta_label        TEXT,
  cta_url          TEXT,
  statut           TEXT DEFAULT 'brouillon' CHECK (statut IN ('brouillon', 'programme', 'envoye')),
  date_envoi       DATE,
  date_envoi_reel  TIMESTAMPTZ,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE newsletters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Newsletters admin only"
  ON newsletters FOR ALL
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ));

-- ── Trigger updated_at auto ────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$;

DROP TRIGGER IF EXISTS push_subscriptions_updated_at ON push_subscriptions;
CREATE TRIGGER push_subscriptions_updated_at
  BEFORE UPDATE ON push_subscriptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS newsletter_subscribers_updated_at ON newsletter_subscribers;
CREATE TRIGGER newsletter_subscribers_updated_at
  BEFORE UPDATE ON newsletter_subscribers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

COMMENT ON TABLE push_subscriptions IS 'Abonnements push VAPID — admins + clients';
COMMENT ON TABLE newsletter_subscribers IS 'Abonnés newsletter Resend';
COMMENT ON TABLE newsletters IS 'Newsletters créées et planifiées';
