/**
 * @jest-environment node
 */

import mongoose from "mongoose";
import os from "node:os";
import { MongoMemoryServer } from "mongodb-memory-server";

test("connects directly to MongoDB inside Jest", async () => {
  jest.useRealTimers();

  let server: MongoMemoryServer | undefined;

  try {
    server = await MongoMemoryServer.create({
      binary: {
        version: "8.0.16",
      },
    });

    const uri = server.getUri();

    console.log("MongoDB URI:", uri);

    await mongoose.connect(uri, {
      dbName: "Weather",
      serverSelectionTimeoutMS: 5000,
      runtimeAdapters: {
        os: os,
      },
    });

    console.log("Mongoose connected successfully");

    expect(mongoose.connection.readyState).toBe(1);
  } catch (error) {
    console.error("FULL DIAGNOSTIC ERROR:", error);
    throw error;
  } finally {
    await mongoose.disconnect();

    if (server) {
      await server.stop();
    }
  }
});