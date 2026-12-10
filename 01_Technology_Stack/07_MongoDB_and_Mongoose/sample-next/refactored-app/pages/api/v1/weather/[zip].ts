import type { NextApiRequest, NextApiResponse } from "next";
import dbConnect from "../../../../middleware/db-connect";
import { findByZip } from "../../../../mongoose/weather/services";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Allow only GET requests
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);

    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  // Extract and validate the ZIP code
  const { zip } = req.query;

  if (typeof zip !== "string" || !/^\d{5}$/.test(zip)) {
    return res.status(400).json({
      error: "A valid five-digit ZIP code is required",
    });
  }

  try {
    // Connect to MongoDB
    await dbConnect();

    // Retrieve the weather document
    const weather = await findByZip(zip);

    // Handle missing records
    if (!weather) {
      return res.status(404).json({
        error: "Weather information not found",
      });
    }

    // Return the database record
    return res.status(200).json(weather);

  } catch (error) {
    console.error("Weather API error:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}