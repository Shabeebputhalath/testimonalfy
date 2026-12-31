import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import OwnerSession from '../models/OwnerSession.js';
import PlatformOwner from '../models/PlatformOwner.js';
import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { toSafeUser } from './authService.js';

const MAX_PASSKEY_LENGTH = 128;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BACKEND_ENV_PATH = path.resolve(__dirname, '../.env');

// Pre-initialization failed attempt tracker so brute force before first login still locks out
let preInitFailedAttempts = 0;
let preInitLockoutUntil = null;

function getExpectedEnvPasskey() {
  if (process.env.OWNER_AUTH_USE_PROCESS_ENV === '1') {
    const raw =
      process.env.OWNER_PASSKEY !== undefined
        ? process.env.OWNER_PASSKEY
        : env.ownerPasskey;
    return String(raw || '').trim();
  }

  try {
    if (fs.existsSync(BACKEND_ENV_PATH)) {
      const parsed = dotenv.parse(fs.readFileSync(BACKEND_ENV_PATH, 'utf8'));
      if (parsed && parsed.OWNER_PASSKEY !== undefined) {
        return String(parsed.OWNER_PASSKEY).trim();
      }
    }
  } catch {
    // Fall back cleanly to process.env if .env cannot be read
  }

  const raw =
    process.env.OWNER_PASSKEY !== undefined
      ? process.env.OWNER_PASSKEY
      : env.ownerPasskey;
  return String(raw || '').trim();
}

export function getOwnerJwtSecret() {
  const explicitOwnerSecret = (
    process.env.OWNER_JWT_SECRET ||
    env.ownerJwtSecret ||
    ''
  ).trim();
  if (explicitOwnerSecret) {
    return explicitOwnerSecret;
  }

  const baseSecret = (process.env.JWT_SECRET || env.jwtSecret || '').trim();
  if (!baseSecret) {
    throw new Error('JWT_SECRET must be configured in environment variables');
  }

  // Derive a distinct signing secret for owner sessions when OWNER_JWT_SECRET is omitted
  return crypto
    .createHmac('sha256', baseSecret)
    .update('testimonalfy:owner-admin-jwt')
    .digest('hex');
}

function getOwnerJwtSettings() {
  const secret = getOwnerJwtSecret();
  const expiresIn = (
    process.env.OWNER_JWT_EXPIRES_IN ||
    env.ownerJwtExpiresIn ||
    '2h'
  ).trim();

  return { secret, expiresIn };
}

function getLockoutSettings() {
  const maxFailedAttempts =
    Number(process.env.OWNER_MAX_FAILED_ATTEMPTS) ||
    env.ownerMaxFailedAttempts ||
    5;
  const lockoutMs =
    Number(process.env.OWNER_LOCKOUT_MS) || env.ownerLockoutMs || 15 * 60 * 1000;
  return { maxFailedAttempts, lockoutMs };
}

export function parseDurationMs(expiresInStr) {
  const str = String(expiresInStr || '2h').trim();
  if (/^\d+$/.test(str)) {
    return Number(str) * 1000;
  }
  const match = str.match(/^(\d+)\s*(ms|s|m|h|d)$/i);
  if (!match) {
    return 2 * 60 * 60 * 1000;
  }
  const value = Number(match[1]);
  const unit = match[2].toLowerCase();
  const multipliers = {
    ms: 1,
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };
  return value * (multipliers[unit] || 60 * 60 * 1000);
}

function verifyPasskeyAgainstEnv(submittedPasskey, expectedPasskey) {
  const submittedDigest = crypto
    .createHash('sha256')
    .update(String(submittedPasskey))
    .digest();
  const expectedDigest = crypto
    .createHash('sha256')
    .update(String(expectedPasskey))
    .digest();
  return crypto.timingSafeEqual(submittedDigest, expectedDigest);
}

