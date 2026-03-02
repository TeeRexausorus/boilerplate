import { rpcClient } from './jsonrpc';

/**
 * Type definitions for API responses
 */

export interface HealthResponse {
  status: string;
  timestamp: string;
}

export interface PingResponse {
  message: string;
  db: {
    now: string;
  };
}

export type InfoResponse = Record<string, string>;

/**
 * API Methods using JSON-RPC
 */

export const api = {
  /**
   * Health check
   */
  health: () => rpcClient.call<HealthResponse>('health'),

  /**
   * Ping database
   */
  ping: () => rpcClient.call<PingResponse>('ping'),

  /**
   * Get application info
   */
  info: () => rpcClient.call<InfoResponse>('info'),
};
