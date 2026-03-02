import express from 'express';
import cors from 'cors';
import {Pool} from 'pg';
import {runMigrations} from './migrate.js';
import {createJsonRpcHandler, createJsonRpcMethods} from './jsonrpc/index.js';

const app = express();
const pool = new Pool({connectionString: process.env.DATABASE_URL, idleTimeoutMillis: 30_000});

// Middleware
app.use(cors());
app.use(express.json());

// Health check for Docker (simple REST endpoint)
app.get('/health', (_req, res) => {
  res.json({status: 'ok', timestamp: new Date().toISOString()});
});

// Setup JSON-RPC endpoint
const jsonRpcMethods = createJsonRpcMethods(pool);
app.post('/rpc', createJsonRpcHandler(jsonRpcMethods));

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'Use POST /rpc for JSON-RPC requests or GET /health for healthcheck',
  });
});

const PORT = Number(process.env.PORT) || 3001;

// Démarrer le serveur avec migrations automatiques
async function startServer() {
  try {
    // Appliquer les migrations
    await runMigrations(pool);

    // Démarrer le serveur
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Backend: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Erreur au démarrage:', error);
    process.exit(1);
  }
}

startServer();
