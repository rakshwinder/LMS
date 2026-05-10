import winston from 'winston';
import path from 'path';

const { combine, timestamp, json, colorize, simple, errors } = winston.format;

const isProduction = process.env.NODE_ENV === 'production';
const logLevel = process.env.LOG_LEVEL ?? (isProduction ? 'info' : 'debug');

// ─── Custom Format ──────────────────────────────────────────────────────────────

const logFormat = combine(
  errors({ stack: true }),
  timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  json()
);

// ─── Transports ─────────────────────────────────────────────────────────────────

const transports: winston.transport[] = [];

if (isProduction) {
  // File transports for production
  transports.push(
    new winston.transports.File({
      filename: path.join(process.cwd(), 'logs', 'error.log'),
      level: 'error',
      format: logFormat,
      maxsize: 5 * 1024 * 1024, // 5MB
      maxFiles: 5,
    }),
    new winston.transports.File({
      filename: path.join(process.cwd(), 'logs', 'combined.log'),
      format: logFormat,
      maxsize: 10 * 1024 * 1024, // 10MB
      maxFiles: 10,
    })
  );
} else {
  // Console transport for development
  transports.push(
    new winston.transports.Console({
      format: combine(
        colorize({ all: true }),
        timestamp({ format: 'HH:mm:ss' }),
        simple()
      ),
    })
  );
}

// ─── Logger Instance ────────────────────────────────────────────────────────────

const logger = winston.createLogger({
  level: logLevel,
  format: logFormat,
  transports,
  exitOnError: false,
});

// ─── Helpers ────────────────────────────────────────────────────────────────────

/**
 * Strips sensitive fields before logging request/response data.
 */
function sanitize(data: Record<string, unknown>): Record<string, unknown> {
  const SENSITIVE_KEYS = new Set(['password', 'token', 'accessToken', 'refreshToken', 'secret', 'authorization']);
  return Object.fromEntries(
    Object.entries(data).map(([k, v]) => [
      k,
      SENSITIVE_KEYS.has(k.toLowerCase()) ? '[REDACTED]' : v,
    ])
  );
}

/** Log an incoming API request. */
export function logRequest(method: string, url: string, body?: Record<string, unknown>): void {
  logger.info('API Request', {
    method,
    url,
    body: body ? sanitize(body) : undefined,
  });
}

/** Log an outgoing API response. */
export function logResponse(method: string, url: string, statusCode: number, durationMs?: number): void {
  logger.info('API Response', {
    method,
    url,
    statusCode,
    durationMs,
  });
}

/** Log an API error with optional metadata. */
export function logError(message: string, error: unknown, meta?: Record<string, unknown>): void {
  logger.error(message, {
    error: error instanceof Error ? { message: error.message, stack: error.stack } : error,
    ...meta,
  });
}

export { logger };
export default logger;
