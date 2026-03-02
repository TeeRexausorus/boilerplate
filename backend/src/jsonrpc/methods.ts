import {Pool} from 'pg';
import {JsonRpcHandlerMap} from './types.js';

/**
 * Create all JSON-RPC method handlers
 */
export function createJsonRpcMethods(pool: Pool): JsonRpcHandlerMap {
  return {
    /**
     * health - Health check
     * No params required
     */
    health: async () => {
      return {
        status: 'ok',
        timestamp: new Date().toISOString(),
      };
    },

    /**
     * ping - Database connection test
     * No params required
     */
    ping: async () => {
      const client = await pool.connect();
      try {
        const now = await client.query('SELECT NOW()');
        return {
          message: 'Pong!',
          db: {
            now: now.rows[0].now,
          },
        };
      } finally {
        client.release();
      }
    },

    /**
     * info - Get application info from database
     * No params required
     */
    info: async () => {
      const result = await pool.query('SELECT key, value FROM app_info');
      return result.rows.reduce(
        (acc, row) => {
          acc[row.key] = row.value;
          return acc;
        },
        {} as Record<string, string>
      );
    },
  };
}
