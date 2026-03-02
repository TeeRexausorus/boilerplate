import { Express } from 'express';
import { Pool } from 'pg';
import healthRouter from './health.js';
import { createPingRouter } from './ping.js';
import { createInfoRouter } from './info.js';

/**
 * Configure all application routes
 */
export function setupRoutes(app: Express, pool: Pool): void {
  // System routes (no prefix)
  app.use(healthRouter);

  // API routes
  app.use('/api', createPingRouter(pool));
  app.use('/api', createInfoRouter(pool));

  // 404 handler - must be last
  app.use((req, res) => {
    res.status(404).json({
      error: 'Not Found',
      path: req.originalUrl,
      message: 'The requested resource does not exist',
    });
  });
}
