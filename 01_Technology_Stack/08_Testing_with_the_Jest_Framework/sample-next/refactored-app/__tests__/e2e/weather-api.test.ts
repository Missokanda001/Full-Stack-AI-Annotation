
/**
 * @jest-environment node
 */

const BASE_URL =
  process.env.TEST_BASE_URL || "http://localhost:3000";

const API_URL = `${BASE_URL}/api/v1/weather`;

describe("Weather REST API end-to-end tests", () => {
  // TEST 1: Retrieve an existing weather record
  test("returns weather information for ZIP 96815", async () => {
    const response = await fetch(`${API_URL}/96815`);

    expect(response.status).toBe(200);

    const data = await response.json();

    expect(data).toMatchObject({
      zip: "96815",
      weather: "sunny",
      tempC: "25C",
      tempF: "70F",
      friends: ["96814", "96826"],
    });
  });

  // TEST 2: Retrieve another existing record
  test("returns weather information for ZIP 96814", async () => {
    const response = await fetch(`${API_URL}/96814`);

    expect(response.status).toBe(200);

    const data = await response.json();

    expect(data).toMatchObject({
      zip: "96814",
      weather: "cloudy",
      tempC: "23C",
      tempF: "73.4F",
    });
  });

  // TEST 3: Retrieve the third existing record
  test("returns weather information for ZIP 96826", async () => {
    const response = await fetch(`${API_URL}/96826`);

    expect(response.status).toBe(200);

    const data = await response.json();

    expect(data).toMatchObject({
      zip: "96826",
      weather: "rainy",
      tempC: "21C",
      tempF: "69.8F",
    });
  });

  // TEST 4: Request a nonexistent record
  test("returns 404 for an unknown ZIP code", async () => {
    const response = await fetch(`${API_URL}/00000`);

    expect(response.status).toBe(404);

    const data = await response.json();

    expect(data).toEqual({
      error: "Weather information not found",
    });
  });

  // TEST 5: Request an invalid alphabetic ZIP
  test("returns 400 for an alphabetic ZIP code", async () => {
    const response = await fetch(`${API_URL}/abcde`);

    expect(response.status).toBe(400);

    const data = await response.json();

    expect(data).toEqual({
      error: "A valid five-digit ZIP code is required",
    });
  });

  // TEST 6: Request a ZIP with too few digits
  test("returns 400 for a short ZIP code", async () => {
    const response = await fetch(`${API_URL}/123`);

    expect(response.status).toBe(400);
  });

  // TEST 7: Request a ZIP with too many digits
  test("returns 400 for a long ZIP code", async () => {
    const response = await fetch(`${API_URL}/123456`);

    expect(response.status).toBe(400);
  });

  // TEST 8: Attempt an unsupported POST request
  test("rejects POST requests with status 405", async () => {
    const response = await fetch(`${API_URL}/96815`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        weather: "rainy",
      }),
    });

    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("GET");

    const data = await response.json();

    expect(data).toEqual({
      error: "Method not allowed",
    });
  });

  // TEST 9: Attempt an unsupported DELETE request
  test("rejects DELETE requests with status 405", async () => {
    const response = await fetch(`${API_URL}/96815`, {
      method: "DELETE",
    });

    expect(response.status).toBe(405);
  });

  // TEST 10: Verify the response content type
  test("returns weather information in JSON format", async () => {
    const response = await fetch(`${API_URL}/96815`);

    expect(response.status).toBe(200);

    expect(
      response.headers.get("content-type")
    ).toContain("application/json");

    const data = await response.json();

    expect(data).toHaveProperty("zip");
    expect(data).toHaveProperty("weather");
    expect(data).toHaveProperty("tempC");
    expect(data).toHaveProperty("tempF");
    expect(data).toHaveProperty("friends");
  });
});
export {};