import cors from 'cors';
import env from '../config/env.js';

const allowedOrigins = env.clientUrl
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

/**
 * Restricts authenticated dashboard API calls to same-origin requests
 * and configured SaaS frontend origins.
 */
export const appCors = cors((req, callback) => {
  const requestOrigin = req.header('Origin');
  const rawHost = req.header('x-forwarded-host') || req.header('Host') || '';
  const host = rawHost.split(',')[0].trim();
  const isSameOrigin =
    Boolean(requestOrigin && host) &&
    (requestOrigin === `https://${host}` || requestOrigin === `http://${host}`);

  if (!requestOrigin || isSameOrigin || allowedOrigins.includes(requestOrigin)) {
    return callback(null, { origin: true, credentials: true });
  }

  return callback(null, { origin: false });
});

/**
 * Allows public widget config requests and future embed.js scripts to be loaded
 * from any customer website domain.
 */
export const publicEmbedCors = cors({
  origin: '*',
  credentials: false,
  methods: ['GET', 'OPTIONS'],
});
