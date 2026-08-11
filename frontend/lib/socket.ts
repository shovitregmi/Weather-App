import { io, Socket } from "socket.io-client";
import { useWeatherStore } from "@/store/weatherStore";

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

let socket: Socket | null = null;

/**
 * Initialize WebSocket connection
 */
export const initSocket = (): Socket => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      transports: ["websocket"],
    });

    socket.on("connect", () => {
      console.log("✅ Connected to WebSocket");
      useWeatherStore.getState().setConnected(true);
    });

    socket.on("disconnect", () => {
      console.log("❌ Disconnected from WebSocket");
      useWeatherStore.getState().setConnected(false);
    });

    socket.on("weather-update", (data) => {
      console.log("📡 Weather update received:", data);
      useWeatherStore.getState().setWeatherData(data);
    });

    socket.on("preferences-update", (data) => {
      console.log("📡 Preferences update received:", data);
      // Handle preference updates (e.g., temperature units change)
    });

    socket.on("weather-error", (error) => {
      console.error("Weather error:", error);
      useWeatherStore.getState().setError(error.message);
    });
  }

  return socket;
};

/**
 * Get existing socket instance or create new one
 */
export const getSocket = (): Socket => {
  if (!socket) {
    return initSocket();
  }
  return socket;
};

/**
 * Subscribe to real-time weather updates
 */
export const subscribeToWeather = (
  latitude: number,
  longitude: number,
  refreshInterval: number = 60000,
) => {
  const socket = getSocket();
  socket.emit("subscribe-weather", {
    latitude,
    longitude,
    refreshInterval,
  });
};

/**
 * Unsubscribe from weather updates
 */
export const unsubscribeFromWeather = () => {
  const socket = getSocket();
  socket.emit("unsubscribe-weather");
};

/**
 * Disconnect socket
 */
export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
