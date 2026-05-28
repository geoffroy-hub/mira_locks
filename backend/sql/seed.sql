-- Miralocks — Données initiales

-- Services (locks, tressage, soins)
INSERT INTO services (nom, description, prix, duree, categorie, ordre) VALUES
('Création de locks (départ sous rasta)', 'Création de locks à partir de cheveux libres ou tressés. Technique précise pour un rendu naturel et durable.', 45000, 360, 'locks', 1),
('Resserrage complet', 'Entretien régulier des locks mature avec nettoyage du cuir chevelu.', 20000, 180, 'entretien', 2),
('Resserrage pointes', 'Resserrage uniquement sur les pointes pour garder la forme des locks.', 12000, 90, 'entretien', 3),
('Crochet (départ locks)', 'Technique douce sans crochet métallique pour démarrer des locks propres.', 35000, 240, 'locks', 4),
('Lavage + soin naturel', 'Shampooing doux, masque nutritif aux huiles essentielles, séchage.', 10000, 60, 'soins', 5),
('Coloration végétale / Henné', 'Coloration naturelle au henné ou plantes pures, sans ammoniaque.', 25000, 120, 'soins', 6),
('Coupe + style', 'Coupe d"entretien et mise en forme de votre coiffure.', 8000, 45, 'coiffure', 7),
('Tressage Box Braids / Fulani', 'Tresses protectrices sur cheveux naturels ou locks.', 30000, 240, 'tressage', 8)
ON CONFLICT DO NOTHING;

-- Produits boutique
INSERT INTO produits (nom, description, prix, stock, categorie, ordre) VALUES
('Huile Miralocks (100ml)', 'Mélange d"huiles essentielles pour nourrir le cuir chevelu et les locks.', 8500, 50, 'huiles', 1),
('Bonnets en Satin (Lot de 2)', 'Bonnets doux pour protéger vos locks la nuit.', 6000, 100, 'accessoires', 2),
('Shampooing Doux Bio (250ml)', 'Nettoie en douceur sans agresser le cuir chevelu.', 12000, 30, 'soins', 3),
('Gel Lock Glue (200g)', 'Fixe les rebelles et lisse les petits bourres.', 7000, 40, 'styling', 4),
('Peigne métallique fin', 'Idéal pour le resserrage précis des locks.', 3500, 60, 'accessoires', 5)
ON CONFLICT DO NOTHING;

-- Blog posts exemples
INSERT INTO blog_posts (titre, slug, contenu, publie, ordre) VALUES
('Les bienfaits des locks sur cheveux naturels', 'bienfaits-locks-cheveux-naturels', '<p>Les locks sont bien plus qu"une simple coiffure...</p>', true, 1),
('Comment entretenir ses locks en saison sèche', 'entretenir-locks-saison-seche', '<p>À Lomé, la chaleur peut assécher vos locks...</p>', true, 2)
ON CONFLICT DO NOTHING;

-- Site settings
INSERT INTO site_settings (key, value) VALUES
('site_name', '"Miralocks"'),
('site_description', '"Spécialiste en locks et cheveux naturels à Lomé"'),
('contact_email', '"contact@miralocks.com"'),
('contact_phone', '"+228 97 98 90 01"'),
('address', '"Lomé, Togo"'),
('social_links', '{"facebook": "", "instagram": "", "tiktok": ""}'),
('opening_hours', '{"lundi": "9h-18h", "mardi": "9h-18h", "mercredi": "9h-18h", "jeudi": "9h-18h", "vendredi": "9h-18h", "samedi": "9h-15h", "dimanche": "Fermé"}')
ON CONFLICT (key) DO NOTHING;
