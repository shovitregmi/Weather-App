import { Controller, Get, Query } from "@nestjs/common";
import { WeatherService } from "./weather.service";

@Controller("api/weather")
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  /**
   * Get full weather data (current, hourly, daily, alerts, UV)
   * Query params: latitude, longitude
   */
  @Get("full")
  async getFullWeather(
    @Query("latitude") latitude: string,
    @Query("longitude") longitude: string,
  ) {
    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);

    const [weatherData, airQuality] = await Promise.all([
      this.weatherService.getWeatherOneCall(lat, lon),
      this.weatherService.getAirQuality(lat, lon),
    ]);

    return {
      location: {
        latitude: lat,
        longitude: lon,
      },
      current: weatherData.current,
      hourly: weatherData.hourly,
      daily: weatherData.daily,
      alerts: weatherData.alerts || [],
      airQuality: airQuality.list[0],
    };
  }

  /**
   * Get current weather only
   * Query params: latitude, longitude
   */
  @Get("current")
  async getCurrentWeather(
    @Query("latitude") latitude: string,
    @Query("longitude") longitude: string,
  ) {
    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);
    return this.weatherService.getCurrentWeather(lat, lon);
  }

  /**
   * Geocode location name to coordinates
   * Query param: location (city name)
   */
  @Get("geocode")
  async geocodeLocation(@Query("location") location: string) {
    return this.weatherService.geocodeLocation(location);
  }
}
