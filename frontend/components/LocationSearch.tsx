'use client';

import { useState } from 'react';
import { useWeatherStore } from '@/store/weatherStore';
import { weatherApi, locationsApi } from '@/lib/api';
import { subscribeToWeather } from '@/lib/socket';

export default function LocationSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const { setCurrentLocation, setWeatherData, setLoading, locations, setLocations } = useWeatherStore();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      setIsSearching(true);
      const response = await weatherApi.geocodeLocation(searchQuery);

      if (response.data) {
        const { lat, lon, name } = response.data;
        setCurrentLocation(lat, lon);

        // Save location
        try {
          await locationsApi.create(name, lat, lon);
          const updatedLocations = await locationsApi.getAll();
          setLocations(updatedLocations.data);
        } catch (err) {
          console.error('Failed to save location');
        }

        // Fetch weather for new location
        setLoading(true);
        const weatherResponse = await weatherApi.getFullWeather(lat, lon);
        setWeatherData(weatherResponse.data);

        // Subscribe to real-time updates
        subscribeToWeather(lat, lon, 60000);

        setSearchQuery('');
      }
    } catch (error) {
      console.error('Failed to search location:', error);
    } finally {
      setIsSearching(false);
      setLoading(false);
    }
  };

  const handleSelectLocation = async (location: any) => {
    setCurrentLocation(location.latitude, location.longitude);

    setLoading(true);
    try {
      const weatherResponse = await weatherApi.getFullWeather(
        location.latitude,
        location.longitude,
      );
      setWeatherData(weatherResponse.data);
      subscribeToWeather(location.latitude, location.longitude, 60000);
    } catch (error) {
      console.error('Failed to fetch weather:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <form onSubmit={handleSearch} className="weather-card">
        <div className="flex gap-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for a city..."
            className="input-field flex-1"
          />
          <button
            type="submit"
            disabled={isSearching}
            className="btn-primary px-8 flex-shrink-0 disabled:opacity-50"
          >
            {isSearching ? '🔍 Searching...' : '🔍 Search'}
          </button>
        </div>
      </form>

      {/* Saved Locations */}
      {locations && locations.length > 0 && (
        <div className="weather-card">
          <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
            <span>📍</span>
            Saved Locations
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {locations.map((location) => (
              <button
                key={location.id}
                onClick={() => handleSelectLocation(location)}
                className="p-4 bg-[#334155] hover:bg-[#2563EB] border border-[#475569] hover:border-[#22D3EE] rounded-lg text-[#F8FAFC] text-center transition-all duration-200"
              >
                <p className="font-semibold text-sm">{location.name}</p>
                {location.isDefault && (
                  <p className="text-xs text-[#FBBF24] mt-2">⭐ Default</p>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
