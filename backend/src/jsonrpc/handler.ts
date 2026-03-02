import { Request, Response } from 'express';
import { JsonRpcRequest, JsonRpcResponse, JsonRpcErrorCode, JsonRpcHandlerMap } from './types.js';

/**
 * Create a JSON-RPC error response
 */
function createErrorResponse(
  code: number,
  message: string,
  id: string | number | null = null,
  data?: unknown
): JsonRpcResponse {
  const error = {
    code,
    message,
    ...(data !== undefined && { data }),
  };

  return {
    jsonrpc: '2.0',
    error,
    id,
  };
}

/**
 * Create a JSON-RPC success response
 */
function createSuccessResponse(result: unknown, id: string | number | null): JsonRpcResponse {
  return {
    jsonrpc: '2.0',
    result,
    id,
  };
}

/**
 * Validate JSON-RPC request format
 */
function isValidJsonRpcRequest(body: unknown): body is JsonRpcRequest {
  if (!body || typeof body !== 'object') return false;

  const req = body as Record<string, unknown>;

  return (
    req.jsonrpc === '2.0' &&
    typeof req.method === 'string' &&
    (req.id === undefined ||
      req.id === null ||
      typeof req.id === 'string' ||
      typeof req.id === 'number')
  );
}

/**
 * Create an Express handler for JSON-RPC requests
 */
export function createJsonRpcHandler(handlers: JsonRpcHandlerMap) {
  return async (req: Request, res: Response) => {
    // Validate request format
    if (!isValidJsonRpcRequest(req.body)) {
      return res
        .status(400)
        .json(
          createErrorResponse(
            JsonRpcErrorCode.INVALID_REQUEST,
            'Invalid Request: must be a valid JSON-RPC 2.0 request'
          )
        );
    }

    const { method, params, id } = req.body;

    // Check if method exists
    if (!handlers[method]) {
      return res
        .status(404)
        .json(
          createErrorResponse(JsonRpcErrorCode.METHOD_NOT_FOUND, `Method not found: ${method}`, id)
        );
    }

    try {
      // Execute the handler
      const result = await handlers[method](params);

      // Send success response
      return res.json(createSuccessResponse(result, id ?? null));
    } catch (error) {
      // Handle errors
      const err = error as Error;

      return res
        .status(500)
        .json(
          createErrorResponse(
            JsonRpcErrorCode.INTERNAL_ERROR,
            err.message || 'Internal error',
            id,
            process.env.NODE_ENV === 'development' ? { stack: err.stack } : undefined
          )
        );
    }
  };
}
