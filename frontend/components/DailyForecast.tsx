'use client';

import { useWeatherStore } from '@/store/weatherStore';

export default function DailyForecast() {
  const { dailyWeather } = useWeatherStore();

  if (!dailyWeather || dailyWeather.length === 0) {
    return (
      <div className="weather-card">
        <p className="text-[#94A3B8]">No daily forecast available</p>
      </div>
    );
  }

  // Show next 8 days
  const nextDays = dailyWeather.slice(0, 8);

  return (
    <div className="weather-card">
      <h2 className="text-2xl font-bold text-[#F8FAFC] mb-6 flex items-center gap-2">
        <span className="text-3xl">📅</span>
        8-Day Forecast
      </h2>

      <div className="space-y-3">
        {nextDays.map((day, index) => {
          const date = new Date(day.dt * 1000);
          const dayName = date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          });
          const isToday = index === 0;

          return (
            <div
              key={index}
              className={`rounded-xl p-4 flex items-center justify-between transition-all ${
                isToday
                  ? 'bg-gradient-to-r from-[#2563EB]/20 to-[#1D4ED8]/20 border border-[#2563EB]'
                  : 'bg-[#334155] border border-[#475569] hover:border-[#22D3EE]'
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-24">
                  <p className={`font-semibold ${isToday ? 'text-[#60A5FA]' : 'text-[#F8FAFC]'}`}>
                    {isToday ? 'Today' : dayName}
                  </p>
                </div>

                <img
                  src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                  alt="weather"
                  className="w-10 h-10"
                />

                <div className="flex-1">
                  <p className="text-sm capitalize text-[#94A3B8]">
                    {day.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-right">
                <div>
                  <p className="text-xs text-[#94A3B8] uppercase tracking-wider">Rain</p>
                  <p className="font-semibold text-[#F8FAFC]">
                    {Math.round(day.pop * 100)}%
                  </p>
                </div>

                <div className="flex gap-4">
                  <div className="text-right">
                    <p className="text-xs text-[#94A3B8] uppercase tracking-wider">High</p>
                    <p className="font-bold text-[#F8FAFC]">
                      {Math.round(day.temp.max)}°
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#94A3B8] uppercase tracking-wider">Low</p>
                    <p className="font-bold text-[#64748B]">
                      {Math.round(day.temp.min)}°
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
