
/**
 * @jest-environment node
 */

import resolvers from "../../graphql/resolvers";

import {
  findAll,
  findByZip,
  updateByZip,
} from "../../mongoose/weather/services";

jest.mock("../../mongoose/weather/services", () => ({
  findAll: jest.fn(),
  findByZip: jest.fn(),
  updateByZip: jest.fn(),
}));

const mockFindAll = jest.mocked(findAll);
const mockFindByZip = jest.mocked(findByZip);
const mockUpdateByZip = jest.mocked(updateByZip);

const sampleWeather = {
  zip: "96815",
  weather: "sunny",
  tempC: "25C",
  tempF: "70F",
  friends: ["96814", "96826"],
};

const updatedWeather = {
  zip: "96815",
  weather: "rainy",
  tempC: "20C",
  tempF: "68F",
  friends: ["96814", "96826"],
};

describe("GraphQL weather resolvers", () => {

  beforeEach(() => {
    jest.resetAllMocks();
  });

  // ==========================================
  // QUERY RESOLVER TESTS
  // ==========================================

  describe("Query.weather", () => {

    test("returns all records when ZIP is omitted", async () => {
      mockFindAll.mockResolvedValue([sampleWeather]);

      const result = await resolvers.Query.weather(
        undefined,
        {}
      );

      expect(result).toEqual([sampleWeather]);
      expect(mockFindAll).toHaveBeenCalledTimes(1);
      expect(mockFindByZip).not.toHaveBeenCalled();
    });

    test("returns all records when ZIP is null", async () => {
      mockFindAll.mockResolvedValue([sampleWeather]);

      const result = await resolvers.Query.weather(
        undefined,
        { zip: null }
      );

      expect(result).toEqual([sampleWeather]);
      expect(mockFindAll).toHaveBeenCalledTimes(1);
    });

    test("returns all records when ZIP is empty", async () => {
      mockFindAll.mockResolvedValue([sampleWeather]);

      const result = await resolvers.Query.weather(
        undefined,
        { zip: "" }
      );

      expect(result).toEqual([sampleWeather]);
      expect(mockFindAll).toHaveBeenCalledTimes(1);
    });

    test("returns a matching weather record", async () => {
      mockFindByZip.mockResolvedValue(sampleWeather);

      const result = await resolvers.Query.weather(
        undefined,
        { zip: "96815" }
      );

      expect(result).toEqual([sampleWeather]);

      expect(mockFindByZip).toHaveBeenCalledWith(
        "96815"
      );

      expect(mockFindAll).not.toHaveBeenCalled();
    });

    test("returns an empty array for an unknown ZIP", async () => {
      mockFindByZip.mockResolvedValue(null);

      const result = await resolvers.Query.weather(
        undefined,
        { zip: "00000" }
      );

      expect(result).toEqual([]);
    });

    test("propagates errors from findAll", async () => {
      mockFindAll.mockRejectedValue(
        new Error("Database query failed")
      );

      await expect(
        resolvers.Query.weather(undefined, {})
      ).rejects.toThrow("Database query failed");
    });

    test("propagates errors from findByZip", async () => {
      mockFindByZip.mockRejectedValue(
        new Error("Weather lookup failed")
      );

      await expect(
        resolvers.Query.weather(undefined, {
          zip: "96815",
        })
      ).rejects.toThrow("Weather lookup failed");
    });
  });

  // ==========================================
  // MUTATION RESOLVER TESTS
  // ==========================================

  describe("Mutation.weather", () => {

    test("updates and returns an existing record", async () => {
      mockUpdateByZip.mockResolvedValue(true);
      mockFindByZip.mockResolvedValue(updatedWeather);

      const result = await resolvers.Mutation.weather(
        undefined,
        { data: updatedWeather }
      );

      expect(mockUpdateByZip).toHaveBeenCalledWith(
        "96815",
        {
          weather: "rainy",
          tempC: "20C",
          tempF: "68F",
          friends: ["96814", "96826"],
        }
      );

      expect(mockFindByZip).toHaveBeenCalledWith(
        "96815"
      );

      expect(result).toEqual([updatedWeather]);
    });

    test("returns an empty array when update fails to find a record", async () => {
      mockUpdateByZip.mockResolvedValue(false);

      const result = await resolvers.Mutation.weather(
        undefined,
        { data: updatedWeather }
      );

      expect(result).toEqual([]);
      expect(mockFindByZip).not.toHaveBeenCalled();
    });

    test("returns an empty array if the updated record disappears", async () => {
      mockUpdateByZip.mockResolvedValue(true);
      mockFindByZip.mockResolvedValue(null);

      const result = await resolvers.Mutation.weather(
        undefined,
        { data: updatedWeather }
      );

      expect(result).toEqual([]);
    });

    test("propagates errors from updateByZip", async () => {
      mockUpdateByZip.mockRejectedValue(
        new Error("Weather update failed")
      );

      await expect(
        resolvers.Mutation.weather(undefined, {
          data: updatedWeather,
        })
      ).rejects.toThrow("Weather update failed");

      expect(mockFindByZip).not.toHaveBeenCalled();
    });

    test("propagates errors when retrieving an updated record", async () => {
      mockUpdateByZip.mockResolvedValue(true);

      mockFindByZip.mockRejectedValue(
        new Error("Updated record lookup failed")
      );

      await expect(
        resolvers.Mutation.weather(undefined, {
          data: updatedWeather,
        })
      ).rejects.toThrow(
        "Updated record lookup failed"
      );
    });
  });
});
