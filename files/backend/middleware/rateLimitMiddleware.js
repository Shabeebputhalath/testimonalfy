import env from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

/**
 * Lightweight fixed-window IP rate limiter for unauthenticated public endpoints.
 * Configurable via max / windowMs options or environment variables.
 */
export function createRateLimiter({
  windowMs = env.publicRateLimitWindowMs,
  max = env.publicRateLimitMax,
  message = 'Too many requests. Please try again shortly.',
  envMaxKey = null,
  envWindowKey = null,
} = {}) {
  const hits = new Map();

  return (req, res, next) => {
    const resolvedMax =
      (envMaxKey && Number(process.env[envMaxKey])) || max;
    const resolvedWindowMs =
      (envWindowKey && Number(process.env[envWindowKey])) || windowMs;

    const now = Date.now();
    const clientIp =
      (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
      req.ip ||
      req.socket?.remoteAddress ||
      'unknown';

    let record = hits.get(clientIp);
    if (!record || now >= record.resetAt) {
      record = { count: 0, resetAt: now + resolvedWindowMs };
      hits.set(clientIp, record);
    }

    record.count += 1;

    const remaining = Math.max(0, resolvedMax - record.count);
    const resetSeconds = Math.ceil((record.resetAt - now) / 1000);

    res.setHeader('RateLimit-Limit', String(resolvedMax));
    res.setHeader('RateLimit-Remaining', String(remaining));
    res.setHeader('RateLimit-Reset', String(resetSeconds));

    if (hits.size > 10_000) {
      for (const [key, entry] of hits.entries()) {
        if (now >= entry.resetAt) {
          hits.delete(key);
        }
      }
    }

    if (record.count > resolvedMax) {
      res.setHeader('Retry-After', String(Math.max(1, resetSeconds)));
      return next(new ApiError(429, message));
    }

    return next();
  };
}

export const publicApiRateLimiter = createRateLimiter({
  envMaxKey: 'PUBLIC_RATE_LIMIT_MAX',
  envWindowKey: 'PUBLIC_RATE_LIMIT_WINDOW_MS',
});
