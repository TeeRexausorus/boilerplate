import { Router, Request, Response } from 'express';
import { Pool } from 'pg';

export function createInfoRouter(pool: Pool) {
  const router = Router();

  // Get app info from database
  router.get('/info', async (_req: Request, res: Response) => {
    try {
      const result = await pool.query('SELECT key, value FROM app_info');
      const info = result.rows.reduce(
        (acc, row) => {
          acc[row.key] = row.value;
          return acc;
        },
        {} as Record<string, string>
      );
      res.json(info);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  return router;
}
