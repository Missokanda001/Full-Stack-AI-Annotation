import mongoose from "mongoose";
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

const cache = (globalDatabase.weatherDatabase ??= {
  server: null,
  connection: null,
  promise: null,
});

export default async function dbConnect() {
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