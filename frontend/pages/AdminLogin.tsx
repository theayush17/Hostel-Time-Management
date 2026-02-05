
import React, { useState } from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import { backend } from '../services/mockBackend';
import { AuthState } from '../types';

interface Props {
  onNavigate: (page: string) => void;
  onAuth: (auth: AuthState) => void;
}

export const AdminLogin: React.FC<Props> = ({ onNavigate, onAuth }) => {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = backend.loginAdmin(id, password);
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

      <div className="bg-slate-900 rounded-3xl p-6 text-white mb-8">
        <Shield className="w-10 h-10 text-indigo-400 mb-4" />
        <h2 className="text-2xl font-bold">Admin Access</h2>
        <p className="text-slate-400 text-sm">Superintendent Credentials</p>
      </div>

      {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Admin ID</label>
          <input
            type="text"
            className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-slate-900"
            placeholder="Superintendent ID"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Password</label>
          <input
            type="password"
            className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-slate-900"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl shadow-lg mt-4"
        >
          Authenticate
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-slate-500 text-sm">New Superintendent?</p>
        <button
          onClick={() => onNavigate('admin-register')}
          className="text-slate-900 font-bold mt-2"
        >
          Register ID
        </button>
      </div>
    </div>
  );
};
