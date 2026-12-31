import mongoose from 'mongoose';
import './env.js';

let connectionPromise = null;
let listenersBound = false;
let warnedUnconfigured = false;

function resolveDbName(uri) {
  if (process.env.MONGODB_DB_NAME?.trim()) {
    return process.env.MONGODB_DB_NAME.trim();
  }
  try {
    const parsed = new URL(uri);
    const pathDb = parsed.pathname.replace(/^\/+/, '').trim();
    return pathDb || 'testimonalfy';
  } catch {
    return undefined;
  }
}

/**
 * Connects to MongoDB via Mongoose using process.env.MONGODB_URI.
 * Rejects on connection failures so the server never silently starts with
 * a broken database URI. Returns null if MONGODB_URI is not configured yet.
 */
export async function connectDatabase() {
  const uri = (process.env.MONGODB_URI || '').trim();

  if (!uri) {
    if (!warnedUnconfigured) {
      warnedUnconfigured = true;
      console.warn(
        '[db] MONGODB_URI is not configured in .env. Database connection skipped (status: disconnected).'
      );
    }
    return null;
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!listenersBound) {
    listenersBound = true;
    mongoose.connection.on('error', (error) => {
      console.error('[db] MongoDB runtime error:', error.message);
    });
    mongoose.connection.on('disconnected', () => {
      console.warn('[db] MongoDB disconnected.');
    });
  }

  if (!connectionPromise) {
    const dbName = resolveDbName(uri);
    connectionPromise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 5000,
        ...(dbName ? { dbName } : {}),
      })
      .then((connection) => {
        if (mongoose.connection.readyState !== 1) {
          throw new Error('MongoDB connection did not reach connected state.');
        }
        console.log(
          `[db] Connected to MongoDB: ${connection.connection.host}/${connection.connection.name}`
        );
        return connection;
      })
      .catch((error) => {
        connectionPromise = null;
        console.error('[db] MongoDB connection failed:', error.message);
        throw error;
      });
  }

  return connectionPromise;
}
