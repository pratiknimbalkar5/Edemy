import mongoose from 'mongoose';
import { initLocalDb } from '../storage/localDb.js';

let cached = globalThis.__mongooseCache;
if (!cached) {
  cached = globalThis.__mongooseCache = { conn: null, promise: null };
}

/**
 * Connects to MongoDB when MONGODB_URI is configured, or initializes persistent DATA_DIR storage.
 */
export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!String(uri || '').trim()) {
    return initLocalDb();
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
      })
      .then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}
