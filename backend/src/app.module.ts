import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";

import { AppController } from "./app.controller";
import { AppService } from "./app.service";

// Entities
import { User } from "./users/entities/user.entity";
import { Location } from "./locations/entities/location.entity";

// Modules
import { AuthModule } from "./auth/auth.module";
import { WeatherModule } from "./weather/weather.module";
import { LocationsModule } from "./locations/locations.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT || "5432"),
      username: process.env.DB_USERNAME || "postgres",
      password: process.env.DB_PASSWORD || "postgres",
      database: process.env.DB_NAME || "weather_app",
      entities: [User, Location],
      synchronize: true,
      logging: true,
    }),
    JwtModule.register({
      secret: process.env.JWT_SECRET || "your_secret_key_here",
      signOptions: { expiresIn: "24h" },
      global: true,
    }),
    PassportModule,
    AuthModule,
    WeatherModule,
    LocationsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
