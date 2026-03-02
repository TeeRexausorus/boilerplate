-- Script pour réinitialiser complètement la base de données
-- Supprime TOUTES les tables et réinitialise les migrations

-- Supprimer toutes les tables (CASCADE supprime aussi les dépendances)
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;

-- Redonner les permissions (user entre guillemets car mot réservé)
GRANT ALL ON SCHEMA public TO "user";
GRANT ALL ON SCHEMA public TO public;
