'use client';

import { useEffect, useState } from 'react';
import { useWeatherStore } from '@/store/weatherStore';
import { weatherApi } from '@/lib/api';
import { subscribeToWeather, initSocket } from '@/lib/socket';
import CurrentWeather from '@/components/CurrentWeather';
import HourlyForecast from '@/components/HourlyForecast';
import DailyForecast from '@/components/DailyForecast';
import Alerts from '@/components/Alerts';
import LocationSearch from '@/components/LocationSearch';
import UserProfile from '@/components/UserProfile';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const { user, currentLocation, isConnected, isLoading, error } = useWeatherStore();
  const [isReady, setIsReady] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/landing');
      return;
    }
    setIsReady(true);
    initSocket();
  }, [router]);

  useEffect(() => {
    // If authenticated and have location, subscribe to real-time updates
    if (isReady && currentLocation) {
      subscribeToWeather(
        currentLocation.latitude,
        currentLocation.longitude,
        60000, // Refresh every 60 seconds
      );
    }
  }, [isReady, currentLocation]);

  // Get user's location on mount
  useEffect(() => {
    if (isReady && !currentLocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          useWeatherStore.getState().setCurrentLocation(latitude, longitude);

          // Fetch initial weather data
          try {
            useWeatherStore.getState().setLoading(true);
            const response = await weatherApi.getFullWeather(latitude, longitude);
            useWeatherStore.getState().setWeatherData(response.data);
          } catch (err) {
            useWeatherStore.getState().setError('Failed to fetch weather data');
          } finally {
            useWeatherStore.getState().setLoading(false);
          }
        },
        () => {
          // Default to a location if geolocation fails
          useWeatherStore.getState().setCurrentLocation(27.7172, 85.3240); // Kathmandu
        },
      );
    }
  }, [isReady, currentLocation]);

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🌤️</div>
          <p className="text-[#94A3B8]">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-[#60A5FA] to-[#22D3EE] bg-clip-text text-transparent">
                Weather Dashboard
              </span>
            </h1>
            <p className="text-[#94A3B8] mt-2">Real-time weather data for {user?.username}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className={`status-indicator ${isConnected ? 'status-online' : 'status-offline'}`}>
              {isConnected ? '🟢 Live' : '🔴 Offline'}
            </div>
            <UserProfile />
          </div>
        </div>

        {/* Search and Locations */}
        <div className="mb-8">
          <LocationSearch />
        </div>

        {/* Error Message */}
        {error && (
          <div className="weather-card bg-[#F87171]/20 border border-[#F87171] mb-6">
            <p className="text-[#FCA5A5]">⚠️ {error}</p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="weather-card mb-6 text-center">
            <p className="text-[#F8FAFC] pulse-subtle">Loading weather data...</p>
          </div>
        )}

        {/* Main Content */}
        {currentLocation && !isLoading && (
          <>
            {/* Current Weather */}
            <div className="mb-8">
              <CurrentWeather />
            </div>

            {/* Alerts */}
            <Alerts />

            {/* Forecasts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
              <HourlyForecast />
              <DailyForecast />
            </div>
          </>
        )}

        {/* Empty State */}
        {!currentLocation && !isLoading && (
          <div className="weather-card text-center py-16">
            <div className="text-6xl mb-4">📍</div>
            <h2 className="text-2xl font-bold text-[#F8FAFC] mb-2">Enable Location Access</h2>
            <p className="text-[#94A3B8]">Please enable location access to see weather for your area</p>
          </div>
        )}
      </div>
    </div>
  );
}
