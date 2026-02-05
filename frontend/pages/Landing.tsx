
import React from 'react';
import { User, ShieldCheck } from 'lucide-react';

interface LandingProps {
  onNavigate: (page: string) => void;
}

export const Landing: React.FC<LandingProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-indigo-600">
      <div className="text-center mb-12">
        <div className="bg-white/20 p-4 rounded-2xl inline-block mb-4">
          <ShieldCheck className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Hostel Pro</h1>
        <p className="text-indigo-100 opacity-80">Smart Attendance System</p>
      </div>

      <div className="w-full space-y-4 max-w-sm">
        <button
          onClick={() => onNavigate('student-login')}
          className="w-full bg-white text-indigo-600 font-bold py-4 px-6 rounded-xl flex items-center justify-center shadow-lg active:scale-95 transition-transform"
        >
          <User className="mr-3 w-5 h-5" />
          Student Portal
        </button>
        
        <button
          onClick={() => onNavigate('admin-login')}
          className="w-full bg-indigo-500 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center border border-indigo-400 active:scale-95 transition-transform"
        >
          <ShieldCheck className="mr-3 w-5 h-5" />
          Admin Portal
        </button>
      </div>

      <p className="mt-auto text-indigo-200 text-sm opacity-60">
        © 2024 Hostel Management System
      </p>
    </div>
  );
};
