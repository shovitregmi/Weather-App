'use client';

import { useWeatherStore } from '@/store/weatherStore';

export default function Alerts() {
  const { alerts } = useWeatherStore();

  if (!alerts || alerts.length === 0) {
    return null;
  }

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-[#F8FAFC] mb-6 flex items-center gap-2">
        <span className="text-3xl">🚨</span>
        Weather Alerts
      </h2>

      <div className="space-y-4">
        {alerts.map((alert, index) => {
          const startDate = new Date(alert.start * 1000);
          const endDate = new Date(alert.end * 1000);

          return (
            <div
              key={index}
              className="weather-card bg-gradient-to-r from-[#F87171]/20 to-[#DC2626]/20 border border-[#F87171]"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0 text-4xl">
                  ⚠️
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#F8FAFC] mb-2">
                    {alert.event}
                  </h3>

                  <p className="text-[#FCA5A5] mb-4">
                    {alert.description}
                  </p>

                  <div className="grid grid-cols-2 gap-6 text-sm">
                    <div>
                      <p className="text-[#F87171] text-xs uppercase tracking-wider">Start</p>
                      <p className="text-[#F8FAFC] font-semibold">
                        {startDate.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#F87171] text-xs uppercase tracking-wider">End</p>
                      <p className="text-[#F8FAFC] font-semibold">
                        {endDate.toLocaleString()}
                      </p>
                    </div>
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
