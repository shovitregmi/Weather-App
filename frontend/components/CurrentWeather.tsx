'use client';

import { useWeatherStore } from '@/store/weatherStore';

export default function CurrentWeather() {
  const { currentWeather, airQuality, timestamp } = useWeatherStore();

  if (!currentWeather) {
    return (
      <div className="weather-card text-center py-16">
        <p className="text-[#94A3B8]">No weather data available</p>
      </div>
    );
  }

  const getWeatherColor = (condition: string) => {
    if (condition.includes('clear') || condition.includes('sunny')) return '#FBBF24';
    if (condition.includes('cloud')) return '#60A5FA';
    if (condition.includes('rain')) return '#38BDF8';
    if (condition.includes('snow')) return '#BAE6FD';
    if (condition.includes('storm')) return '#818CF8';
    if (condition.includes('mist')) return '#CBD5E1';
    return '#22D3EE';
  };

  return (
    <div className="weather-card">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side - Main Temperature */}
        <div className="lg:col-span-1 flex flex-col justify-center items-center lg:items-start">
          <div className="flex items-start gap-6 mb-8 w-full">
            {/* Weather Icon */}
            <img
              src={`https://openweathermap.org/img/wn/${currentWeather.icon}@4x.png`}
              alt="weather"
              className="weather-icon"
            />
            <div className="flex-1">
              <div className="temperature">{Math.round(currentWeather.temp)}°</div>
              <p className="text-lg capitalize text-[#F8FAFC] mt-1">
                {currentWeather.description}
              </p>
              <p className="text-sm text-[#94A3B8] mt-1">
                Feels like {Math.round(currentWeather.feels_like)}°
              </p>
            </div>
          </div>

          {/* Last Updated */}
          {timestamp && (
            <p className="text-xs text-[#64748B]">
              Updated {new Date(timestamp).toLocaleTimeString()}
            </p>
          )}
        </div>

        {/* Right Side - Details Grid */}
        <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Humidity */}
          <div className="stat-box">
            <p className="text-[#94A3B8] text-xs uppercase tracking-wider mb-2">Humidity</p>
            <p className="text-3xl font-bold text-[#F8FAFC]">{currentWeather.humidity}%</p>
            <div className="mt-2 h-1 bg-[#475569] rounded-full">
              <div
                className="h-full bg-gradient-to-r from-[#38BDF8] to-[#22D3EE] rounded-full"
                style={{ width: `${currentWeather.humidity}%` }}
              ></div>
            </div>
          </div>

          {/* Wind Speed */}
          <div className="stat-box">
            <p className="text-[#94A3B8] text-xs uppercase tracking-wider mb-2">Wind Speed</p>
            <p className="text-3xl font-bold text-[#F8FAFC]">{currentWeather.wind_speed}</p>
            <p className="text-xs text-[#64748B] mt-1">m/s</p>
          </div>

          {/* Pressure */}
          <div className="stat-box">
            <p className="text-[#94A3B8] text-xs uppercase tracking-wider mb-2">Pressure</p>
            <p className="text-3xl font-bold text-[#F8FAFC]">{currentWeather.pressure}</p>
            <p className="text-xs text-[#64748B] mt-1">hPa</p>
          </div>

          {/* UV Index */}
          <div className="stat-box">
            <p className="text-[#94A3B8] text-xs uppercase tracking-wider mb-2">UV Index</p>
            <p className="text-3xl font-bold text-[#F8FAFC]">{Math.round(currentWeather.uvi)}</p>
            <div className="mt-2 flex gap-1">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full ${
                    i < currentWeather.uvi
                      ? 'bg-gradient-to-r from-[#FBBF24] to-[#F87171]'
                      : 'bg-[#475569]'
                  }`}
                ></div>
              ))}
            </div>
          </div>

          {/* Air Quality */}
          {airQuality && (
            <>
              <div className="stat-box">
                <p className="text-[#94A3B8] text-xs uppercase tracking-wider mb-2">Air Quality</p>
                <p className="text-3xl font-bold text-[#F8FAFC]">{airQuality.aqi}</p>
                <p className="text-xs text-[#64748B] mt-1">AQI</p>
              </div>

              <div className="stat-box">
                <p className="text-[#94A3B8] text-xs uppercase tracking-wider mb-2">PM2.5</p>
                <p className="text-3xl font-bold text-[#F8FAFC]">{Math.round(airQuality.pm2_5)}</p>
                <p className="text-xs text-[#64748B] mt-1">μg/m³</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
