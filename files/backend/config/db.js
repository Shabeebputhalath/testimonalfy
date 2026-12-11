import mongoose from 'mongoose';
import env from './env.js';

let connectionPromise = null;

/**
 * Establishes the MongoDB connection when MONGODB_URI is configured.
 * Leaves database connectivity optional during early scaffolding so the
 * server can still boot for health checks and route verification.
 * Caches the active connection promise for serverless reuse on Vercel.
 */
export async function connectDatabase() {
  if (!env.mongoUri) {
    console.warn('[db] MONGODB_URI is not set. Skipping MongoDB connection.');
    return null;
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(env.mongoUri)
      .then((connection) => {
        console.log(`[db] Connected to MongoDB: ${connection.connection.host}`);
        return connection;
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
}
