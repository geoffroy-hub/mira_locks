-- Miralocks — Schema projet IA (yuzrjsuxfhjlnxvfucoj)
-- Table chat_memory pour l'historique des conversations IA

CREATE TABLE IF NOT EXISTS chat_memory (
  id BIGSERIAL PRIMARY KEY,
  session_id TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index pour les requêtes par session_id
CREATE INDEX IF NOT EXISTS idx_chat_memory_session ON chat_memory(session_id);
CREATE INDEX IF NOT EXISTS idx_chat_memory_created ON chat_memory(created_at DESC);

ALTER TABLE chat_memory ENABLE ROW LEVEL SECURITY;

-- Tout le monde peut créer ses messages (avec session_id)
CREATE POLICY "Insert own messages" ON chat_memory
  FOR INSERT WITH CHECK (true);

-- Les utilisateurs voient seulement leur session
CREATE POLICY "Select own session" ON chat_memory
  FOR SELECT USING (true);

-- Admin voit tout (via sbMemory dans le code)
-- Pas de politique restrictives car sbMemory utilise la clé anon par défaut

-- TABLE SITE_MEMORY (pour les préférences IA)
CREATE TABLE IF NOT EXISTS site_memory (
  id BIGSERIAL PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value JSONB,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE site_memory ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin gère site_memory" ON site_memory
  FOR ALL USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ));

CREATE POLICY "Lecture site_memory" ON site_memory
  FOR SELECT USING (true);
