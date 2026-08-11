'use client';

import { useState } from 'react';
import { useWeatherStore } from '@/store/weatherStore';
import { authApi } from '@/lib/api';

interface AuthComponentProps {
  onAuthSuccess: () => void;
}

export default function AuthComponent({ onAuthSuccess }: AuthComponentProps) {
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
        onAuthSuccess();
      } else {
        const response = await authApi.register(email, username, password);
        setUser(response.data);
        const loginResponse = await authApi.login(email, password);
        setToken(loginResponse.data.access_token);
        onAuthSuccess();
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[#F8FAFC] text-sm font-semibold mb-2">Email</label>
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
            <label className="block text-[#F8FAFC] text-sm font-semibold mb-2">Username</label>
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
          <label className="block text-[#F8FAFC] text-sm font-semibold mb-2">Password</label>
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
          className="btn-primary w-full disabled:opacity-50"
        >
          {isLoading ? 'Loading...' : isLogin ? 'Sign In' : 'Create Account'}
        </button>
      </form>

      <button
        onClick={() => {
          setIsLogin(!isLogin);
          setError('');
        }}
        className="w-full py-2 text-[#94A3B8] hover:text-[#60A5FA] text-sm transition-all font-medium"
      >
        {isLogin
          ? "Don't have an account? Create one"
          : 'Already have an account? Sign in'}
      </button>
    </div>
  );
}
