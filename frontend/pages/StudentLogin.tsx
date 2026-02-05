
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { backend } from '../services/mockBackend';
import { AuthState } from '../types';

interface Props {
  onNavigate: (page: string) => void;
  onAuth: (auth: AuthState) => void;
}

export const StudentLogin: React.FC<Props> = ({ onNavigate, onAuth }) => {
  const [regNo, setRegNo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = backend.loginStudent(regNo, password);
      onAuth(res);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('landing')} className="mb-6 p-2 rounded-full bg-slate-100">
        <ArrowLeft className="w-6 h-6 text-slate-600" />
      </button>

      <h2 className="text-2xl font-bold text-slate-800 mb-2">Student Login</h2>
      <p className="text-slate-500 mb-8">Access your dashboard</p>

      {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Registration Number</label>
          <input
            type="text"
            className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g. 2024CS001"
            value={regNo}
            onChange={(e) => setRegNo(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Password</label>
          <input
            type="password"
            className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg mt-4"
        >
          Login
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-slate-500 text-sm">Don't have an account?</p>
        <button
          onClick={() => onNavigate('student-register')}
          className="text-indigo-600 font-bold mt-2"
        >
          Register Now
        </button>
      </div>
    </div>
  );
};
