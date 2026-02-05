
import React, { useState } from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import { backend } from '../services/mockBackend';

interface Props {
  onNavigate: (page: string) => void;
}

export const AdminRegister: React.FC<Props> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    id: '',
    password: '',
    hostelNo: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!formData.id || !formData.password || !formData.hostelNo) throw new Error('All fields required');
      backend.registerAdmin(formData);
      onNavigate('admin-login');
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
        <h2 className="text-2xl font-bold">Admin Portal</h2>
        <p className="text-slate-400 text-sm">Superintendent Registration</p>
      </div>
      
      {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Superintendent ID</label>
          <input
            type="text"
            className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-slate-900"
            placeholder="Unique Admin ID"
            value={formData.id}
            onChange={(e) => setFormData({ ...formData, id: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Hostel Assigned</label>
          <input
            type="text"
            className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-slate-900"
            placeholder="e.g. Block-A"
            value={formData.hostelNo}
            onChange={(e) => setFormData({ ...formData, hostelNo: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Password</label>
          <input
            type="password"
            className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-slate-900"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl shadow-lg mt-4 active:scale-95 transition-transform"
        >
          Register as Admin
        </button>
      </form>
    </div>
  );
};
