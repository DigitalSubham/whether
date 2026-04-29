import axios from "axios";

const API_KEY = process.env.WEATHER_API_KEY;
const BASE_URL = "http://api.weatherapi.com/v1";

export async function getCurrentWeather(city: string) {
  try {
    const url = `${BASE_URL}/current.json?key=${API_KEY}&q=${city}`;
    const res = await axios.get(url);

    return {
      city: res.data.location.name,
      temp: res.data.current.temp_c,
    };
  } catch (err) {
    throw new Error(`Failed to fetch weather for ${city}`);
  }
}

export async function getForecast(city: string) {
  try {
    const url = `${BASE_URL}/forecast.json?key=${API_KEY}&q=${city}&days=5`;
    const res = await axios.get(url);
    console.log("res", res);
    const days = res.data.forecast.forecastday;

    let minTemp = Infinity;
    let maxTemp = -Infinity;

    days.forEach((day: any) => {
      if (day.day.mintemp_c < minTemp) minTemp = day.day.mintemp_c;
      if (day.day.maxtemp_c > maxTemp) maxTemp = day.day.maxtemp_c;
    });

    return {
      city: res.data.location.name,
      currentTemp: res.data.current.temp_c,
      minTemp,
      maxTemp,
    };
  } catch (err) {
    throw new Error(`Failed to fetch forecast for ${city}`);
  }
}
