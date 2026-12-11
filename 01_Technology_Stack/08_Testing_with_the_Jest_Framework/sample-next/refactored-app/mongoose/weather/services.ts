import WeatherModel from "./model";
import type { WeatherInterface } from "./interface";

// CREATE
export async function storeDocument(
  doc: WeatherInterface
): Promise<boolean> {
  await WeatherModel.create(doc);
  return true;
}

// READ ALL
export async function findAll(): Promise<WeatherInterface[]> {
  return WeatherModel.find().lean().exec();
}

// READ BY ZIP
export async function findByZip(
  zip: string
): Promise<WeatherInterface | null> {
  return WeatherModel.findOne({ zip }).lean().exec();
}

// UPDATE
export async function updateByZip(
  zip: string,
  data: Partial<WeatherInterface>
): Promise<boolean> {
  const result = await WeatherModel.updateOne(
    { zip },
    { $set: data },
    { runValidators: true }
  );

  return result.matchedCount > 0;
}

// DELETE
export async function deleteByZip(
  zip: string
): Promise<boolean> {
  const result = await WeatherModel.deleteOne({ zip });

  return result.deletedCount > 0;
}