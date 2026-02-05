
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { backend } from '../services/mockBackend';

interface Props {
  onNavigate: (page: string) => void;
}

export const StudentRegister: React.FC<Props> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    regNo: '',
    password: '',
    name: '',
    hostelNo: '',
    roomNo: '',
    year: '1st',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!formData.regNo || !formData.password || !formData.name) throw new Error('All fields required');
      backend.registerStudent(formData);
      onNavigate('student-login');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('landing')} className="mb-6 p-2 rounded-full bg-slate-100">
        <ArrowLeft className="w-6 h-6 text-slate-600" />
      </button>
      
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Student Registration</h2>
      
      {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Registration Number</label>
          <input
            type="text"
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="e.g. 2024CS001"
            value={formData.regNo}
            onChange={(e) => setFormData({ ...formData, regNo: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Full Name</label>
          <input
            type="text"
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Your full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Hostel No.</label>
            <input
              type="text"
              className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="Hostel #"
              value={formData.hostelNo}
              onChange={(e) => setFormData({ ...formData, hostelNo: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Room No.</label>
            <input
              type="text"
              className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="Room #"
              value={formData.roomNo}
              onChange={(e) => setFormData({ ...formData, roomNo: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Current Year</label>
          <select
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={formData.year}
            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
          >
            <option>1st</option>
            <option>2nd</option>
            <option>3rd</option>
            <option>4th</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Password</label>
          <input
            type="password"
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg mt-4 active:scale-95 transition-transform"
        >
          Create Account
        </button>
      </form>
    </div>
  );
};
