'use client';

import { useState } from 'react';
import { useWeatherStore } from '@/store/weatherStore';
import { useRouter } from 'next/navigation';

export default function UserProfile() {
  const [showProfile, setShowProfile] = useState(false);
  const { user } = useWeatherStore();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    useWeatherStore.getState().setUser(null);
    useWeatherStore.getState().setToken('');
    router.push('/landing');
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowProfile(!showProfile)}
        className="px-4 py-2 bg-[#334155] hover:bg-[#475569] border border-[#475569] rounded-lg text-[#F8FAFC] font-semibold transition-all flex items-center gap-2"
      >
        <span>👤</span>
        <span className="hidden sm:inline">{user?.username || 'User'}</span>
      </button>

      {showProfile && (
        <div className="absolute right-0 mt-2 w-64 bg-[#1E293B] border border-[#334155] rounded-xl shadow-xl z-50">
          <div className="p-6 space-y-4">
            <div>
              <p className="text-xs text-[#94A3B8] uppercase tracking-wider">Username</p>
              <p className="font-semibold text-[#F8FAFC] mt-1">{user?.username}</p>
            </div>
            <div>
              <p className="text-xs text-[#94A3B8] uppercase tracking-wider">Email</p>
              <p className="font-semibold text-[#F8FAFC] text-sm mt-1 break-all">{user?.email}</p>
            </div>

            <div className="border-t border-[#334155] pt-4">
              <button
                onClick={handleLogout}
                className="w-full py-2 bg-[#F87171]/20 hover:bg-[#F87171]/30 border border-[#F87171] rounded-lg text-[#FCA5A5] font-semibold transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
