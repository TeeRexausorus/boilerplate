import { Pool } from 'pg';
import { readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Système de migrations avec reset complet
 * Reset la base de données et rejoue toutes les migrations depuis le début
 */
export async function runMigrations(pool: Pool): Promise<void> {
  try {
    // 1. Reset complet de la base de données
    console.log('🗑️  Reset de la base de données...');
    const resetSQL = readFileSync(join(__dirname, '../reset.sql'), 'utf-8');
    await pool.query(resetSQL);
    console.log('✅ Base de données réinitialisée');

    // 2. Créer la table de tracking
    await pool.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version VARCHAR(255) PRIMARY KEY,
        applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 3. Lire tous les fichiers de migration
    const migrationsDir = join(__dirname, '../migrations');
    const migrationFiles = readdirSync(migrationsDir)
      .filter((file) => file.endsWith('.sql'))
      .sort(); // Tri alphabétique (001_, 002_, etc.)

    console.log(`📦 ${migrationFiles.length} migration(s) à appliquer`);

    // 4. Appliquer toutes les migrations
    for (const file of migrationFiles) {
      const version = file.replace('.sql', '');

      console.log(`🔄 Application de ${file}...`);
      const sql = readFileSync(join(migrationsDir, file), 'utf-8');

      await pool.query('BEGIN');
      try {
        await pool.query(sql);
        await pool.query('INSERT INTO schema_migrations (version) VALUES ($1)', [version]);
        await pool.query('COMMIT');
        console.log(`✅ ${file} appliqué avec succès`);
      } catch (err) {
        await pool.query('ROLLBACK');
        throw new Error(`Erreur lors de l'application de ${file}: ${(err as Error).message}`);
      }
    }

    console.log('✅ Toutes les migrations sont à jour');
  } catch (error) {
    console.error('❌ Erreur lors des migrations:', error);
    throw error;
  }
}
