# 🌤️ Weather App - Real-time Weather Dashboard

A full-stack weather application with **real-time WebSocket updates**, **user authentication**, and **location management**.

![Status](https://img.shields.io/badge/Status-Complete-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.1-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![NestJS](https://img.shields.io/badge/NestJS-10-red)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 🌡️ **Real-time Weather Updates** - WebSocket auto-refresh every 60 seconds
- 🔐 **User Authentication** - JWT-based login/register system
- 📍 **Location Management** - Save and manage favorite locations
- 🗺️ **Weather Alerts** - Get notified of severe weather events
- 📊 **Detailed Forecasts**
  - Current weather with UV index
  - Hourly forecast (24 hours)
  - Daily forecast (8 days)
  - Air quality data
- 🌐 **Sync Across Tabs** - Real-time sync via WebSocket
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- ⚡ **Type-Safe** - Full TypeScript implementation

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│              Frontend (Next.js)                  │
│  - React Components with TypeScript             │
│  - WebSocket Real-time Updates                  │
│  - Zustand State Management                     │
│  - Tailwind CSS Styling                         │
└──────────────────┬──────────────────────────────┘
                   │ HTTP + WebSocket
┌──────────────────▼──────────────────────────────┐
│              Backend (NestJS)                    │
│  - Authentication (JWT)                         │
│  - Weather Service (OpenWeatherMap API)         │
│  - Location Management (CRUD)                   │
│  - Real-time Gateway (Socket.IO)                │
└──────────────────┬──────────────────────────────┘
                   │ SQL Queries
┌──────────────────▼──────────────────────────────┐
│          Database (PostgreSQL)                   │
│  - Users, Locations                             │
│  - TypeORM ORM                                  │
└──────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- OpenWeatherMap API key (free at openweathermap.org)

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment

```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your database and API credentials

# Frontend
cd ../frontend
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 3. Create Database

```bash
psql -U postgres
CREATE DATABASE weather_app;
\q
```

### 4. Run Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
# Running on http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Running on http://localhost:3000
```

### 5. Access Application

Open http://localhost:3000 in your browser

## 📖 Documentation

For comprehensive documentation including:
- **TypeScript Benefits** - Why and how TypeScript is used
- **Next.js vs React** - Key differences explained
- **NestJS vs Express** - Architecture comparison
- **API Documentation** - Complete endpoint reference
- **WebSocket Events** - Real-time communication guide
- **Database Schema** - Entity relationships
- **Troubleshooting** - Common issues and solutions

**See:** [DOCUMENTATION.md](./DOCUMENTATION.md)

## 📁 Project Structure

```
weather-app/
├── backend/              # NestJS API Server
│   ├── src/
│   │   ├── auth/        # Authentication module
│   │   ├── weather/     # Weather data & WebSocket
│   │   ├── locations/   # Location management
│   │   └── users/       # User entities
│   └── package.json
│
├── frontend/            # Next.js Web App
│   ├── app/            # Pages & layout
│   ├── components/     # React components
│   ├── lib/            # API & WebSocket utilities
│   ├── store/          # Zustand state management
│   └── package.json
│
└── DOCUMENTATION.md     # Complete documentation
```

## 🛠️ Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14, React 18, TypeScript, Zustand |
| **Backend** | NestJS 10, Express, TypeScript, Socket.IO |
| **Database** | PostgreSQL, TypeORM |
| **Authentication** | JWT (Passport.js) |
| **Real-time** | Socket.IO (WebSocket) |
| **Styling** | Tailwind CSS |
| **Weather Data** | OpenWeatherMap API |

## 🔄 Real-time Flow

```
1. User logs in → JWT token stored
2. User opens app → WebSocket connection established
3. Browser requests location → Sends coordinates to server
4. Server fetches weather data → Sends via 'weather-update' event
5. Client displays data → UI updates with current weather
6. Server sets 60s interval → Auto-refresh every 60 seconds
7. New data fetched → Sent to client via WebSocket
8. Client updates UI → Real-time sync
9. Multiple tabs → All receive same data (real-time sync)
```

## 📊 API Examples

### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Get Weather
```bash
curl http://localhost:3001/api/weather/full \
  -G --data-urlencode "latitude=40.7128" \
  -G --data-urlencode "longitude=-74.0060"
```

### Save Location
```bash
curl -X POST http://localhost:3001/api/locations \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Home",
    "latitude": 40.7128,
    "longitude": -74.0060
  }'
```

## 🔒 Security

- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Protected API routes
- ✅ CORS enabled
- ✅ Input validation (class-validator)
- ✅ SQL injection prevention (TypeORM)

## 📱 Features Breakdown

### Current Weather
- Temperature (feels like)
- Weather condition
- Humidity
- Wind speed
- Pressure
- UV index
- Air quality (PM2.5, AQI)

### Hourly Forecast
- Next 24 hours
- Temperature
- Wind speed
- Humidity
- Weather condition

### Daily Forecast
- Next 8 days
- High/Low temperatures
- Weather condition
- Precipitation probability

### Weather Alerts
- Severe weather warnings
- Event type and description
- Duration (start & end time)

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🚀 Deployment

### Backend
- Railway, Heroku, AWS Lambda, or DigitalOcean
- Set environment variables
- Run migrations
- Start production server

### Frontend
- Vercel (recommended for Next.js)
- Netlify, AWS Amplify, or any static host
- Set `NEXT_PUBLIC_API_URL` to production backend

## 🤔 Learning Resources

This project demonstrates:
- **Type-safe full-stack development** with TypeScript
- **Modern React patterns** (hooks, state management)
- **NestJS architecture** (modules, services, guards)
- **WebSocket real-time communication**
- **Database design** with TypeORM
- **JWT authentication**
- **API design best practices**

Perfect for learning or as a starting template for your own projects!

## 📝 Notes

### OpenWeatherMap API
- Free tier includes: current, hourly, daily, alerts, UV, air quality
- Rate limit: 60 calls/minute
- Sign up at: https://openweathermap.org/api

### Database Setup
- PostgreSQL must be running before starting the backend
- TypeORM auto-creates tables on startup (`synchronize: true`)
- Change to `false` in production

### Environment Variables
- Never commit `.env` files
- Use `.env.example` as template
- Set all required variables before running

## 🐛 Troubleshooting

**WebSocket not connecting?**
- Ensure backend is running on port 3001
- Check browser console for errors
- Verify CORS settings

**Database error?**
- Check PostgreSQL is running
- Verify credentials in .env
- Ensure database exists

**API errors?**
- Check OpenWeatherMap API key
- Verify rate limits not exceeded
- Check network tab in DevTools

## 📄 License

MIT - Feel free to use and modify!

## 🎉 What's Next?

Ideas to extend this project:
- [ ] Add multiple language support
- [ ] Implement offline mode with service workers
- [ ] Add weather maps and radar
- [ ] Create mobile app (React Native)
- [ ] Add comparison between locations
- [ ] Implement weather notifications
- [ ] Add historical weather data
- [ ] Create admin dashboard

## 💡 Support

For issues or questions:
1. Check DOCUMENTATION.md
2. Review console errors
3. Check your environment variables
4. Verify API credentials

---

**Happy weather tracking! 🌤️⛅🌧️**
