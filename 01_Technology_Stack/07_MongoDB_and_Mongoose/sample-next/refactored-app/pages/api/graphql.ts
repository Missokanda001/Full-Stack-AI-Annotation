import type { NextApiRequest, NextApiResponse } from "next";

import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";

import resolvers from "../../graphql/resolvers";
import { typeDefs } from "../../graphql/schema";
import dbConnect from "../../middleware/db-connect";

const server = new ApolloServer({
  resolvers,
  typeDefs,
});

const handler = startServerAndCreateNextHandler(server);

export default async function graphqlHandler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    await dbConnect();
  } catch (error) {
    console.error("GraphQL database connection error:", error);

    return res.status(500).json({
      errors: [
        {
          message: "Database connection failed",
        },
      ],
    });
  }

  return handler(req, res);
}