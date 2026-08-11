# ⚡ Quick Start Guide

Get the Weather App running in 5 minutes!

## 📋 Checklist

- [ ] Node.js 18+ installed (`node --version`)
- [ ] PostgreSQL running (`psql --version`)
- [ ] OpenWeatherMap API key (free signup)
- [ ] 2 terminal windows open

## 🚀 Step-by-Step

### Step 1: Get API Key (2 min)

1. Go to https://openweathermap.org/api
2. Click "Sign Up" → Create account
3. Go to dashboard → API Keys tab
4. Copy your **API Key**

### Step 2: Setup Backend (2 min)

```bash
# Navigate to backend
cd backend

# Install packages
npm install

# Create environment file
cp .env.example .env

# Edit .env - ADD THESE LINES:
# DB_HOST=localhost
# DB_PORT=5432
# DB_USERNAME=postgres
# DB_PASSWORD=postgres
# DB_NAME=weather_app
# JWT_SECRET=your_super_secret_key_here_change_me
# OPENWEATHER_API_KEY=paste_your_api_key_here
```

### Step 3: Create Database (1 min)

```bash
# Open PostgreSQL
psql -U postgres

# Run this command:
CREATE DATABASE weather_app;

# Exit with:
\q
```

### Step 4: Run Backend (30 sec)

In **Terminal 1**:
```bash
cd backend
npm run start:dev
```

Wait for: `✅ Server is running on: http://localhost:3001`

### Step 5: Setup Frontend (1 min)

In **Terminal 2**:
```bash
cd frontend

# Install packages
npm install

# Create environment file
cp .env.example .env.local

# It should already have: NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Step 6: Run Frontend (30 sec)

```bash
npm run dev
```

Wait for: `Ready in Xs`

### Step 7: Open in Browser ✅

1. Go to http://localhost:3000
2. Click "Register"
3. Create account with any email/password
4. Allow location access
5. See real-time weather! 🎉

---

## 🧪 Test Real-time Updates

1. Open http://localhost:3000 in **Browser 1**
2. Open http://localhost:3000 in **Browser 2** (login with same account)
3. Search for "London" in Browser 1
4. Check Browser 2 → **Weather auto-updates in real-time!** 🔄

---

## 🆘 Quick Fixes

### "Cannot connect to database"
```bash
# Check if PostgreSQL is running
sudo service postgresql status

# Or start it
sudo service postgresql start
```

### "Cannot find module"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### "API Key is invalid"
- Double-check your API key in `.env`
- Make sure it's the correct key (not name)
- Sometimes takes 5 min to activate

### "WebSocket connection failed"
- Check backend is running (http://localhost:3001)
- Check both servers are in correct directories
- Clear browser cache

---

## 📚 What's Next?

1. **Read DOCUMENTATION.md** - Learn how everything works
2. **Try the features:**
   - Search different locations
   - Save favorite locations
   - Check alerts and forecasts
   - Open multiple tabs to see sync

3. **Explore the code:**
   - Backend: `backend/src/` (NestJS)
   - Frontend: `frontend/app/` (Next.js)
   - Components: `frontend/components/` (React)

4. **Make changes:**
   - Edit components → Hot reload
   - Edit backend → Auto-restart
   - Try adding new features!

---

## 🎯 Common Next Steps

**Want to customize colors?**
- Edit `frontend/app/globals.css`

**Want to change weather refresh rate?**
- Edit line in `frontend/app/page.tsx`: `refreshInterval: 60000` (in ms)

**Want to add new API endpoints?**
- Add controller method in `backend/src/weather/weather.controller.ts`
- Add service method in `backend/src/weather/weather.service.ts`

**Want to add new UI components?**
- Create file in `frontend/components/YourComponent.tsx`
- Import and use in `frontend/app/page.tsx`

---

## 📖 Learn More

| Topic | File |
|-------|------|
| Full Documentation | DOCUMENTATION.md |
| TypeScript Explained | DOCUMENTATION.md → TypeScript Benefits |
| Architecture | DOCUMENTATION.md → Project Structure |
| API Reference | DOCUMENTATION.md → API Documentation |
| WebSocket Events | DOCUMENTATION.md → WebSocket Events |
| Database Schema | DOCUMENTATION.md → Database Schema |

---

## 🎓 Learning Path

1. **Understand the flow** (5 min) - DOCUMENTATION.md → Project Overview
2. **Explore backend** (15 min) - Skim `backend/src/` files
3. **Explore frontend** (15 min) - Skim `frontend/app/` and `frontend/components/`
4. **Try features** (10 min) - Search, save locations, view forecasts
5. **Make a change** (10 min) - Edit component, see it update
6. **Add a feature** (30+ min) - Try adding something new!

---

## ✨ Pro Tips

- **Hot reload:** Changes auto-apply while dev servers run
- **Console errors:** Check browser console (F12 → Console tab)
- **Network issues:** Check Network tab to see API calls
- **State debugging:** Check Zustand store in `frontend/store/weatherStore.ts`

---

## 🚢 Ready to Deploy?

See DOCUMENTATION.md → Deployment section for:
- Backend deployment (Railway, Heroku, AWS)
- Frontend deployment (Vercel, Netlify)
- Environment setup for production

---

## 🎉 Congratulations!

You now have a working real-time weather app with:
- ✅ User authentication
- ✅ Real-time WebSocket updates
- ✅ PostgreSQL database
- ✅ Full TypeScript type safety
- ✅ Modern React + NestJS architecture

**Now learn, explore, and build! 🚀**
