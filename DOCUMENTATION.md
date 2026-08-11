# 🌤️ Weather App - Complete Documentation

A full-stack real-time weather application built with **Next.js + TypeScript** (frontend) and **NestJS + TypeScript** (backend) with WebSocket support for real-time updates.

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [TypeScript Benefits](#typescript-benefits)
5. [Next.js vs React](#nextjs-vs-react)
6. [NestJS vs Express](#nestjs-vs-express)
7. [Setup & Installation](#setup--installation)
8. [Running the Application](#running-the-application)
9. [API Documentation](#api-documentation)
10. [WebSocket Events](#websocket-events)
11. [Database Schema](#database-schema)

---

## 🎯 Project Overview

This weather app demonstrates a modern full-stack architecture with:

- **Real-time weather updates** via WebSocket (Socket.IO)
- **User authentication** with JWT tokens
- **Location management** (save/manage favorite locations)
- **Persistent database** (PostgreSQL with TypeORM)
- **Type-safe** entire codebase with TypeScript
- **Auto-refresh weather** every 60 seconds
- **Air quality** and **weather alerts** included
- **Hourly and daily forecasts** (current, 8-day)

---

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with Server-Side Rendering
- **React 18** - UI library
- **TypeScript** - Type safety
- **Socket.IO Client** - WebSocket real-time updates
- **Axios** - HTTP client
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **PostCSS** - CSS processing

### Backend
- **NestJS 10** - Node.js framework
- **Express** - HTTP server (used by NestJS)
- **TypeScript** - Type safety
- **TypeORM** - ORM for database
- **PostgreSQL** - Database
- **Passport.js** - Authentication
- **JWT** - Token-based auth
- **Socket.IO** - Real-time communication
- **Axios** - HTTP requests to OpenWeatherMap API

### External APIs
- **OpenWeatherMap API** - Weather data (current, hourly, daily, alerts, UV, air quality)

---

## 📁 Project Structure

```
weather-app/
├── backend/                          # NestJS Backend
│   ├── src/
│   │   ├── auth/                     # Authentication module
│   │   │   ├── auth.service.ts       # Login/register logic, JWT handling
│   │   │   ├── auth.controller.ts    # Auth endpoints
│   │   │   ├── auth.module.ts        # Auth module definition
│   │   │   ├── strategies/
│   │   │   │   └── jwt.strategy.ts   # Passport JWT strategy
│   │   │   ├── guards/
│   │   │   │   └── jwt.guard.ts      # JWT validation guard
│   │   │   ├── dto/
│   │   │   │   ├── login.dto.ts      # Login validation
│   │   │   │   └── register.dto.ts   # Register validation
│   │   │
│   │   ├── weather/                  # Weather module
│   │   │   ├── weather.service.ts    # OpenWeatherMap API calls
│   │   │   ├── weather.controller.ts # Weather endpoints
│   │   │   ├── weather.gateway.ts    # WebSocket real-time updates
│   │   │   └── weather.module.ts     # Weather module definition
│   │   │
│   │   ├── locations/                # Locations module
│   │   │   ├── locations.service.ts  # CRUD for saved locations
│   │   │   ├── locations.controller.ts
│   │   │   ├── locations.module.ts
│   │   │   ├── entities/
│   │   │   │   └── location.entity.ts
│   │   │   └── dto/
│   │   │       └── create-location.dto.ts
│   │   │
│   │   ├── users/                    # User module
│   │   │   └── entities/
│   │   │       └── user.entity.ts    # User database entity
│   │   │
│   │   ├── app.module.ts             # Root module (imports all modules)
│   │   ├── app.controller.ts         # Root controller
│   │   ├── app.service.ts            # Root service
│   │   └── main.ts                   # Entry point
│   │
│   ├── package.json                  # Backend dependencies
│   ├── tsconfig.json                 # TypeScript config
│   ├── .env.example                  # Environment variables template
│   └── README.md                      # Backend-specific README
│
├── frontend/                         # Next.js Frontend
│   ├── app/
│   │   ├── page.tsx                  # Main dashboard page
│   │   ├── layout.tsx                # Root layout
│   │   └── globals.css               # Global styles
│   │
│   ├── components/                   # React components
│   │   ├── CurrentWeather.tsx        # Current weather display
│   │   ├── HourlyForecast.tsx        # 24-hour forecast
│   │   ├── DailyForecast.tsx         # 8-day forecast
│   │   ├── Alerts.tsx                # Weather alerts
│   │   ├── LocationSearch.tsx        # Location search/saved locations
│   │   ├── AuthComponent.tsx         # Login/Register form
│   │   └── UserProfile.tsx           # User menu/logout
│   │
│   ├── store/
│   │   └── weatherStore.ts           # Zustand global state
│   │
│   ├── lib/
│   │   ├── api.ts                    # API client & endpoints
│   │   └── socket.ts                 # WebSocket client
│   │
│   ├── package.json                  # Frontend dependencies
│   ├── tsconfig.json                 # TypeScript config
│   ├── tailwind.config.ts            # Tailwind CSS config
│   ├── next.config.js                # Next.js config
│   ├── .env.example                  # Environment variables template
│   └── README.md                      # Frontend-specific README
│
├── DOCUMENTATION.md                  # This file
├── README.md                         # Project root README
└── docker-compose.yml                # (Optional) Docker setup
```

---

## 📚 TypeScript Benefits

TypeScript is JavaScript with static types. Here's why it's used in this project:

### 1. **Type Safety**
```typescript
// ❌ JavaScript - Runtime error possible
function processWeather(data) {
  return data.temp.toFixed(2); // Crashes if data.temp is undefined
}

// ✅ TypeScript - Caught at compile time
interface WeatherData {
  temp: number;
}

function processWeather(data: WeatherData): string {
  return data.temp.toFixed(2); // Safe!
}
```

### 2. **Better IDE Support**
- Autocomplete for object properties
- Jump to definition
- Refactoring support
- Real-time error detection

### 3. **Self-Documenting Code**
```typescript
// Type definitions act as documentation
interface Location {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  isDefault: boolean;
}

// Anyone using this interface knows exactly what properties exist
```

### 4. **Early Error Detection**
- Catch bugs during development, not in production
- Type mismatches are caught immediately
- Reduces debugging time significantly

### 5. **Easier Refactoring**
```typescript
// If you change a type, TypeScript will tell you everywhere it breaks
interface User {
  id: string;
  email: string;
  // Added new required field
  username: string; // ❌ All functions using User will error until updated
}
```

### 6. **Better for Team Collaboration**
- Developers know exactly what data types to expect
- Reduces miscommunication about data structure
- Easier code reviews

### 7. **Scales Better**
- Large projects benefit most from type safety
- Prevents "undefined is not a function" errors
- Maintains code quality as project grows

---

## 🔄 Next.js vs React

### React
**React** is a JavaScript library for building user interfaces with components.

```typescript
// Pure React - You handle everything
import React, { useState, useEffect } from 'react';

function WeatherPage() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    // Manual data fetching
    fetch('/api/weather')
      .then(res => res.json())
      .then(data => setWeather(data));
  }, []);

  return <div>{weather?.temp}°C</div>;
}

export default WeatherPage;
```

### Next.js
**Next.js** is a React framework that adds structure and features on top of React.

```typescript
// Next.js - Framework handles routing, optimization, and more
'use client'; // Client component

import { useEffect, useState } from 'react';
import { weatherApi } from '@/lib/api';

export default function WeatherPage() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    // Still works, but Next.js provides better patterns
    weatherApi.getFullWeather(40.7128, -74.006)
      .then(res => setWeather(res.data));
  }, []);

  return <div>{weather?.current.temp}°C</div>;
}
```

### Key Differences

| Feature | React | Next.js |
|---------|-------|---------|
| **Routing** | Need React Router | Built-in file-based routing |
| **Server-Side Rendering** | Use external tools | Built-in SSR/SSG |
| **Code Splitting** | Manual | Automatic |
| **Styling** | Any CSS-in-JS | CSS Modules, Tailwind, etc. |
| **API Routes** | Use separate backend | Built-in API routes `/api/*` |
| **Deployment** | Need hosting + build | Optimized for Vercel |
| **Image Optimization** | Manual | Built-in `<Image>` component |
| **Performance** | Good | Excellent (automatic optimizations) |
| **SEO** | Manual | Better built-in support |
| **Learning Curve** | Easier | Moderate |

### When to Use Each

**React:**
- Single Page Applications (SPAs)
- High interactivity requirements
- Dashboard applications
- Chrome extensions
- Mobile apps (React Native)

**Next.js:**
- Content-heavy websites
- E-commerce sites
- When you need SEO
- When you want a full-stack framework
- When you want easy deployment
- When you want optimal performance

### In This Project
We used **Next.js** because:
1. File-based routing (`app/page.tsx`)
2. Environment variables management
3. Built-in optimization
4. Could add API routes if needed
5. Better deployment experience
6. Still get all React features

---

## ⚙️ NestJS vs Express

### Express
**Express** is a minimal web framework for Node.js.

```typescript
// Express - Lower level, more manual setup
import express from 'express';

const app = express();

// Manual routing
app.post('/auth/login', (req, res) => {
  // Handle login
  const user = authenticate(req.body.email, req.body.password);
  res.json({ token: generateToken(user) });
});

// Manual middleware
app.use(cors());
app.use(express.json());

// Manual error handling
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

app.listen(3001);
```

### NestJS
**NestJS** is an opinionated framework built on Express that provides structure and features.

```typescript
// NestJS - Higher level with decorators and modules
import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}

// Automatically handles: routing, validation, error handling, CORS, etc.
```

### Key Differences

| Feature | Express | NestJS |
|---------|---------|--------|
| **Decorators** | Not built-in | ✅ Uses decorators |
| **Modules** | Manual organization | ✅ Built-in modules |
| **Dependency Injection** | Manual | ✅ Automatic DI |
| **Middleware** | Global + route-level | ✅ Guards, Interceptors, etc. |
| **Validation** | Manual | ✅ Class-validator |
| **ORMs** | Any (manual setup) | ✅ TypeORM integration |
| **TypeScript** | Works, but optional | ✅ First-class support |
| **Learning Curve** | Easy | Moderate to Steep |
| **Boilerplate** | Less | More |
| **Structure** | You decide | Opinionated |
| **Testing** | DIY | ✅ Built-in support |
| **WebSockets** | Need socket.io | ✅ Built-in @nestjs/websockets |

### When to Use Each

**Express:**
- Small projects
- Microservices
- When you want minimal overhead
- When you prefer flexibility
- Rapid prototyping

**NestJS:**
- Large enterprise applications
- When you need structure
- When you need scalability
- When you want TypeScript best practices
- When you need built-in features (auth, validation, etc.)

### In This Project
We used **NestJS** because:
1. **Modular architecture** - Auth, Weather, Locations modules
2. **Dependency Injection** - Services are injected automatically
3. **Built-in WebSocket support** - Easy to implement real-time features
4. **Type safety** - Full TypeScript integration
5. **Validation** - DTOs with class-validator
6. **Database integration** - TypeORM built-in
7. **Scalability** - Easy to extend with new modules
8. **Guards & Middleware** - JWT guards are simple to implement

```typescript
// NestJS makes complex features simple
@Post('login')
@UseGuards(JwtGuard)  // Simple JWT protection
async protectedRoute(@Request() req) {
  // User is automatically available and type-safe
  return { userId: req.user.sub };
}
```

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js 18+ and npm/yarn
- PostgreSQL 12+
- OpenWeatherMap API key (free at openweathermap.org)
- Git

### 1. Clone and Navigate
```bash
cd weather-app
```

### 2. Set Up Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database and API credentials
# DB_HOST=localhost
# DB_PORT=5432
# DB_USERNAME=postgres
# DB_PASSWORD=postgres
# DB_NAME=weather_app
# JWT_SECRET=your_super_secret_key
# OPENWEATHER_API_KEY=your_api_key
```

### 3. Set Up Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env.local file
cp .env.example .env.local

# .env.local should contain:
# NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 4. Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE weather_app;

# Exit
\q
```

---

## ▶️ Running the Application

### Terminal 1 - Backend
```bash
cd backend
npm run start:dev
# Server running on http://localhost:3001
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
# App running on http://localhost:3000
```

### Initial Test
1. Open http://localhost:3000
2. Click "Register" and create an account
3. Allow geolocation access
4. View real-time weather updates
5. Search for other locations
6. Watch WebSocket updates (console shows live data)

---

## 📡 API Documentation

### Authentication Endpoints

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "securepassword123"
}

Response:
{
  "id": "uuid-here",
  "email": "user@example.com",
  "username": "johndoe"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword123"
}

Response:
{
  "access_token": "jwt-token-here",
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "username": "johndoe"
  }
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <access_token>

Response:
{
  "id": "uuid-here",
  "email": "user@example.com",
  "username": "johndoe",
  "locations": []
}
```

### Weather Endpoints

#### Get Full Weather
```http
GET /api/weather/full?latitude=40.7128&longitude=-74.0060

Response:
{
  "location": {
    "latitude": 40.7128,
    "longitude": -74.0060
  },
  "current": {
    "temp": 22,
    "feels_like": 20,
    "humidity": 65,
    "pressure": 1013,
    "wind_speed": 3.5,
    "description": "Partly cloudy",
    "icon": "02d",
    "uvi": 6
  },
  "hourly": [...],
  "daily": [...],
  "alerts": [...],
  "airQuality": {...}
}
```

#### Geocode Location
```http
GET /api/weather/geocode?location=New%20York

Response:
{
  "name": "New York",
  "lat": 40.7128,
  "lon": -74.0060,
  "country": "US"
}
```

### Location Endpoints

#### Create Location
```http
POST /api/locations
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "name": "Home",
  "latitude": 40.7128,
  "longitude": -74.0060
}

Response:
{
  "id": "uuid-here",
  "name": "Home",
  "latitude": 40.7128,
  "longitude": -74.0060,
  "isDefault": false,
  "userId": "user-uuid",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

#### Get All Locations
```http
GET /api/locations
Authorization: Bearer <access_token>

Response:
[
  {
    "id": "uuid-here",
    "name": "Home",
    "latitude": 40.7128,
    "longitude": -74.0060,
    "isDefault": true
  },
  {
    "id": "uuid-here2",
    "name": "Work",
    "latitude": 40.7589,
    "longitude": -73.9851,
    "isDefault": false
  }
]
```

#### Set Default Location
```http
PATCH /api/locations/:id/default
Authorization: Bearer <access_token>

Response:
{
  "id": "uuid-here",
  "name": "Work",
  "isDefault": true
}
```

#### Delete Location
```http
DELETE /api/locations/:id
Authorization: Bearer <access_token>

Response: 204 No Content
```

---

## 🔌 WebSocket Events

### Client → Server Events

#### Subscribe to Weather
```typescript
socket.emit('subscribe-weather', {
  latitude: 40.7128,
  longitude: -74.0060,
  refreshInterval: 60000  // milliseconds
});
```

#### Unsubscribe from Weather
```typescript
socket.emit('unsubscribe-weather');
```

### Server → Client Events

#### Weather Update
```typescript
socket.on('weather-update', (data) => {
  console.log(data);
  // {
  //   location: { latitude, longitude },
  //   current: { temp, humidity, ... },
  //   hourly: [...],
  //   daily: [...],
  //   alerts: [...],
  //   airQuality: {...},
  //   timestamp: Date
  // }
});
```

#### Preferences Update
```typescript
socket.on('preferences-update', (data) => {
  console.log(data);
  // { userId, preferences: {...} }
});
```

#### Weather Error
```typescript
socket.on('weather-error', (error) => {
  console.error(error.message);
});
```

### Real-Time Flow

```
1. User opens app → Connect to WebSocket
2. User loads location → emit 'subscribe-weather'
3. Server receives subscription → Fetches initial data
4. Server sends → 'weather-update' event
5. Client updates UI with weather
6. Server sets interval (60 seconds)
7. Every 60s → Server fetches new data
8. Server sends → 'weather-update' event
9. Client updates UI with latest data
10. User closes app or unsubscribes → Cleanup
```

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR UNIQUE NOT NULL,
  password VARCHAR NOT NULL,
  username VARCHAR NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Locations Table
```sql
CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  latitude DECIMAL(10, 6) NOT NULL,
  longitude DECIMAL(10, 6) NOT NULL,
  isDefault BOOLEAN DEFAULT false,
  userId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  CONSTRAINT fk_user FOREIGN KEY (userId) REFERENCES users(id)
);

CREATE INDEX idx_locations_userId ON locations(userId);
CREATE INDEX idx_locations_isDefault ON locations(isDefault);
```

### Entity Relationships
```
┌─────────┐        ┌───────────┐
│ User    │        │ Location  │
├─────────┤   1  M ├───────────┤
│ id      │◄──────►│ id        │
│ email   │        │ name      │
│ password│        │ latitude  │
│username │        │longitude  │
└─────────┘        │ userId    │
                   └───────────┘
```

---

## 🔒 Security Features

1. **Password Hashing** - bcryptjs (10 salt rounds)
2. **JWT Tokens** - 24-hour expiration
3. **Protected Routes** - @UseGuards(JwtGuard)
4. **CORS** - Restricted to frontend origin
5. **Input Validation** - DTOs with class-validator
6. **SQL Injection** - TypeORM parameterized queries

---

## 🚨 Error Handling

### Backend
- Global exception filters
- Validation error messages
- Auth error responses
- Weather API error handling

### Frontend
- Try/catch in async functions
- Error state in Zustand store
- User-friendly error messages
- WebSocket error events

---

## 📊 State Management (Zustand)

The app uses **Zustand** for global state:

```typescript
// Access state
const { currentWeather, user } = useWeatherStore();

// Update state
useWeatherStore.getState().setWeatherData(newData);

// Subscribe to changes
useWeatherStore.subscribe(
  state => state.currentWeather,
  weather => console.log('Weather updated!', weather)
);
```

Benefits over Redux:
- Simpler boilerplate
- Less file organization needed
- Smaller bundle size
- Easier to learn

---

## 🧪 Testing (Optional)

### Backend Testing
```bash
cd backend
npm test              # Run tests
npm run test:cov      # Coverage report
```

### Frontend Testing
```bash
cd frontend
npm test              # Run tests
```

---

## 📦 Deployment

### Backend (Railway, Heroku, AWS)
```bash
npm run build
npm run start:prod
```

### Frontend (Vercel, Netlify)
```bash
npm run build
npm start
```

### Environment Variables in Production
- Update `.env` files with production values
- Never commit `.env` files
- Use platform's secret management

---

## 🐛 Troubleshooting

### Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution:** Ensure PostgreSQL is running and credentials are correct

### WebSocket Connection Failed
```
Error: WebSocket is closed before the connection is established
```
**Solution:** Ensure backend is running on correct port (3001)

### JWT Token Expired
```
Error: Invalid token
```
**Solution:** Login again to get a new token

### Weather API Error
```
Error: Failed to fetch weather data
```
**Solution:** Check OpenWeatherMap API key and rate limits (60 calls/min free tier)

---

## 📚 Learning Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [NestJS Docs](https://docs.nestjs.com)
- [TypeScript Docs](https://www.typescriptlang.org/docs)
- [Socket.IO Docs](https://socket.io/docs)
- [TypeORM Docs](https://typeorm.io)
- [Zustand Docs](https://github.com/pmndrs/zustand)

---

## 📄 License

MIT License - feel free to use this project as a learning resource or starting template.

---

## 🤝 Contributing

This is an educational project. Feel free to fork, modify, and learn from it!

Suggestions for improvements:
- Add unit tests
- Implement notification system
- Add weather maps integration
- Implement user preferences (temperature units, etc.)
- Add multiple location comparison
- Implement weather caching

---

## 📞 Support

If you encounter issues:
1. Check the Troubleshooting section
2. Review console error messages
3. Check backend/frontend logs
4. Verify all environment variables are set

Happy coding! 🎉
