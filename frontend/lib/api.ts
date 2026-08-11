import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authApi = {
  register: async (email: string, username: string, password: string) => {
    return api.post("/api/auth/register", { email, username, password });
  },
  login: async (email: string, password: string) => {
    return api.post("/api/auth/login", { email, password });
  },
  getProfile: async () => {
    return api.get("/api/auth/profile");
  },
};

// Weather endpoints
export const weatherApi = {
  getFullWeather: async (latitude: number, longitude: number) => {
    return api.get("/api/weather/full", {
      params: { latitude, longitude },
    });
  },
  getCurrentWeather: async (latitude: number, longitude: number) => {
    return api.get("/api/weather/current", {
      params: { latitude, longitude },
    });
  },
  geocodeLocation: async (location: string) => {
    return api.get("/api/weather/geocode", {
      params: { location },
    });
  },
};

// Locations endpoints
export const locationsApi = {
  create: async (name: string, latitude: number, longitude: number) => {
    return api.post("/api/locations", { name, latitude, longitude });
  },
  getAll: async () => {
    return api.get("/api/locations");
  },
  getOne: async (id: string) => {
    return api.get(`/api/locations/${id}`);
  },
  update: async (
    id: string,
    name: string,
    latitude: number,
    longitude: number,
  ) => {
    return api.patch(`/api/locations/${id}`, { name, latitude, longitude });
  },
  delete: async (id: string) => {
    return api.delete(`/api/locations/${id}`);
  },
  setDefault: async (id: string) => {
    return api.patch(`/api/locations/${id}/default`);
  },
  getDefault: async () => {
    return api.get("/api/locations/default/location");
  },
};

export default api;
