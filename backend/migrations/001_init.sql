-- Table pour stocker des informations générales de l'application
CREATE TABLE IF NOT EXISTS app_info (
  id SERIAL PRIMARY KEY,
  key VARCHAR(50) UNIQUE NOT NULL,
  value TEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insérer une info de bienvenue
INSERT INTO app_info (key, value) VALUES
  ('welcome_message', 'Bienvenue sur le boilerplate !'),
  ('version', '1.0.0'),
  ('status', 'operational')
ON CONFLICT (key) DO NOTHING;
