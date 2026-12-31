import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import User, { EMAIL_REGEX } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';

const BCRYPT_SALT_ROUNDS = 10;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;

export function toSafeUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    plan: user.plan,
    ...(user.isPlatformOwner ? { isOwner: true } : {}),
  };
}

function getJwtSettings() {
  const secret = (process.env.JWT_SECRET || env.jwtSecret || '').trim();
  const expiresIn = (process.env.JWT_EXPIRES_IN || env.jwtExpiresIn || '7d').trim();

  if (!secret) {
    throw new Error('JWT_SECRET is not configured in environment variables');
  }

  return { secret, expiresIn };
}

/**
 * Authentication service layer.
 * Keeps password hashing, JWT issuance, and user lookup isolated from controllers.
 */
export const authService = {
  async register(payload) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw ApiError.badRequest('Invalid registration payload');
    }

    const rawName = payload.name;
    const rawEmail = payload.email;
    const rawPassword = payload.password;

    if (
      typeof rawName !== 'string' ||
      typeof rawEmail !== 'string' ||
      typeof rawPassword !== 'string'
    ) {
      throw ApiError.badRequest('Name, email, and password are required');
    }

    const name = rawName.trim();
    const email = rawEmail.trim().toLowerCase();

    if (!name || !email || !rawPassword) {
      throw ApiError.badRequest('Name, email, and password are required');
    }

    if (name.length < 2) {
      throw ApiError.badRequest('Name must be at least 2 characters long');
    }

    if (!EMAIL_REGEX.test(email)) {
      throw ApiError.badRequest('Please provide a valid email address');
    }

    if (rawPassword.length < MIN_PASSWORD_LENGTH) {
      throw ApiError.badRequest(
        `Password must be at least ${MIN_PASSWORD_LENGTH} characters long`
      );
    }

    if (rawPassword.length > MAX_PASSWORD_LENGTH) {
      throw ApiError.badRequest(
        `Password cannot exceed ${MAX_PASSWORD_LENGTH} characters`
      );
    }

    const existingUser = await User.exists({ email });
    if (existingUser) {
      throw ApiError.conflict('An account with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(rawPassword, BCRYPT_SALT_ROUNDS);

    try {
      // Strictly assign default role, plan, and active state to prevent public privilege escalation.
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: 'user',
        plan: 'free',
        isActive: true,
      });

      return toSafeUser(user);
    } catch (error) {
      const isEmailDuplicate =
        error?.code === 11000 &&
        (Boolean(error.keyPattern?.email) ||
          Boolean(error.keyValue?.email) ||
          String(error.message || '').includes('email_1'));

      if (isEmailDuplicate) {
        throw ApiError.conflict('An account with this email already exists');
      }
      throw error;
    }
  },

  async login(payload) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw ApiError.badRequest('Email and password are required');
    }

    const rawEmail = payload.email;
    const rawPassword = payload.password;

    if (typeof rawEmail !== 'string' || typeof rawPassword !== 'string') {
      throw ApiError.badRequest('Email and password are required');
    }

    const email = rawEmail.trim().toLowerCase();

    if (!email || !rawPassword) {
      throw ApiError.badRequest('Email and password are required');
    }

    if (!EMAIL_REGEX.test(email)) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user || user.isPlatformOwner || user.role !== 'user') {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const isPasswordMatch = await bcrypt.compare(rawPassword, user.password);
    if (!isPasswordMatch) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    if (!user.isActive) {
      throw ApiError.forbidden('Your account is inactive. Please contact support.');
    }

    const { secret, expiresIn } = getJwtSettings();
    const token = jwt.sign(
      {
        sub: user._id.toString(),
        role: user.role,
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
      user: toSafeUser(user),
    };
  },

  async getCurrentUser(userId) {
    if (!userId) {
      throw ApiError.unauthorized('Authentication required');
    }

    const user = await User.findById(userId);
    if (!user || !user.isActive) {
      throw ApiError.unauthorized('Authentication failed. Account unavailable or inactive.');
    }

    return toSafeUser(user);
  },
};
