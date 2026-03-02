#!/usr/bin/env node
import { Pool } from 'pg';
import { runMigrations } from './migrate.js';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

console.log('🔄 Exécution manuelle des migrations...\n');

runMigrations(pool)
  .then(() => {
    console.log('\n✅ Migrations terminées');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Erreur:', error);
    process.exit(1);
  });
