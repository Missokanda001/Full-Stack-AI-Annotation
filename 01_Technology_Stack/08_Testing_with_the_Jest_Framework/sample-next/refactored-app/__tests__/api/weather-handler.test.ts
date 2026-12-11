
/**
 * @jest-environment node
 */

import type {
  NextApiRequest,
  NextApiResponse,
} from "next";

import handler from "../../pages/api/v1/weather/[zip]";
import dbConnect from "../../middleware/db-connect";
import { findByZip } from "../../mongoose/weather/services";

// Mock the database connection
jest.mock("../../middleware/db-connect", () => ({
  __esModule: true,
  default: jest.fn(),
}));

// Mock the weather service
jest.mock("../../mongoose/weather/services", () => ({
  findByZip: jest.fn(),
}));

const mockDbConnect = jest.mocked(dbConnect);
const mockFindByZip = jest.mocked(findByZip);

const sampleWeather = {
  zip: "96815",
  weather: "sunny",
  tempC: "25C",
  tempF: "70F",
  friends: ["96814", "96826"],
};

// Create a simulated HTTP request
function createRequest(
  method = "GET",
  zip: string | string[] | undefined = "96815"
): NextApiRequest {
  return {
    method,
    query: { zip },
  } as unknown as NextApiRequest;
}

// Create a simulated HTTP response
function createResponse() {
  const response = {
    status: jest.fn(),
    json: jest.fn(),
    setHeader: jest.fn(),
  };

  response.status.mockReturnValue(response);

  return {
    response,
    res: response as unknown as NextApiResponse,
  };
}

describe("Weather REST API handler", () => {

  beforeEach(() => {
    jest.resetAllMocks();
  });

  test("returns 200 for a successful request", async () => {
    mockFindByZip.mockResolvedValue(sampleWeather);

    const req = createRequest();
    const { response, res } = createResponse();

    await handler(req, res);

    expect(mockDbConnect).toHaveBeenCalledTimes(1);
    expect(mockFindByZip).toHaveBeenCalledWith("96815");

    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.json).toHaveBeenCalledWith(
      sampleWeather
    );
  });

  test("returns 404 when the weather record does not exist", async () => {
    mockFindByZip.mockResolvedValue(null);

    const req = createRequest("GET", "00000");
    const { response, res } = createResponse();

    await handler(req, res);

    expect(response.status).toHaveBeenCalledWith(404);

    expect(response.json).toHaveBeenCalledWith({
      error: "Weather information not found",
    });
  });

  test("returns 400 for an invalid ZIP code", async () => {
    const req = createRequest("GET", "abcde");
    const { response, res } = createResponse();

    await handler(req, res);

    expect(response.status).toHaveBeenCalledWith(400);

    expect(response.json).toHaveBeenCalledWith({
      error: "A valid five-digit ZIP code is required",
    });

    expect(mockDbConnect).not.toHaveBeenCalled();
  });

  test("returns 400 for multiple ZIP values", async () => {
    const req = createRequest("GET", [
      "96815",
      "96814",
    ]);

    const { response, res } = createResponse();

    await handler(req, res);

    expect(response.status).toHaveBeenCalledWith(400);
    expect(mockDbConnect).not.toHaveBeenCalled();
  });

  test("returns 405 for an unsupported HTTP method", async () => {
    const req = createRequest("POST");
    const { response, res } = createResponse();

    await handler(req, res);

    expect(response.setHeader).toHaveBeenCalledWith(
      "Allow",
      ["GET"]
    );

    expect(response.status).toHaveBeenCalledWith(405);

    expect(response.json).toHaveBeenCalledWith({
      error: "Method not allowed",
    });

    expect(mockDbConnect).not.toHaveBeenCalled();
  });

  test("returns 500 when the database connection fails", async () => {
    const error = new Error("Database unavailable");

    mockDbConnect.mockRejectedValue(error);

    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const req = createRequest();
    const { response, res } = createResponse();

    await handler(req, res);

    expect(response.status).toHaveBeenCalledWith(500);

    expect(response.json).toHaveBeenCalledWith({
      error: "Internal server error",
    });

    expect(mockFindByZip).not.toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalled();
  });

  test("returns 500 when the weather service fails", async () => {
    mockFindByZip.mockRejectedValue(
      new Error("Weather query failed")
    );

    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const req = createRequest();
    const { response, res } = createResponse();

    await handler(req, res);

    expect(mockDbConnect).toHaveBeenCalledTimes(1);

    expect(response.status).toHaveBeenCalledWith(500);

    expect(response.json).toHaveBeenCalledWith({
      error: "Internal server error",
    });

    expect(consoleSpy).toHaveBeenCalled();
  });
});
