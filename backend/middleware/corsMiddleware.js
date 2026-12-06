import cors from 'cors';
import env from '../config/env.js';

/**
 * Restricts authenticated dashboard API calls to the configured SaaS frontend origin.
 */
export const appCors = cors({
  origin: env.clientUrl,
  credentials: true,
});

/**
 * Allows public widget config requests and future embed.js scripts to be loaded
 * from any customer website domain.
 */
export const publicEmbedCors = cors({
  origin: '*',
  methods: ['GET', 'OPTIONS'],
});
