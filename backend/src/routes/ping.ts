import { Router, Request, Response } from 'express';
import { Pool } from 'pg';

export function createPingRouter(pool: Pool) {
  const router = Router();

  // Database connection test
  router.get('/ping', async (_req: Request, res: Response) => {
    try {
      const client = await pool.connect();
      const now = await client.query('SELECT NOW()');
      client.release();
      res.json({ message: 'Pong!', db: { now: now.rows[0].now } });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  return router;
}
