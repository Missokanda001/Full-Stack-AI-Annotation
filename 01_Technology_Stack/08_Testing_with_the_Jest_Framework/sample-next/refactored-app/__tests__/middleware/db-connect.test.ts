
/**
 * @jest-environment node
 */

import mongoose from "mongoose";
import os from "node:os";
import { MongoMemoryServer } from "mongodb-memory-server";

import dbConnect, {
  dbDisconnect,
} from "../../middleware/db-connect";

import WeatherModel from "../../mongoose/weather/model";

describe("Database connection middleware", () => {

  afterEach(async () => {
    await dbDisconnect();
    jest.restoreAllMocks();
  });

  // Test 1: MongoDB server creation
  test("creates a MongoDB memory server", async () => {
    const spy = jest.spyOn(MongoMemoryServer, "create");

    await dbConnect();

    expect(spy).toHaveBeenCalledTimes(1);
  });

  // Test 2: Mongoose connection configuration
  test("connects to MongoDB using Mongoose", async () => {
    const spy = jest.spyOn(mongoose, "connect");

    await dbConnect();

    expect(spy).toHaveBeenCalledWith(
      expect.stringMatching(/^mongodb:\/\//),
      expect.objectContaining({
        dbName: "Weather",
        runtimeAdapters: expect.objectContaining({
          os: os,
        }),
      })
    );
  });

  // Test 3: Active database connection
  test("establishes an active database connection", async () => {
    const connection = await dbConnect();

    expect(connection).toBe(mongoose);
    expect(mongoose.connection.readyState).toBe(1);
    expect(mongoose.connection.name).toBe("Weather");
  });

  // Test 4: Database seeding
  test("seeds the database with initial weather records", async () => {
    await dbConnect();

    const weather = await WeatherModel.findOne({
      zip: "96815",
    }).lean();

    expect(weather).not.toBeNull();
    expect(weather?.zip).toBe("96815");
    expect(weather?.weather).toBe("sunny");
  });

  // Test 5: Connection reuse
  test("reuses an existing database connection", async () => {
    const serverSpy = jest.spyOn(
      MongoMemoryServer,
      "create"
    );

    const connectionSpy = jest.spyOn(
      mongoose,
      "connect"
    );

    const firstConnection = await dbConnect();
    const secondConnection = await dbConnect();

    expect(firstConnection).toBe(secondConnection);
    expect(serverSpy).toHaveBeenCalledTimes(1);
    expect(connectionSpy).toHaveBeenCalledTimes(1);
  });

  // Test 6: Concurrent connection requests
  test("handles concurrent connection requests", async () => {
    const spy = jest.spyOn(
      MongoMemoryServer,
      "create"
    );

    const connections = await Promise.all([
      dbConnect(),
      dbConnect(),
      dbConnect(),
    ]);

    expect(connections[0]).toBe(connections[1]);
    expect(connections[1]).toBe(connections[2]);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  // Test 7: Error handling
  test("handles database initialization errors", async () => {
    const error = new Error("Database startup failed");

    jest
      .spyOn(MongoMemoryServer, "create")
      .mockRejectedValueOnce(error);

    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    await expect(dbConnect()).rejects.toThrow(
      "Database startup failed"
    );

    expect(consoleSpy).toHaveBeenCalled();
  });

  // Test 8: Database disconnection
  test("disconnects from the database successfully", async () => {
    await dbConnect();

    const spy = jest.spyOn(mongoose, "disconnect");

    await dbDisconnect();

    expect(spy).toHaveBeenCalled();
    expect(mongoose.connection.readyState).toBe(0);
  });

  // Test 9: Reconnect using the existing database server
  test("reuses the existing database server when reconnecting", async () => {
    const createSpy = jest.spyOn(
      MongoMemoryServer,
      "create"
    );

    await dbConnect();

    expect(mongoose.connection.readyState).toBe(1);

    // Disconnect Mongoose without stopping MongoDB
    await mongoose.disconnect();

    expect(mongoose.connection.readyState).toBe(0);

    // Reconnect using the existing server
    await dbConnect();

    expect(mongoose.connection.readyState).toBe(1);

    // A second MongoDB server should not be created
    expect(createSpy).toHaveBeenCalledTimes(1);
  });

  // Test 10: Disconnect during pending initialization
  test("waits for pending initialization before disconnecting", async () => {
    // Start connecting without immediately awaiting it
    const connectionPromise = dbConnect();

    // Request shutdown while initialization is pending
    const disconnectionPromise = dbDisconnect();

    await Promise.all([
      connectionPromise,
      disconnectionPromise,
    ]);

    expect(mongoose.connection.readyState).toBe(0);
  });

  // Test 11: Cleanup after failed initialization
  test("continues cleanup when pending initialization fails", async () => {
    const error = new Error(
      "Database initialization failed"
    );

    jest
      .spyOn(MongoMemoryServer, "create")
      .mockRejectedValueOnce(error);

    jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const disconnectSpy = jest.spyOn(
      mongoose,
      "disconnect"
    );

    // Start a connection that will fail
    const connectionPromise = dbConnect();

    const connectionAssertion = expect(
      connectionPromise
    ).rejects.toThrow(
      "Database initialization failed"
    );

    // Cleanup should still succeed
    const disconnectionPromise = dbDisconnect();

    await Promise.all([
      connectionAssertion,
      disconnectionPromise,
    ]);

    expect(disconnectSpy).toHaveBeenCalled();
    expect(mongoose.connection.readyState).toBe(0);
  });

});
