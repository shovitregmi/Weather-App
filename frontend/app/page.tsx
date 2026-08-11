'use client';

import { useEffect } from 'react';
import { useWeatherStore } from '@/store/weatherStore';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { user } = useWeatherStore();
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token && user) {
      router.push('/dashboard');
    } else {
      router.push('/landing');
    }
  }, [user, router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4 animate-bounce">🌤️</div>
        <p className="text-[#94A3B8]">Loading...</p>
      </div>
    </div>
  );
}
