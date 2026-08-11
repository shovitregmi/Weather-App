import { Injectable } from "@nestjs/common";
import axios from "axios";

@Injectable()
export class WeatherService {
  private readonly apiKey =
    process.env.OPENWEATHER_API_KEY || "your_api_key_here";
  private readonly baseUrl = "https://api.openweathermap.org/data/2.5";

  async getCurrentWeather(latitude: number, longitude: number) {
    try {
      const response = await axios.get(`${this.baseUrl}/weather`, {
        params: {
          lat: latitude,
          lon: longitude,
          appid: this.apiKey,
          units: "metric",
        },
      });
      return response.data;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      throw new Error(`Failed to fetch current weather: ${message}`);
    }
  }

  async getWeatherOneCall(latitude: number, longitude: number) {
    try {
      const response = await axios.get(`${this.baseUrl}/onecall`, {
        params: {
          lat: latitude,
          lon: longitude,
          appid: this.apiKey,
          units: "metric",
          exclude: "minutely",
        },
      });
      return response.data;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      throw new Error(`Failed to fetch one-call weather: ${message}`);
    }
  }

  async getAirQuality(latitude: number, longitude: number) {
    try {
      const response = await axios.get(`${this.baseUrl}/air_pollution`, {
        params: {
          lat: latitude,
          lon: longitude,
          appid: this.apiKey,
        },
      });
      return response.data;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      throw new Error(`Failed to fetch air quality: ${message}`);
    }
  }

  async geocodeLocation(locationName: string) {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/geo/1.0/direct`,
        {
          params: {
            q: locationName,
            limit: 1,
            appid: this.apiKey,
          },
        },
      );
      return response.data[0];
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      throw new Error(`Failed to geocode location: ${message}`);
    }
  }
}
