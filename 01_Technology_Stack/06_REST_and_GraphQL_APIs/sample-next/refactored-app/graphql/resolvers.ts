
import { db } from "./data";

interface WeatherInterface {
  zip: string;
  weather: string;
  tempC: string;
  tempF: string;
  friends: string[];
}

export const resolvers = {
  Query: {
    weather: async (_: unknown, param: { zip?: string }) => {
      return db.filter((item) => item.zip === param.zip);
    },
  },

  Mutation: {
    weather: async (
      _: unknown,
      param: { data: WeatherInterface }
    ) => {
      return db.filter((item) => item.zip === param.data.zip);
    },
  },
};
