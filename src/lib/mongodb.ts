// import mongoose from 'mongoose';
// import { logger } from '@/utils/logger';

// const MONGODB_URI = process.env.MONGODB_URI;

// if (!MONGODB_URI) {
//   throw new Error('MONGODB_URI environment variable is not defined. Check your .env.local file.');
// }

// // ─── Connection Cache ────────────────────────────────────────────────────────────
// // Next.js hot-reload creates a new module context each time; caching prevents
// // opening multiple connections during development.

// interface MongooseCache {
//   conn: typeof mongoose | null;
//   promise: Promise<typeof mongoose> | null;
// }

// declare global {
//   // eslint-disable-next-line no-var
//   var __mongoose: MongooseCache | undefined;
// }

// const cached: MongooseCache = global.__mongoose ?? { conn: null, promise: null };
// global.__mongoose = cached;

// // ─── Connect ────────────────────────────────────────────────────────────────────

// export async function connectDB(): Promise<typeof mongoose> {
//   if (cached.conn) {
//     return cached.conn;
//   }

//   if (!cached.promise) {
//     const opts: mongoose.ConnectOptions = {
//       bufferCommands: false,
//     };

//     logger.info('Connecting to MongoDB…');

//     cached.promise = mongoose
//       .connect(MONGODB_URI!, opts)
//       .then((mg) => {
//         logger.info('MongoDB connected successfully');
//         return mg;
//       })
//       .catch((err) => {
//         logger.error('MongoDB connection error', { error: err.message });
//         cached.promise = null;
//         throw err;
//       });
//   }

//   cached.conn = await cached.promise;
//   return cached.conn;
// }

// export default connectDB;


export async function connectDB() {
  return "connected"
}

export default connectDB;
