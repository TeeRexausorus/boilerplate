import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import request from 'supertest';
import express from 'express';
import cors from 'cors';
import { createJsonRpcHandler, createJsonRpcMethods } from './jsonrpc/index.js';
import type { Pool, PoolClient, QueryResult } from 'pg';

type MockPool = {
  connect: ReturnType<typeof vi.fn>;
  query: ReturnType<typeof vi.fn>;
};

describe('JSON-RPC API', () => {
  let app: express.Application;
  let mockPool: MockPool;

  beforeEach(() => {
    // Create app with JSON-RPC
    app = express();
    app.use(cors());
    app.use(express.json());

    // Create a mock pool that we can control per test
    mockPool = {
      connect: vi.fn(),
      query: vi.fn(),
    };

    const jsonRpcMethods = createJsonRpcMethods(mockPool as unknown as Pool);
    app.post('/rpc', createJsonRpcHandler(jsonRpcMethods));
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('JSON-RPC health method', () => {
    it('should return status ok', async () => {
      const response = await request(app).post('/rpc').send({
        jsonrpc: '2.0',
        method: 'health',
        id: 1,
      });

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        jsonrpc: '2.0',
        id: 1,
      });
      expect(response.body.result).toHaveProperty('status', 'ok');
      expect(response.body.result).toHaveProperty('timestamp');
    });

    it('should return a valid timestamp', async () => {
      const response = await request(app).post('/rpc').send({
        jsonrpc: '2.0',
        method: 'health',
        id: 1,
      });

      const timestamp = new Date(response.body.result.timestamp);
      expect(timestamp).toBeInstanceOf(Date);
      expect(timestamp.getTime()).not.toBeNaN();
    });
  });

  describe('JSON-RPC ping method', () => {
    it('should return Pong with database time', async () => {
      const mockRelease = vi.fn();
      const mockQuery = vi.fn().mockResolvedValue({
        rows: [{ now: new Date('2024-01-01T12:00:00Z') }],
      });

      mockPool.connect.mockResolvedValue({
        query: mockQuery,
        release: mockRelease,
      } as unknown as PoolClient);

      const response = await request(app).post('/rpc').send({
        jsonrpc: '2.0',
        method: 'ping',
        id: 1,
      });

      expect(response.status).toBe(200);
      expect(response.body.result).toHaveProperty('message', 'Pong!');
      expect(response.body.result).toHaveProperty('db');
      expect(response.body.result.db).toHaveProperty('now');
      expect(mockRelease).toHaveBeenCalled();
    });

    it('should have CORS headers', async () => {
      const mockRelease = vi.fn();
      const mockQuery = vi.fn().mockResolvedValue({
        rows: [{ now: new Date('2024-01-01T12:00:00Z') }],
      });

      mockPool.connect.mockResolvedValue({
        query: mockQuery,
        release: mockRelease,
      } as unknown as PoolClient);

      const response = await request(app).post('/rpc').send({
        jsonrpc: '2.0',
        method: 'ping',
        id: 1,
      });

      expect(response.headers['access-control-allow-origin']).toBeDefined();
    });
  });

  describe('JSON-RPC info method', () => {
    it('should return app info from database', async () => {
      mockPool.query.mockResolvedValue({
        rows: [
          { key: 'welcome_message', value: 'Welcome!' },
          { key: 'version', value: '2.0.0' },
          { key: 'status', value: 'operational' },
        ],
      } as QueryResult);

      const response = await request(app).post('/rpc').send({
        jsonrpc: '2.0',
        method: 'info',
        id: 1,
      });

      expect(response.status).toBe(200);
      expect(response.body.result).toEqual({
        welcome_message: 'Welcome!',
        version: '2.0.0',
        status: 'operational',
      });
    });
  });

  describe('JSON-RPC error handling', () => {
    it('should return error for invalid request', async () => {
      const response = await request(app).post('/rpc').send({
        invalid: 'request',
      });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error.code).toBe(-32600);
    });

    it('should return error for unknown method', async () => {
      const response = await request(app).post('/rpc').send({
        jsonrpc: '2.0',
        method: 'unknownMethod',
        id: 1,
      });

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error.code).toBe(-32601);
    });

    it('should return error when method throws', async () => {
      mockPool.connect.mockRejectedValue(new Error('Database error'));

      const response = await request(app).post('/rpc').send({
        jsonrpc: '2.0',
        method: 'ping',
        id: 1,
      });

      expect(response.status).toBe(500);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error.code).toBe(-32603);
      expect(response.body.error.message).toBe('Database error');
    });
  });
});
