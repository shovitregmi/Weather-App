'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useWeatherStore } from '@/store/weatherStore';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useWeatherStore();

  return (
    <header className="bg-[#0F172A] border-b border-[#334155] backdrop-blur-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="text-3xl">🌤️</div>
            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-[#60A5FA] to-[#22D3EE] bg-clip-text text-transparent group-hover:from-[#22D3EE] group-hover:to-[#60A5FA] transition-all">
              WeatherApp
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {!user && (
              <>
                <Link href="/" className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">
                  Home
                </Link>
                <Link href="/about" className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">
                  About
                </Link>
              </>
            )}
            {user && (
              <>
                <Link href="/dashboard" className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">
                  Dashboard
                </Link>
                <Link href="/about" className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">
                  About
                </Link>
              </>
            )}
          </nav>

          {/* Auth Section */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-semibold text-[#F8FAFC]">{user.username}</p>
                  <p className="text-xs text-[#94A3B8]">{user.email}</p>
                </div>
                <Link href="/dashboard" className="btn-primary text-sm">
                  Dashboard
                </Link>
              </div>
            ) : (
              <Link href="/" className="btn-primary text-sm">
                Get Started
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#F8FAFC] text-2xl"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-2 text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] rounded-lg transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] rounded-lg transition-colors"
            >
              About
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
