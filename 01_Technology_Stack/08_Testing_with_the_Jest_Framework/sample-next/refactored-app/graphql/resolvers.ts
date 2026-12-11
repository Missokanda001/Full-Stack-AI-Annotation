import type { WeatherInterface } from "../mongoose/weather/interface";

import {
  findAll,
  findByZip,
  updateByZip,
} from "../mongoose/weather/services";

const resolvers = {
  Query: {
    weather: async (
      _: unknown,
      { zip }: { zip?: string | null }
    ): Promise<WeatherInterface[]> => {
      if (!zip) {
        return await findAll();
      }

      const weather = await findByZip(zip);

      return weather ? [weather] : [];
    },
  },

  Mutation: {
    weather: async (
      _: unknown,
      { data }: { data: WeatherInterface }
    ): Promise<WeatherInterface[]> => {
      const updated = await updateByZip(data.zip, {
        weather: data.weather,
        tempC: data.tempC,
        tempF: data.tempF,
        friends: data.friends,
      });

      if (!updated) {
        return [];
      }

      const weather = await findByZip(data.zip);

      return weather ? [weather] : [];
    },
  },
};

export default resolvers;