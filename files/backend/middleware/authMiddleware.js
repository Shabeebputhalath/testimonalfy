import { ApiError } from '../utils/ApiError.js';

/**
 * Authentication middleware placeholder.
 * Will verify Bearer JWT tokens and attach req.user once auth is implemented.
 */
export function requireAuth(req, _res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(ApiError.unauthorized('Missing or invalid Authorization header'));
  }

  return next(
    ApiError.notImplemented('JWT verification will be implemented in the auth step')
  );
}
