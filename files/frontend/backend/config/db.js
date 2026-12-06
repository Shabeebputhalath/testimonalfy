import mongoose from 'mongoose';
import env from './env.js';

/**
 * Establishes the MongoDB connection when MONGODB_URI is configured.
 * Leaves database connectivity optional during early scaffolding so the
 * server can still boot for health checks and route verification.
 */
export async function connectDatabase() {
  if (!env.mongoUri) {
    console.warn('[db] MONGODB_URI is not set. Skipping MongoDB connection.');
    return null;
  }

  const connection = await mongoose.connect(env.mongoUri);
  console.log(`[db] Connected to MongoDB: ${connection.connection.host}`);
  return connection;
}
