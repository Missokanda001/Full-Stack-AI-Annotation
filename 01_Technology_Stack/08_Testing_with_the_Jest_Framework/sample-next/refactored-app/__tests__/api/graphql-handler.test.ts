
/**
 * @jest-environment node
 */

import type {
  NextApiRequest,
  NextApiResponse,
} from "next";

import graphqlHandler from "../../pages/api/graphql";
import dbConnect from "../../middleware/db-connect";

import {
  startServerAndCreateNextHandler,
} from "@as-integrations/next";

// Mock Apollo Server
jest.mock("@apollo/server", () => ({
  ApolloServer: jest.fn().mockImplementation(() => ({})),
}));

// Mock the Apollo integration
jest.mock("@as-integrations/next", () => ({
  startServerAndCreateNextHandler: jest.fn(
    () => jest.fn()
  ),
}));

// Mock database connection
jest.mock("../../middleware/db-connect", () => ({
  __esModule: true,
  default: jest.fn(),
}));

// Mock resolvers to isolate the API handler
jest.mock("../../graphql/resolvers", () => ({
  __esModule: true,
  default: {},
}));

const mockDbConnect = jest.mocked(dbConnect);

const mockApolloHandler =
  (startServerAndCreateNextHandler as jest.Mock)
    .mock.results[0].value as jest.Mock;

function createRequest(): NextApiRequest {
  return {
    method: "POST",
    body: {
      query: "{ weather { zip } }",
    },
    headers: {
      "content-type": "application/json",
    },
  } as unknown as NextApiRequest;
}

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

describe("GraphQL API handler", () => {

  beforeEach(() => {
    jest.clearAllMocks();

    mockDbConnect.mockReset();
    mockApolloHandler.mockReset();
  });

  test("forwards requests after connecting to the database", async () => {
    const req = createRequest();
    const { response, res } = createResponse();

    await graphqlHandler(req, res);

    expect(mockDbConnect).toHaveBeenCalledTimes(1);

    expect(mockApolloHandler).toHaveBeenCalledWith(
      req,
      res
    );

    expect(response.status).not.toHaveBeenCalled();
  });

  test("connects to the database before invoking Apollo", async () => {
    const executionOrder: string[] = [];

    mockDbConnect.mockImplementation(async () => {
      executionOrder.push("database");

      return {} as Awaited<
        ReturnType<typeof dbConnect>
      >;
    });

    mockApolloHandler.mockImplementation(() => {
      executionOrder.push("apollo");
    });

    const req = createRequest();
    const { res } = createResponse();

    await graphqlHandler(req, res);

    expect(executionOrder).toEqual([
      "database",
      "apollo",
    ]);
  });

  test("returns 500 when the database connection fails", async () => {
    mockDbConnect.mockRejectedValue(
      new Error("Database unavailable")
    );

    jest.spyOn(console, "error")
      .mockImplementation(() => {});

    const req = createRequest();
    const { response, res } = createResponse();

    await graphqlHandler(req, res);

    expect(response.status).toHaveBeenCalledWith(500);

    expect(response.json).toHaveBeenCalledWith({
      errors: [
        {
          message: "Database connection failed",
        },
      ],
    });
  });

  test("does not invoke Apollo when the database fails", async () => {
    mockDbConnect.mockRejectedValue(
      new Error("Connection refused")
    );

    jest.spyOn(console, "error")
      .mockImplementation(() => {});

    const req = createRequest();
    const { res } = createResponse();

    await graphqlHandler(req, res);

    expect(mockApolloHandler).not.toHaveBeenCalled();
  });

  test("logs database connection errors", async () => {
    const error = new Error("Database timeout");

    mockDbConnect.mockRejectedValue(error);

    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const req = createRequest();
    const { res } = createResponse();

    await graphqlHandler(req, res);

    expect(consoleSpy).toHaveBeenCalledWith(
      "GraphQL database connection error:",
      error
    );
  });
});
