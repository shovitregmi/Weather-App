'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useWeatherStore } from '@/store/weatherStore';
import { authApi } from '@/lib/api';

export default function Landing() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { setUser, setToken } = useWeatherStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isLogin) {
        const response = await authApi.login(email, password);
        setUser(response.data.user);
        setToken(response.data.access_token);
        window.location.href = '/dashboard';
      } else {
        const response = await authApi.register(email, username, password);
        setUser(response.data);
        const loginResponse = await authApi.login(email, password);
        setToken(loginResponse.data.access_token);
        window.location.href = '/dashboard';
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A]">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-6xl">🌤️</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="bg-gradient-to-r from-[#60A5FA] via-[#22D3EE] to-[#06B6D4] bg-clip-text text-transparent">
                  Weather at Your
                </span>
                <br />
                <span className="bg-gradient-to-r from-[#06B6D4] via-[#22D3EE] to-[#60A5FA] bg-clip-text text-transparent">
                  Fingertips
                </span>
              </h1>
              <p className="text-xl text-[#94A3B8] max-w-lg">
                Real-time weather updates, hourly forecasts, and weather alerts delivered instantly via WebSocket synchronization.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                <p className="text-[#F8FAFC]">Real-time updates every 60 seconds</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">📍</span>
                <p className="text-[#F8FAFC]">Save unlimited locations</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🚨</span>
                <p className="text-[#F8FAFC]">Get severe weather alerts</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">📊</span>
                <p className="text-[#F8FAFC]">8-day forecasts & hourly data</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🔐</span>
                <p className="text-[#F8FAFC]">Secure authentication & data sync</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={() => setIsLogin(false)}
                className="btn-primary"
              >
                Get Started Free
              </button>
              <Link href="/about" className="btn-secondary">
                Learn More
              </Link>
            </div>
          </div>

          {/* Right Side - Auth Form */}
          <div className="weather-card max-w-md mx-auto w-full">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#F8FAFC] mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-[#94A3B8]">
                {isLogin
                  ? 'Sign in to access your weather dashboard'
                  : 'Join thousands tracking their local weather'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#F8FAFC] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input-field"
                  placeholder="your@email.com"
                />
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-[#F8FAFC] mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required={!isLogin}
                    className="input-field"
                    placeholder="your-username"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-[#F8FAFC] mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="input-field"
                  placeholder="••••••••"
                />
              </div>

              {error && (
                <div className="p-3 bg-[#F87171]/20 border border-[#F87171] rounded-lg text-[#FCA5A5] text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full"
              >
                {isLoading ? 'Loading...' : isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-[#334155]">
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                }}
                className="w-full text-center text-[#94A3B8] hover:text-[#60A5FA] transition-colors text-sm"
              >
                {isLogin
                  ? "Don't have an account? Create one"
                  : 'Already have an account? Sign in'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 border-t border-[#334155]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-[#60A5FA] to-[#22D3EE] bg-clip-text text-transparent">
              500K+
            </div>
            <p className="text-[#94A3B8] mt-2">Active Users</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-[#22D3EE] to-[#06B6D4] bg-clip-text text-transparent">
              99.9%
            </div>
            <p className="text-[#94A3B8] mt-2">Uptime</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-[#06B6D4] to-[#60A5FA] bg-clip-text text-transparent">
              24/7
            </div>
            <p className="text-[#94A3B8] mt-2">Real-time Updates</p>
          </div>
        </div>
      </div>
    </div>
  );
}
