import mongoose, { Model } from "mongoose";
import type { WeatherInterface } from "./interface";
import { WeatherSchema } from "./schema";

const WeatherModel: Model<WeatherInterface> =
  mongoose.models.Weather ||
  mongoose.model<WeatherInterface>("Weather", WeatherSchema);

export default WeatherModel;