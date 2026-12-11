import WeatherModel from "./model";
import { db } from "../../graphql/data";

export async function seedDatabase(): Promise<void> {
  await WeatherModel.init();

  for (const weather of db) {
    await WeatherModel.updateOne(
      { zip: weather.zip },
      { $setOnInsert: weather },
      {
        upsert: true,
        runValidators: true,
      }
    );
  }

  console.log("Weather database seeded successfully");
}