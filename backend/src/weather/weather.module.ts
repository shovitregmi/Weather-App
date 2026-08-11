import { Module } from "@nestjs/common";
import { WeatherService } from "./weather.service";
import { WeatherController } from "./weather.controller";
import { WeatherGateway } from "./weather.gateway";

@Module({
  controllers: [WeatherController],
  providers: [WeatherService, WeatherGateway],
  exports: [WeatherService],
})
export class WeatherModule {}
