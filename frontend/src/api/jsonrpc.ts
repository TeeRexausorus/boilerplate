/**
 * JSON-RPC 2.0 Client
 */

export interface JsonRpcRequest {
  jsonrpc: '2.0';
  method: string;
  params?: unknown;
  id: string | number;
}

export interface JsonRpcSuccessResponse<T = unknown> {
  jsonrpc: '2.0';
  result: T;
  id: string | number;
}

export interface JsonRpcErrorResponse {
  jsonrpc: '2.0';
  error: {
    code: number;
    message: string;
    data?: unknown;
  };
  id: string | number;
}

export type JsonRpcResponse<T = unknown> = JsonRpcSuccessResponse<T> | JsonRpcErrorResponse;

export class JsonRpcError extends Error {
  constructor(
    public code: number,
    message: string,
    public data?: unknown
  ) {
    super(message);
    this.name = 'JsonRpcError';
  }
}

export class JsonRpcClient {
  private requestId = 0;

  constructor(private url: string) {}

  /**
   * Call a JSON-RPC method
   */
  async call<TResult = unknown, TParams = unknown>(
    method: string,
    params?: TParams
  ): Promise<TResult> {
    const id = ++this.requestId;

    const request: JsonRpcRequest = {
      jsonrpc: '2.0',
      method,
      ...(params !== undefined && { params }),
      id,
    };

    const response = await fetch(this.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}: ${response.statusText}`);
    }

    const data = (await response.json()) as JsonRpcResponse<TResult>;

    if ('error' in data) {
      throw new JsonRpcError(data.error.code, data.error.message, data.error.data);
    }

    return data.result;
  }
}

// Create a default client instance
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
export const rpcClient = new JsonRpcClient(`${API_URL}/rpc`);
