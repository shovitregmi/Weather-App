import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { WeatherService } from "./weather.service";

@WebSocketGateway({
  cors: {
    origin: "http://localhost:3000",
    credentials: true,
  },
})
export class WeatherGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server!: Server;

  private updateIntervals: Map<string, NodeJS.Timeout> = new Map();

  constructor(private readonly weatherService: WeatherService) {}

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
    if (this.updateIntervals.has(client.id)) {
      clearInterval(this.updateIntervals.get(client.id));
      this.updateIntervals.delete(client.id);
    }
  }

  @SubscribeMessage("subscribe-weather")
  async handleWeatherSubscription(
    client: Socket,
    payload: { latitude: number; longitude: number; refreshInterval: number },
  ) {
    console.log(`Client ${client.id} subscribed to weather updates`);

    try {
      const weatherData = await this.weatherService.getWeatherOneCall(
        payload.latitude,
        payload.longitude,
      );
      const airQuality = await this.weatherService.getAirQuality(
        payload.latitude,
        payload.longitude,
      );

      client.emit("weather-update", {
        location: {
          latitude: payload.latitude,
          longitude: payload.longitude,
        },
        current: weatherData.current,
        hourly: weatherData.hourly,
        daily: weatherData.daily,
        alerts: weatherData.alerts || [],
        airQuality: airQuality.list[0],
        timestamp: new Date(),
      });

      const interval = setInterval(async () => {
        try {
          const updatedWeather = await this.weatherService.getWeatherOneCall(
            payload.latitude,
            payload.longitude,
          );
          const updatedAirQuality = await this.weatherService.getAirQuality(
            payload.latitude,
            payload.longitude,
          );

          client.emit("weather-update", {
            location: {
              latitude: payload.latitude,
              longitude: payload.longitude,
            },
            current: updatedWeather.current,
            hourly: updatedWeather.hourly,
            daily: updatedWeather.daily,
            alerts: updatedWeather.alerts || [],
            airQuality: updatedAirQuality.list[0],
            timestamp: new Date(),
          });
        } catch (error: unknown) {
          const message =
            error instanceof Error ? error.message : "Unknown error";
          client.emit("weather-error", { message });
        }
      }, payload.refreshInterval || 60000);

      this.updateIntervals.set(client.id, interval);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      client.emit("weather-error", { message });
    }
  }

  @SubscribeMessage("unsubscribe-weather")
  handleWeatherUnsubscription(client: Socket) {
    console.log(`Client ${client.id} unsubscribed from weather updates`);
    if (this.updateIntervals.has(client.id)) {
      clearInterval(this.updateIntervals.get(client.id));
      this.updateIntervals.delete(client.id);
    }
  }

  broadcastWeatherUpdate(data: any) {
    this.server.emit("weather-update", data);
  }

  broadcastPreferenceUpdate(userId: string, preferences: any) {
    this.server.emit("preferences-update", { userId, preferences });
  }
}
