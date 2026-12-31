import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import env from '../config/env.js';
import OwnerSession from '../models/OwnerSession.js';
import PlatformOwner from '../models/PlatformOwner.js';
import User from '../models/User.js';
import { toSafeUser } from '../services/authService.js';
import { getOwnerJwtSecret } from '../services/ownerAuthService.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function verifyJwtToken(token, secrets) {
  let lastError = null;
  for (const secret of secrets) {
    try {
      const decoded = jwt.verify(token, secret, { algorithms: ['HS256'] });
      return { decoded, secret };
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error('Invalid authentication token');
}

/**
 * Verifies Bearer JWT tokens, validates owner session revocation when scoped to owner_admin,
 * loads the active user record from MongoDB, and attaches safe user fields to req.user.
 */
export const requireAuth = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || typeof authHeader !== 'string') {
    return next(ApiError.unauthorized('Authentication required'));
  }

  const [scheme, token] = authHeader.trim().split(/\s+/);
  if (scheme !== 'Bearer' || !token) {
    return next(ApiError.unauthorized('Invalid Authorization header format'));
  }

  const customerSecret = (process.env.JWT_SECRET || env.jwtSecret || '').trim();
  let ownerSecret = '';
  try {
    ownerSecret = getOwnerJwtSecret();
  } catch {
    ownerSecret = customerSecret;
  }

  const secretsToTry = [...new Set([customerSecret, ownerSecret].filter(Boolean))];
  if (secretsToTry.length === 0) {
    return next(
      new Error('JWT_SECRET is not configured in environment variables')
    );
  }

  let decoded;
  let verifiedWithSecret;
  try {
    ({ decoded, secret: verifiedWithSecret } = verifyJwtToken(
      token,
      secretsToTry
    ));
  } catch (error) {
    if (error?.name === 'TokenExpiredError') {
      return next(ApiError.unauthorized('Authentication token has expired'));
    }
    return next(ApiError.unauthorized('Invalid authentication token'));
  }

  const userId = typeof decoded?.sub === 'string' ? decoded.sub : '';
  if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
    return next(ApiError.unauthorized('Invalid authentication token'));
  }

  const user = await User.findById(userId);
  if (!user || !user.isActive) {
    return next(
      ApiError.unauthorized(
        'Authentication failed. Account unavailable or inactive.'
      )
    );
  }

  if (decoded?.scope === 'owner_admin') {
    if (verifiedWithSecret !== ownerSecret) {
      return next(ApiError.unauthorized('Invalid owner session token'));
    }

    const sessionId = typeof decoded?.jti === 'string' ? decoded.jti : '';
    if (!sessionId || user.role !== 'admin' || !user.isPlatformOwner) {
      return next(ApiError.unauthorized('Invalid owner session token'));
    }

    const [ownerExists, activeSession] = await Promise.all([
      PlatformOwner.exists({
        singletonKey: 'SOLE_OWNER',
        ownerUserId: user._id,
        isInitialized: true,
      }),
      OwnerSession.findOne({
        sessionId,
        ownerUserId: user._id,
        revokedAt: null,
        expiresAt: { $gt: new Date() },
      }).lean(),
    ]);

    if (!ownerExists || !activeSession) {
      return next(
        ApiError.unauthorized('Owner session has expired or been logged out')
      );
    }

    req.isOwnerSession = true;
    req.ownerSessionId = sessionId;
    req.user = { ...toSafeUser(user), isOwner: true };
    return next();
  }

  // Standard customer tokens can never authenticate as an owner or admin account
  if (user.isPlatformOwner || user.role !== 'user') {
    return next(
      ApiError.unauthorized(
        'Authentication failed. Account unavailable or inactive.'
      )
    );
  }

  req.isOwnerSession = false;
  req.user = toSafeUser(user);
  return next();
});

/**
 * Role-based authorization middleware.
 * Must run after requireAuth so req.user reflects the latest database role.
 */
export function requireRole(...allowedRoles) {
  const normalizedRoles = allowedRoles.flat().filter(Boolean);

  return (req, _res, next) => {
    if (!req.user || !req.user.role) {
      return next(ApiError.unauthorized('Authentication required'));
    }

    if (!normalizedRoles.includes(req.user.role)) {
      return next(
        ApiError.forbidden('You do not have permission to access this resource')
      );
    }

    return next();
  };
}

/**
 * Restricts routes to standard registered customer accounts (role: "user").
 */
export const requireCustomer = requireRole('user');

/**
 * Restricts routes strictly to the verified sole platform owner session.
 */
export function requireAdmin(req, _res, next) {
  if (!req.user || !req.user.role) {
    return next(ApiError.unauthorized('Authentication required'));
  }

  if (
    req.user.role !== 'admin' ||
    !req.isOwnerSession ||
    !req.user.isOwner ||
    !req.ownerSessionId
  ) {
    return next(
      ApiError.forbidden('Private platform owner authorization required')
    );
  }

  return next();
}
