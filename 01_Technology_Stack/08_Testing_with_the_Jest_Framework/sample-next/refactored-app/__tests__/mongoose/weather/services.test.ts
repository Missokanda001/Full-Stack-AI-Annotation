
/**
 * @jest-environment node
 */

import WeatherModel from "../../../mongoose/weather/model";

import type {
  WeatherInterface,
} from "../../../mongoose/weather/interface";

import {
  storeDocument,
  findAll,
  findByZip,
  updateByZip,
  deleteByZip,
} from "../../../mongoose/weather/services";

// Replace the real database model with a mock model
jest.mock("../../../mongoose/weather/model", () => ({
  __esModule: true,
  default: {
    create: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    updateOne: jest.fn(),
    deleteOne: jest.fn(),
  },
}));

const mockModel = jest.mocked(WeatherModel);

// Sample weather record
const sampleWeather: WeatherInterface = {
  zip: "96815",
  weather: "sunny",
  tempC: "25C",
  tempF: "70F",
  friends: ["96814", "96826"],
};

describe("Weather database services", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  // ==========================================
  // CREATE
  // ==========================================

  describe("storeDocument", () => {
    test("successfully creates a weather record", async () => {
      (mockModel.create as jest.Mock)
        .mockResolvedValue(sampleWeather);

      const result = await storeDocument(sampleWeather);

      expect(mockModel.create)
        .toHaveBeenCalledWith(sampleWeather);

      expect(result).toBe(true);
    });

    test("handles a database creation error", async () => {
      (mockModel.create as jest.Mock)
        .mockRejectedValue(new Error("Creation failed"));

      await expect(
        storeDocument(sampleWeather)
      ).rejects.toThrow("Creation failed");
    });
  });

  // ==========================================
  // READ ALL
  // ==========================================

  describe("findAll", () => {
    test("returns all weather records", async () => {
      const records = [sampleWeather];

      const exec = jest.fn().mockResolvedValue(records);
      const lean = jest.fn().mockReturnValue({ exec });

      (mockModel.find as jest.Mock)
        .mockReturnValue({ lean });

      const result = await findAll();

      expect(mockModel.find).toHaveBeenCalledTimes(1);
      expect(lean).toHaveBeenCalledTimes(1);
      expect(exec).toHaveBeenCalledTimes(1);
      expect(result).toEqual(records);
    });

    test("returns an empty array when no records exist", async () => {
      (mockModel.find as jest.Mock).mockReturnValue({
        lean: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue([]),
        }),
      });

      const result = await findAll();

      expect(result).toEqual([]);
    });

    test("handles an error when retrieving records", async () => {
      (mockModel.find as jest.Mock).mockReturnValue({
        lean: jest.fn().mockReturnValue({
          exec: jest.fn().mockRejectedValue(
            new Error("Read failed")
          ),
        }),
      });

      await expect(findAll()).rejects.toThrow(
        "Read failed"
      );
    });
  });

  // ==========================================
  // READ BY ZIP
  // ==========================================

  describe("findByZip", () => {
    test("returns a matching weather record", async () => {
      (mockModel.findOne as jest.Mock).mockReturnValue({
        lean: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(sampleWeather),
        }),
      });

      const result = await findByZip("96815");

      expect(mockModel.findOne).toHaveBeenCalledWith({
        zip: "96815",
      });

      expect(result).toEqual(sampleWeather);
    });

    test("returns null when the ZIP code does not exist", async () => {
      (mockModel.findOne as jest.Mock).mockReturnValue({
        lean: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(null),
        }),
      });

      const result = await findByZip("00000");

      expect(mockModel.findOne).toHaveBeenCalledWith({
        zip: "00000",
      });

      expect(result).toBeNull();
    });

    test("handles an error when searching by ZIP", async () => {
      (mockModel.findOne as jest.Mock).mockReturnValue({
        lean: jest.fn().mockReturnValue({
          exec: jest.fn().mockRejectedValue(
            new Error("Search failed")
          ),
        }),
      });

      await expect(
        findByZip("96815")
      ).rejects.toThrow("Search failed");
    });
  });

  // ==========================================
  // UPDATE
  // ==========================================

  describe("updateByZip", () => {
    test("successfully updates a weather record", async () => {
      const updatedData = {
        weather: "rainy",
        tempC: "20C",
        tempF: "68F",
      };

      (mockModel.updateOne as jest.Mock)
        .mockResolvedValue({
          acknowledged: true,
          matchedCount: 1,
          modifiedCount: 1,
        });

      const result = await updateByZip(
        "96815",
        updatedData
      );

      expect(mockModel.updateOne).toHaveBeenCalledWith(
        { zip: "96815" },
        { $set: updatedData },
        { runValidators: true }
      );

      expect(result).toBe(true);
    });

    test("returns false when no matching record exists", async () => {
      (mockModel.updateOne as jest.Mock)
        .mockResolvedValue({
          acknowledged: true,
          matchedCount: 0,
          modifiedCount: 0,
        });

      const result = await updateByZip("00000", {
        weather: "cloudy",
      });

      expect(result).toBe(false);
    });

    test("handles a database update error", async () => {
      (mockModel.updateOne as jest.Mock)
        .mockRejectedValue(new Error("Update failed"));

      await expect(
        updateByZip("96815", {
          weather: "rainy",
        })
      ).rejects.toThrow("Update failed");
    });
  });

  // ==========================================
  // DELETE
  // ==========================================

  describe("deleteByZip", () => {
    test("successfully deletes a weather record", async () => {
      (mockModel.deleteOne as jest.Mock)
        .mockResolvedValue({
          acknowledged: true,
          deletedCount: 1,
        });

      const result = await deleteByZip("96815");

      expect(mockModel.deleteOne).toHaveBeenCalledWith({
        zip: "96815",
      });

      expect(result).toBe(true);
    });

    test("returns false when no matching record exists", async () => {
      (mockModel.deleteOne as jest.Mock)
        .mockResolvedValue({
          acknowledged: true,
          deletedCount: 0,
        });

      const result = await deleteByZip("00000");

      expect(result).toBe(false);
    });

    test("handles a database deletion error", async () => {
      (mockModel.deleteOne as jest.Mock)
        .mockRejectedValue(new Error("Deletion failed"));

      await expect(
        deleteByZip("96815")
      ).rejects.toThrow("Deletion failed");
    });
  });
});
