'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] border-t border-[#334155] mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="text-2xl">🌤️</div>
              <span className="text-lg font-bold text-[#F8FAFC]">WeatherApp</span>
            </div>
            <p className="text-[#94A3B8] text-sm">
              Real-time weather updates with WebSocket synchronization
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-[#F8FAFC] mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-[#F8FAFC] mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://openweathermap.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors"
                >
                  OpenWeatherMap API
                </a>
              </li>
              <li>
                <a
                  href="https://nextjs.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors"
                >
                  Next.js
                </a>
              </li>
            </ul>
          </div>

          {/* Weather Info */}
          <div>
            <h3 className="font-semibold text-[#F8FAFC] mb-4">Weather Icons</h3>
            <div className="grid grid-cols-4 gap-2 text-2xl">
              <span title="Sunny">☀️</span>
              <span title="Cloudy">☁️</span>
              <span title="Rainy">🌧️</span>
              <span title="Snowy">❄️</span>
              <span title="Stormy">⛈️</span>
              <span title="Windy">💨</span>
              <span title="Humid">💧</span>
              <span title="Night">🌙</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#334155] pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#94A3B8] text-sm">
              © 2026 WeatherApp. Built with Next.js, NestJS & TypeScript.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors">
                Privacy
              </a>
              <a href="#" className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors">
                Terms
              </a>
              <a href="#" className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
