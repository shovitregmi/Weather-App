import { create } from "zustand";

interface CurrentWeather {
  temp: number;
  feels_like: number;
  humidity: number;
  pressure: number;
  wind_speed: number;
  description: string;
  icon: string;
  uvi: number;
}

interface HourlyWeather {
  dt: number;
  temp: number;
  humidity: number;
  wind_speed: number;
  description: string;
  icon: string;
}

interface DailyWeather {
  dt: number;
  temp: {
    day: number;
    min: number;
    max: number;
    night: number;
  };
  humidity: number;
  wind_speed: number;
  description: string;
  icon: string;
  pop: number; // Probability of precipitation
}

interface Alert {
  event: string;
  start: number;
  end: number;
  description: string;
}

interface AirQuality {
  aqi: number;
  pm2_5: number;
  pm10: number;
  no2: number;
  o3: number;
}

interface Location {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  isDefault: boolean;
}

interface WeatherStore {
  // Weather data
  currentWeather: CurrentWeather | null;
  hourlyWeather: HourlyWeather[];
  dailyWeather: DailyWeather[];
  alerts: Alert[];
  airQuality: AirQuality | null;
  currentLocation: {
    latitude: number;
    longitude: number;
  } | null;
  timestamp: Date | null;

  // User data
  user: {
    id: string;
    email: string;
    username: string;
  } | null;
  locations: Location[];
  token: string | null;

  // UI state
  isLoading: boolean;
  error: string | null;
  isConnected: boolean;

  // Actions
  setWeatherData: (data: any) => void;
  setCurrentWeather: (weather: CurrentWeather) => void;
  setHourlyWeather: (weather: HourlyWeather[]) => void;
  setDailyWeather: (weather: DailyWeather[]) => void;
  setAlerts: (alerts: Alert[]) => void;
  setAirQuality: (quality: AirQuality) => void;
  setUser: (user: any) => void;
  setToken: (token: string) => void;
  setLocations: (locations: Location[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setConnected: (connected: boolean) => void;
  setCurrentLocation: (lat: number, lon: number) => void;
  clearWeatherData: () => void;
}

export const useWeatherStore = create<WeatherStore>((set) => ({
  currentWeather: null,
  hourlyWeather: [],
  dailyWeather: [],
  alerts: [],
  airQuality: null,
  currentLocation: null,
  timestamp: null,
  user: null,
  locations: [],
  token: typeof window !== "undefined" ? localStorage.getItem("token") : null,
  isLoading: false,
  error: null,
  isConnected: false,

  setWeatherData: (data) =>
    set({
      currentWeather: data.current,
      hourlyWeather: data.hourly,
      dailyWeather: data.daily,
      alerts: data.alerts,
      airQuality: data.airQuality,
      currentLocation: data.location,
      timestamp: new Date(),
    }),

  setCurrentWeather: (weather) => set({ currentWeather: weather }),
  setHourlyWeather: (weather) => set({ hourlyWeather: weather }),
  setDailyWeather: (weather) => set({ dailyWeather: weather }),
  setAlerts: (alerts) => set({ alerts }),
  setAirQuality: (quality) => set({ airQuality: quality }),

  setUser: (user) => set({ user }),
  setToken: (token) => {
    localStorage.setItem("token", token);
    set({ token });
  },
  setLocations: (locations) => set({ locations }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  setConnected: (connected) => set({ isConnected: connected }),
  setCurrentLocation: (lat, lon) =>
    set({ currentLocation: { latitude: lat, longitude: lon } }),

  clearWeatherData: () =>
    set({
      currentWeather: null,
      hourlyWeather: [],
      dailyWeather: [],
      alerts: [],
      airQuality: null,
      timestamp: null,
    }),
}));
