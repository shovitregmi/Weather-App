'use client';

import { useWeatherStore } from '@/store/weatherStore';

export default function HourlyForecast() {
  const { hourlyWeather } = useWeatherStore();

  if (!hourlyWeather || hourlyWeather.length === 0) {
    return (
      <div className="weather-card">
        <p className="text-[#94A3B8]">No hourly forecast available</p>
      </div>
    );
  }

  // Show next 24 hours
  const next24Hours = hourlyWeather.slice(0, 24);

  return (
    <div className="weather-card">
      <h2 className="text-2xl font-bold text-[#F8FAFC] mb-6 flex items-center gap-2">
        <span className="text-3xl">⏰</span>
        24-Hour Forecast
      </h2>

      <div className="overflow-x-auto pb-2">
        <div className="flex gap-3">
          {next24Hours.map((hour, index) => {
            const date = new Date(hour.dt * 1000);
            const timeString = date.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            });
            const isNow = index === 0;

            return (
              <div
                key={index}
                className={`flex-shrink-0 rounded-xl p-4 text-center min-w-max transition-all ${
                  isNow
                    ? 'bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] border border-[#60A5FA]'
                    : 'bg-[#334155] border border-[#475569] hover:border-[#22D3EE]'
                }`}
              >
                <p className={`text-xs font-semibold mb-2 ${
                  isNow ? 'text-[#F8FAFC]' : 'text-[#94A3B8]'
                }`}>
                  {isNow ? 'Now' : timeString}
                </p>
                <img
                  src={`https://openweathermap.org/img/wn/${hour.icon}@2x.png`}
                  alt="weather"
                  className="w-12 h-12 mx-auto mb-2"
                />
                <p className="font-bold text-lg text-[#F8FAFC] mb-1">
                  {Math.round(hour.temp)}°
                </p>
                <p className="text-xs text-[#94A3B8] capitalize mb-2">
                  {hour.description}
                </p>
                <div className="flex items-center justify-center gap-1 text-xs text-[#94A3B8]">
                  <span>💧</span>
                  <span>{hour.humidity}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
