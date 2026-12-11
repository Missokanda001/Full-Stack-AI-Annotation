
/**
 * @jest-environment node
 */

const BASE_URL =
  process.env.TEST_BASE_URL || "http://localhost:3000";

const GRAPHQL_URL = `${BASE_URL}/api/graphql`;

const WEATHER_FIELDS = `
  zip
  weather
  tempC
  tempF
  friends
`;

const GET_ALL_WEATHER = `
  query {
    weather {
      ${WEATHER_FIELDS}
    }
  }
`;

const GET_WEATHER_BY_ZIP = `
  query GetWeather($zip: String) {
    weather(zip: $zip) {
      ${WEATHER_FIELDS}
    }
  }
`;

const UPDATE_WEATHER = `
  mutation UpdateWeather($data: WeatherInputType!) {
    weather(data: $data) {
      ${WEATHER_FIELDS}
    }
  }
`;

const originalWeather = {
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

// Reusable GraphQL request function
async function graphqlRequest(
  query: string,
  variables?: Record<string, unknown>
) {
  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  const body = await response.json();

  return {
    status: response.status,
    body,
  };
}

// Restore the original record after mutation testing
async function restoreWeather() {
  const { status, body } = await graphqlRequest(
    UPDATE_WEATHER,
    { data: originalWeather }
  );

  expect(status).toBe(200);
  expect(body.errors).toBeUndefined();

  expect(body.data.weather).toEqual([
    originalWeather,
  ]);
}

describe("Weather GraphQL API end-to-end tests", () => {

  // ==========================================
  // QUERY TESTS
  // ==========================================

  test("retrieves all weather records", async () => {
    const { status, body } = await graphqlRequest(
      GET_ALL_WEATHER
    );

    expect(status).toBe(200);
    expect(body.errors).toBeUndefined();

    expect(body.data.weather).toHaveLength(3);

    const zipCodes = body.data.weather.map(
      (record: { zip: string }) => record.zip
    );

    expect(zipCodes).toEqual(
      expect.arrayContaining([
        "96815",
        "96814",
        "96826",
      ])
    );
  });

  test("retrieves weather information by ZIP", async () => {
    const { status, body } = await graphqlRequest(
      GET_WEATHER_BY_ZIP,
      { zip: "96815" }
    );

    expect(status).toBe(200);
    expect(body.errors).toBeUndefined();

    expect(body.data.weather).toEqual([
      originalWeather,
    ]);
  });

  test("returns an empty array for an unknown ZIP", async () => {
    const { status, body } = await graphqlRequest(
      GET_WEATHER_BY_ZIP,
      { zip: "00000" }
    );

    expect(status).toBe(200);
    expect(body.errors).toBeUndefined();
    expect(body.data.weather).toEqual([]);
  });

  test("returns only the requested fields", async () => {
    const query = `
      query {
        weather(zip: "96815") {
          zip
          weather
        }
      }
    `;

    const { status, body } = await graphqlRequest(
      query
    );

    expect(status).toBe(200);
    expect(body.errors).toBeUndefined();

    expect(body.data.weather).toEqual([
      {
        zip: "96815",
        weather: "sunny",
      },
    ]);
  });

  // ==========================================
  // VALIDATION TESTS
  // ==========================================

  test("rejects an invalid GraphQL field", async () => {
    const query = `
      query {
        weather(zip: "96815") {
          zip
          invalidField
        }
      }
    `;

    const { status, body } = await graphqlRequest(
      query
    );

    expect(status).toBe(400);

    expect(body.errors).toBeDefined();
    expect(body.errors.length).toBeGreaterThan(0);

    expect(body.errors[0].message).toContain(
      "invalidField"
    );
  });

  test("rejects a mutation with missing required data", async () => {
    const { status, body } = await graphqlRequest(
      UPDATE_WEATHER,
      {
        data: {
          zip: "96815",
          weather: "rainy",
        },
      }
    );

    expect(status).toBe(400);
    expect(body.errors).toBeDefined();
    expect(body.errors.length).toBeGreaterThan(0);
  });

  // ==========================================
  // MUTATION TESTS
  // ==========================================

  test("updates an existing weather record", async () => {
    try {
      const { status, body } = await graphqlRequest(
        UPDATE_WEATHER,
        { data: updatedWeather }
      );

      expect(status).toBe(200);
      expect(body.errors).toBeUndefined();

      expect(body.data.weather).toEqual([
        updatedWeather,
      ]);

      // Verify that the update was persisted
      const result = await graphqlRequest(
        GET_WEATHER_BY_ZIP,
        { zip: "96815" }
      );

      expect(result.status).toBe(200);
      expect(result.body.errors).toBeUndefined();

      expect(result.body.data.weather).toEqual([
        updatedWeather,
      ]);

    } finally {
      await restoreWeather();
    }
  });

  test("shares updated data between GraphQL and REST", async () => {
    try {
      // Update through GraphQL
      const { status, body } = await graphqlRequest(
        UPDATE_WEATHER,
        { data: updatedWeather }
      );

      expect(status).toBe(200);
      expect(body.errors).toBeUndefined();

      expect(body.data.weather).toEqual([
        updatedWeather,
      ]);

      // Retrieve through REST
      const response = await fetch(
        `${BASE_URL}/api/v1/weather/96815`
      );

      expect(response.status).toBe(200);

      const restData = await response.json();

      expect(restData).toMatchObject(
        updatedWeather
      );

    } finally {
      await restoreWeather();
    }
  });

  test("returns an empty array when updating an unknown ZIP", async () => {
    const { status, body } = await graphqlRequest(
      UPDATE_WEATHER,
      {
        data: {
          ...updatedWeather,
          zip: "00000",
        },
      }
    );

    expect(status).toBe(200);
    expect(body.errors).toBeUndefined();
    expect(body.data.weather).toEqual([]);
  });
});
export {};