async function ensureSoleOwnerIdentity({
  ownerName = 'Platform Owner',
  ownerEmail = 'owner@testimonalfy.internal',
} = {}) {
  const existingRecord = await PlatformOwner.findOne({
    singletonKey: 'SOLE_OWNER',
  });
  if (existingRecord) {
    const existingOwnerUser = await User.findById(existingRecord.ownerUserId);
    if (!existingOwnerUser) {
      throw ApiError.unauthorized('Owner account is unavailable');
    }
    return {
      ownerRecord: existingRecord,
      ownerUser: existingOwnerUser,
      alreadyExisted: true,
    };
  }

  // Never promote existing customer or non-owner admin accounts
  const normalizedEmail = String(ownerEmail).trim().toLowerCase();
  const existingEmailUser = await User.findOne({ email: normalizedEmail }).lean();
  if (existingEmailUser) {
    throw ApiError.conflict(
      `Internal owner email ${normalizedEmail} is already in use; cannot promote an existing account.`
    );
  }

  const unguessablePassword = crypto.randomBytes(48).toString('hex');
  const hashedPlaceholderPassword = await bcrypt.hash(unguessablePassword, 10);

  const ownerUser = await User.create({
    name: String(ownerName).trim() || 'Platform Owner',
    email: normalizedEmail,
    password: hashedPlaceholderPassword,
    role: 'admin',
    plan: 'studio',
    isActive: true,
    isPlatformOwner: true,
  });

  try {
    const ownerRecord = await PlatformOwner.create({
      singletonKey: 'SOLE_OWNER',
      ownerUserId: ownerUser._id,
      isInitialized: true,
      initializedAt: new Date(),
    });
    return {
      ownerRecord,
      ownerUser,
      alreadyExisted: false,
    };
  } catch (error) {
    await User.deleteOne({ _id: ownerUser._id });
    if (error?.code === 11000) {
      const concurrent = await PlatformOwner.findOne({
        singletonKey: 'SOLE_OWNER',
      });
      if (concurrent) {
        const concurrentUser = await User.findById(concurrent.ownerUserId);
        if (concurrentUser) {
          return {
            ownerRecord: concurrent,
            ownerUser: concurrentUser,
            alreadyExisted: true,
          };
        }
      }
    }
    throw error;
  }
}

export function resetPreInitLockoutStateForTest() {
  preInitFailedAttempts = 0;
  preInitLockoutUntil = null;
}

/**
 * Private sole-owner Super Admin authentication service.
 * Always verifies the passkey configured in backend .env (OWNER_PASSKEY) using constant-time SHA-256 comparison.
 */
