
import React, { useState, useEffect } from 'react';
import { LogOut, Scan, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Student, AttendanceRecord } from '../types';
import { backend } from '../services/mockBackend';

interface Props {
  user: Student;
  onLogout: () => void;
}

export const StudentDashboard: React.FC<Props> = ({ user, onLogout }) => {
  const [scanning, setScanning] = useState(false);
  const [stats, setStats] = useState<AttendanceRecord | undefined>();
  const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    refreshStats();
  }, []);

  const refreshStats = () => {
    const todayStats = backend.getTodayStats(user.regNo);
    setStats(todayStats);
  };

  const handleScan = () => {
    setScanning(true);
    // Simulate QR reading delay
    setTimeout(() => {
      try {
        const result = backend.scanQR(user);
        setMessage({ text: `Successfully marked ${result.type}: ${result.time}`, type: 'success' });
        refreshStats();
      } catch (err: any) {
        setMessage({ text: err.message, type: 'error' });
      } finally {
        setScanning(false);
      }
    }, 1500);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Hi, {user.name}</h2>
          <p className="text-slate-500 text-sm">{user.hostelNo} | Room {user.roomNo}</p>
        </div>
        <button onClick={onLogout} className="p-2 rounded-lg bg-slate-100 text-slate-600">
          <LogOut className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-md flex flex-col items-center text-center border border-slate-100 mb-8">
        <div className={`p-6 rounded-full mb-6 ${scanning ? 'bg-indigo-100 animate-pulse' : 'bg-slate-50'}`}>
          <Scan className={`w-12 h-12 ${scanning ? 'text-indigo-600' : 'text-slate-400'}`} />
        </div>
        <h3 className="text-lg font-bold text-slate-800 mb-2">Mark Attendance</h3>
        <p className="text-slate-500 text-sm mb-6">Scan the hostel QR code for entry/exit timing</p>
        
        <button
          onClick={handleScan}
          disabled={scanning || stats?.inTime !== null}
          className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg active:scale-95
            ${scanning ? 'bg-slate-200 text-slate-400' : 
              stats?.inTime ? 'bg-green-100 text-green-600' : 'bg-indigo-600 text-white'}`}
        >
          {scanning ? 'Reading...' : stats?.inTime ? 'Completed Today' : 'Scan QR'}
        </button>
      </div>

      {message && (
        <div className={`flex items-center p-4 rounded-xl mb-6 border ${
          message.type === 'success' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'
        }`}>
          {message.type === 'success' ? <CheckCircle className="w-5 h-5 mr-3" /> : <XCircle className="w-5 h-5 mr-3" />}
          <span className="text-sm font-medium">{message.text}</span>
        </div>
      )}

      <div className="space-y-4">
        <h4 className="font-bold text-slate-700">Today's Logs</h4>
        
        <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between">
          <div className="flex items-center">
            <div className="bg-amber-100 p-2 rounded-lg mr-4">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-700">OUT Timing</p>
              <p className="text-xs text-slate-400">{new Date().toDateString()}</p>
            </div>
          </div>
          <p className="font-mono text-indigo-600 font-bold">{stats?.outTime || '--:-- --'}</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between">
          <div className="flex items-center">
            <div className="bg-emerald-100 p-2 rounded-lg mr-4">
              <Clock className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-700">IN Timing</p>
              <p className="text-xs text-slate-400">{new Date().toDateString()}</p>
            </div>
          </div>
          <p className="font-mono text-indigo-600 font-bold">{stats?.inTime || '--:-- --'}</p>
        </div>
      </div>
    </div>
  );
};
