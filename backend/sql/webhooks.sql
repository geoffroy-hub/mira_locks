-- Miralocks — Webhooks pour paiements

CREATE TABLE IF NOT EXISTS webhook_logs (
  id BIGSERIAL PRIMARY KEY,
  source TEXT NOT NULL,
  event_type TEXT,
  payload JSONB,
  processed BOOLEAN DEFAULT false,
  error TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE webhook_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin voit webhooks" ON webhook_logs
  FOR ALL USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Fonction pour traiter le callback de paiement
CREATE OR REPLACE FUNCTION process_payment_callback()
RETURNS TRIGGER AS $$
BEGIN
  -- Mettre à jour la commande si transaction_id correspond
  IF NEW.source = 'kkiapay' OR NEW.source = 'paygate' OR NEW.source = 'fedapay' THEN
    UPDATE commandes
    SET statut = CASE
      WHEN (NEW.payload->>'status') IN ('success','completed','paid') THEN 'confirme'
      WHEN (NEW.payload->>'status') IN ('failed','cancelled') THEN 'annule'
      ELSE statut
    END,
    transaction_id = NEW.payload->>'transaction_id'
    WHERE transaction_id = NEW.payload->>'transaction_id'
       OR id::text = NEW.payload->>'order_id';
  END IF;

  NEW.processed = true;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER webhook_after_insert
  BEFORE INSERT ON webhook_logs
  FOR EACH ROW EXECUTE FUNCTION process_payment_callback();
