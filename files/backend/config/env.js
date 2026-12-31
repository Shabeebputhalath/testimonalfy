import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const backendEnvPath = path.resolve(__dirname, '../.env');
const rootEnvPath = path.resolve(__dirname, '../../../.env');

if (fs.existsSync(backendEnvPath)) {
  dotenv.config({ path: backendEnvPath });
}
if (fs.existsSync(rootEnvPath)) {
  dotenv.config({ path: rootEnvPath });
}

const vercelUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const defaultWidgetBaseUrl = vercelUrl
  ? `https://${vercelUrl}`
  : 'http://localhost:4000';

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 4000,
  mongoUri: process.env.MONGODB_URI || '',
  jwtSecret: (process.env.JWT_SECRET || '').trim(),
  jwtExpiresIn: (process.env.JWT_EXPIRES_IN || '7d').trim(),
  ownerPasskey: (process.env.OWNER_PASSKEY || '').trim(),
  ownerJwtSecret: (process.env.OWNER_JWT_SECRET || '').trim(),
  ownerJwtExpiresIn: (process.env.OWNER_JWT_EXPIRES_IN || '2h').trim(),
  ownerMaxFailedAttempts: Number(process.env.OWNER_MAX_FAILED_ATTEMPTS) || 5,
  ownerLockoutMs: Number(process.env.OWNER_LOCKOUT_MS) || 15 * 60 * 1000,
  ownerRateLimitMax: Number(process.env.OWNER_RATE_LIMIT_MAX) || 10,
  ownerRateLimitWindowMs: Number(process.env.OWNER_RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5174',
  widgetBaseUrl: (process.env.WIDGET_BASE_URL || defaultWidgetBaseUrl).replace(
    /\/$/,
    ''
  ),
  publicRateLimitMax: Number(process.env.PUBLIC_RATE_LIMIT_MAX) || 120,
  publicRateLimitWindowMs: Number(process.env.PUBLIC_RATE_LIMIT_WINDOW_MS) || 60_000,
};

export default env;