export const ownerAuthService = {
  async bootstrapOwner(options = {}) {
    const expectedPasskey = getExpectedEnvPasskey();
    if (!expectedPasskey) {
      throw ApiError.badRequest(
        'OWNER_PASSKEY must be set in backend .env before bootstrapping'
      );
    }

    const existingOwnerRecord = await PlatformOwner.findOne({
      singletonKey: 'SOLE_OWNER',
    }).lean();

    if (existingOwnerRecord) {
      throw ApiError.conflict(
        'Platform owner has already been bootstrapped. Re-bootstrap is blocked.'
      );
    }

    const existingAdminCount = await User.countDocuments({
      role: 'admin',
      isPlatformOwner: { $ne: true },
    });

    const { ownerRecord, ownerUser } = await ensureSoleOwnerIdentity(options);

    return {
      ownerId: ownerUser._id.toString(),
      platformOwnerId: ownerRecord._id.toString(),
      email: ownerUser.email,
      existingNonOwnerAdminsDetected: existingAdminCount,
    };
  },

  async loginWithPasskey(payload, metadata = {}) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw ApiError.badRequest('Owner passkey is required');
    }

    const rawPasskey = payload.passkey;
    if (typeof rawPasskey !== 'string' || rawPasskey.trim().length === 0) {
      throw ApiError.badRequest('Owner passkey is required');
    }

    const expectedEnvPasskey = getExpectedEnvPasskey();
    if (!expectedEnvPasskey) {
      throw new ApiError(
        503,
        'OWNER_PASSKEY is not configured in backend .env'
      );
    }

    let ownerRecord = await PlatformOwner.findOne({
      singletonKey: 'SOLE_OWNER',
    });

    const now = new Date();
    const activeLockoutUntil = ownerRecord?.lockoutUntil || preInitLockoutUntil;
    if (activeLockoutUntil && activeLockoutUntil > now) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((activeLockoutUntil.getTime() - now.getTime()) / 1000)
      );
      const lockoutErr = new ApiError(
        429,
        `Too many failed passkey attempts. Try again in ${retryAfterSeconds}s.`
      );
      lockoutErr.retryAfter = retryAfterSeconds;
      throw lockoutErr;
    }

    const passkeyValid =
      rawPasskey.length <= MAX_PASSKEY_LENGTH &&
      verifyPasskeyAgainstEnv(rawPasskey, expectedEnvPasskey);

    if (!passkeyValid) {
      const { maxFailedAttempts, lockoutMs } = getLockoutSettings();

      if (ownerRecord) {
        const nextFailures = (ownerRecord.failedAttempts || 0) + 1;
        ownerRecord.failedAttempts = nextFailures;

        if (nextFailures >= maxFailedAttempts) {
          ownerRecord.lockoutUntil = new Date(Date.now() + lockoutMs);
          await ownerRecord.save();
          const retryAfterSeconds = Math.max(1, Math.ceil(lockoutMs / 1000));
          const lockoutErr = new ApiError(
            429,
            `Too many failed passkey attempts. Try again in ${retryAfterSeconds}s.`
          );
          lockoutErr.retryAfter = retryAfterSeconds;
          throw lockoutErr;
        }

        await ownerRecord.save();
      } else {
        preInitFailedAttempts += 1;
        if (preInitFailedAttempts >= maxFailedAttempts) {
          preInitLockoutUntil = new Date(Date.now() + lockoutMs);
          const retryAfterSeconds = Math.max(1, Math.ceil(lockoutMs / 1000));
          const lockoutErr = new ApiError(
            429,
            `Too many failed passkey attempts. Try again in ${retryAfterSeconds}s.`
          );
          lockoutErr.retryAfter = retryAfterSeconds;
          throw lockoutErr;
        }
      }

      throw ApiError.unauthorized('Invalid owner passkey');
    }

    // Valid passkey: auto-initialize sole owner identity if not yet in DB, reset lockout, and create 2h session
    preInitFailedAttempts = 0;
    preInitLockoutUntil = null;

    const ensured = await ensureSoleOwnerIdentity();
    ownerRecord = ensured.ownerRecord;
    const ownerUser = ensured.ownerUser;

    if (
      !ownerUser ||
      !ownerUser.isActive ||
      ownerUser.role !== 'admin' ||
      !ownerUser.isPlatformOwner
    ) {
      throw ApiError.unauthorized('Owner account is unavailable');
    }

    ownerRecord.failedAttempts = 0;
    ownerRecord.lockoutUntil = null;
    ownerRecord.lastLoginAt = new Date();
    await ownerRecord.save();

    const { secret, expiresIn } = getOwnerJwtSettings();
    const sessionId = crypto.randomBytes(24).toString('hex');
    const expiresAt = new Date(Date.now() + parseDurationMs(expiresIn));

    await OwnerSession.create({
      sessionId,
      ownerUserId: ownerUser._id,
      expiresAt,
      revokedAt: null,
      ipAddress: String(metadata.ipAddress || '').slice(0, 100),
      userAgent: String(metadata.userAgent || '').slice(0, 300),
    });

    const token = jwt.sign(
      {
        sub: ownerUser._id.toString(),
        role: 'admin',
        scope: 'owner_admin',
        jti: sessionId,
      },
      secret,
      {
        algorithm: 'HS256',
        expiresIn,
      }
    );

    return {
      token,
      expiresIn,
      expiresAt: expiresAt.toISOString(),
      user: {
        ...toSafeUser(ownerUser),
        isOwner: true,
      },
    };
  },

  async logoutOwnerSession(sessionId) {
    if (!sessionId || typeof sessionId !== 'string') {
      return { revoked: false };
    }

    const result = await OwnerSession.updateOne(
      { sessionId, revokedAt: null },
      { $set: { revokedAt: new Date() } }
    );

    return { revoked: result.modifiedCount > 0 };
  },
};
