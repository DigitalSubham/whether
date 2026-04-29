import { getForecast, getCurrentWeather } from "./whether";
import pool from "../../config/db";
import { isFresh } from "../../utils";

export default class Analytics {
  // cache
  async getWeatherWithCache(city: string) {
    const normalizedCity = city.toLowerCase();

    const result = await pool.query(
      `SELECT city, temp, fetched_at 
       FROM weather 
       WHERE LOWER(city) = $1 
       ORDER BY fetched_at DESC 
       LIMIT 1`,
      [normalizedCity],
    );

    const cached = result.rows[0];
    console.log("first", cached);
    if (cached && isFresh(cached.fetched_at)) {
      return {
        city: cached.city,
        temp: cached.temp,
      };
    }

    try {
      const fresh = await getCurrentWeather(city);

      await pool.query(
        `INSERT INTO weather (city, temp, fetched_at)
         VALUES ($1, $2, NOW())`,
        [fresh.city.toLowerCase(), fresh.temp],
      );

      return fresh;
    } catch (error) {
      if (cached) {
        return {
          city: cached.city,
          temp: cached.temp,
        };
      }

      throw new Error(`Failed for city: ${city}`);
    }
  }

  // multi
  async getCitiesAnalytics(cities: string[]) {
    const results = await Promise.allSettled(
      cities.map((city) => this.getWeatherWithCache(city)),
    );

    const data = results
      .filter((r): r is PromiseFulfilledResult<any> => r.status === "fulfilled")
      .map((r) => r.value);

    if (data.length === 0) {
      throw new Error("All city requests failed");
    }

    const temps = data.map((d) => d.temp);

    const avg = temps.reduce((sum, t) => sum + t, 0) / temps.length;

    const highest = data.reduce((a, b) => (b.temp > a.temp ? b : a));

    const lowest = data.reduce((a, b) => (b.temp < a.temp ? b : a));

    const hotCities = data.filter((d) => d.temp > 30).map((d) => d.city);

    return {
      averageTemperature: Number(avg.toFixed(2)),
      highestTemperature: highest,
      lowestTemperature: lowest,
      hotCities,
    };
  }

  // single
  async getCityAnalytics(city: string) {
    const data = await getForecast(city);
    console.log("data", data);
    let warning: string | null = null;

    if (data.currentTemp > 35) {
      warning = "Heat Alert";
    }

    return {
      city: data.city,
      currentTemperature: data.currentTemp,
      minTemperature: data.minTemp,
      maxTemperature: data.maxTemp,
      warning,
    };
  }
}
