import mongoose from "mongoose";
import os from "node:os";
import { MongoMemoryServer } from "mongodb-memory-server";
import { seedDatabase } from "../mongoose/weather/seed";

type DatabaseCache = {
  server: MongoMemoryServer | null;
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalDatabase = globalThis as typeof globalThis & {
  weatherDatabase?: DatabaseCache;
};

const cache: DatabaseCache = (globalDatabase.weatherDatabase ??= {
  server: null,
  connection: null,
  promise: null,
});

// Establish and reuse a database connection
export default async function dbConnect(): Promise<typeof mongoose> {
  if (cache.connection && mongoose.connection.readyState === 1) {
    return cache.connection;
  }

  if (!cache.promise) {
    cache.promise = (async () => {
      if (!cache.server) {
        cache.server = await MongoMemoryServer.create({
          binary: {
            version: "8.0.16",
          },
        });
      }

      const uri = cache.server.getUri();

      const connection = await mongoose.connect(uri, {
        dbName: "Weather",
        runtimeAdapters: {
          os: os,
        },
      });

      console.log("MongoDB connected successfully");

      await seedDatabase();

      return connection;
    })();
  }

  try {
    cache.connection = await cache.promise;
    return cache.connection;
  } catch (error) {
    console.error("MongoDB initialization failed:", error);
    throw error;
  } finally {
    cache.promise = null;
  }
}

// Disconnect and stop the temporary database
export async function dbDisconnect(): Promise<void> {
  if (cache.promise) {
    await cache.promise.catch(() => undefined);
  }

  try {
    await mongoose.disconnect();
  } finally {
    try {
      if (cache.server) {
        await cache.server.stop();
      }
    } finally {
      cache.server = null;
      cache.connection = null;
      cache.promise = null;
    }
  }
}