'use client';

import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A]">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="space-y-6 mb-16">
          <h1 className="text-5xl md:text-6xl font-bold">
            <span className="bg-gradient-to-r from-[#60A5FA] to-[#22D3EE] bg-clip-text text-transparent">
              About WeatherApp
            </span>
          </h1>
          <p className="text-xl text-[#94A3B8] max-w-3xl">
            A modern, real-time weather application built with cutting-edge web technologies to bring you the most accurate weather information when you need it.
          </p>
        </div>

        {/* Mission Section */}
        <div className="weather-card mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-[#F8FAFC]">Our Mission</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                To provide users with real-time, accurate weather information with an intuitive interface and seamless synchronization across all devices.
              </p>
              <p className="text-[#94A3B8] leading-relaxed">
                We believe weather information should be accessible, reliable, and delivered instantly. Our platform leverages WebSocket technology to bring you live updates as weather conditions change.
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-[#F8FAFC]">Why Choose Us?</h2>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-[#22D3EE] text-xl">✓</span>
                  <span className="text-[#94A3B8]">Real-time WebSocket updates</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#22D3EE] text-xl">✓</span>
                  <span className="text-[#94A3B8]">Multi-location support</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#22D3EE] text-xl">✓</span>
                  <span className="text-[#94A3B8]">Severe weather alerts</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#22D3EE] text-xl">✓</span>
                  <span className="text-[#94A3B8]">Air quality data</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#F8FAFC] mb-8">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Frontend */}
            <div className="weather-card">
              <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4">Frontend</h3>
              <ul className="space-y-2 text-sm text-[#94A3B8]">
                <li>⚛️ React 18</li>
                <li>▲ Next.js 14</li>
                <li>🔷 TypeScript</li>
                <li>🎨 Tailwind CSS</li>
                <li>🔌 Socket.IO Client</li>
              </ul>
            </div>

            {/* Backend */}
            <div className="weather-card">
              <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4">Backend</h3>
              <ul className="space-y-2 text-sm text-[#94A3B8]">
                <li>🦁 NestJS</li>
                <li>🚀 Express.js</li>
                <li>🔷 TypeScript</li>
                <li>🔌 Socket.IO</li>
                <li>🛡️ Passport.js</li>
              </ul>
            </div>

            {/* Database */}
            <div className="weather-card">
              <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4">Database</h3>
              <ul className="space-y-2 text-sm text-[#94A3B8]">
                <li>🐘 PostgreSQL</li>
                <li>📊 TypeORM</li>
                <li>🔐 UUID Primary Keys</li>
                <li>🔗 Foreign Keys</li>
              </ul>
            </div>

            {/* APIs & Services */}
            <div className="weather-card">
              <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4">APIs & Services</h3>
              <ul className="space-y-2 text-sm text-[#94A3B8]">
                <li>🌍 OpenWeatherMap</li>
                <li>🔑 JWT Authentication</li>
                <li>📍 Geolocation API</li>
                <li>🔄 RESTful APIs</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#F8FAFC] mb-8">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="weather-card">
              <div className="text-4xl mb-4">🌡️</div>
              <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2">Current Weather</h3>
              <p className="text-[#94A3B8]">Real-time temperature, humidity, wind speed, UV index, and air quality data.</p>
            </div>
            <div className="weather-card">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2">8-Day Forecast</h3>
              <p className="text-[#94A3B8]">Detailed daily forecasts with high/low temperatures and precipitation chances.</p>
            </div>
            <div className="weather-card">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2">Hourly Updates</h3>
              <p className="text-[#94A3B8]">24-hour forecast with weather conditions updated every 60 seconds.</p>
            </div>
            <div className="weather-card">
              <div className="text-4xl mb-4">🚨</div>
              <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2">Weather Alerts</h3>
              <p className="text-[#94A3B8]">Immediate notifications for severe weather warnings and alerts.</p>
            </div>
            <div className="weather-card">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2">Multi-Location</h3>
              <p className="text-[#94A3B8]">Save unlimited locations and switch between them instantly.</p>
            </div>
            <div className="weather-card">
              <div className="text-4xl mb-4">🔄</div>
              <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2">Sync Across Devices</h3>
              <p className="text-[#94A3B8]">WebSocket synchronization keeps all your devices in perfect sync.</p>
            </div>
          </div>
        </div>

        {/* Data Privacy */}
        <div className="weather-card mb-12">
          <h2 className="text-2xl font-bold text-[#F8FAFC] mb-4">Data & Privacy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-[#60A5FA] mb-2">🔐 Secure</h3>
              <p className="text-[#94A3B8] text-sm">All data encrypted with JWT tokens and secure authentication</p>
            </div>
            <div>
              <h3 className="font-semibold text-[#22D3EE] mb-2">🛡️ Protected</h3>
              <p className="text-[#94A3B8] text-sm">Password hashing with bcryptjs and secure PostgreSQL storage</p>
            </div>
            <div>
              <h3 className="font-semibold text-[#06B6D4] mb-2">✅ Compliant</h3>
              <p className="text-[#94A3B8] text-sm">CORS enabled and compliant with web security best practices</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-[#F8FAFC] mb-2">Ready to Get Started?</h2>
            <p className="text-[#94A3B8]">Join thousands of users tracking their local weather in real-time</p>
          </div>
          <Link href="/landing" className="btn-primary inline-block">
            Get Started Free
          </Link>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-[#334155] mt-16">
        <div className="text-center text-sm text-[#94A3B8]">
          <p>© 2026 WeatherApp. Built with ❤️ using Next.js, NestJS & TypeScript</p>
        </div>
      </div>
    </div>
  );
}
