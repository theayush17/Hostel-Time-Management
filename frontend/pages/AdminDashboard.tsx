
import React, { useState, useEffect } from 'react';
import { LogOut, Download, Filter, Calendar, Building } from 'lucide-react';
import { Admin, AttendanceRecord } from '../types';
import { backend } from '../services/mockBackend';

interface Props {
  user: Admin;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<Props> = ({ user, onLogout }) => {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [dateFilter, setDateFilter] = useState(new Date().toISOString().split('T')[0]);
  const [hostelFilter, setHostelFilter] = useState(user.hostelNo);

  useEffect(() => {
    loadRecords();
  }, [dateFilter, hostelFilter]);

  const loadRecords = () => {
    const data = backend.getAllAttendance(hostelFilter, dateFilter);
    setRecords(data);
  };

  const exportCSV = () => {
    const headers = ['Student Name', 'Reg No', 'Hostel', 'Date', 'OUT Time', 'IN Time'];
    const rows = records.map(r => [
      r.studentName,
      r.studentRegNo,
      r.hostelNo,
      r.date,
      r.outTime || 'N/A',
      r.inTime || 'N/A'
    ]);
    
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `Attendance_${dateFilter}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="bg-slate-900 text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold">Admin Panel</h2>
            <p className="text-slate-400 text-xs">Hostel: {user.hostelNo}</p>
          </div>
          <button onClick={onLogout} className="p-2 bg-slate-800 rounded-lg">
            <LogOut className="w-5 h-5 text-slate-300" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800 p-3 rounded-xl flex items-center">
            <Calendar className="w-4 h-4 text-indigo-400 mr-2" />
            <input
              type="date"
              className="bg-transparent border-none outline-none text-xs w-full text-white"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>
          <div className="bg-slate-800 p-3 rounded-xl flex items-center">
            <Building className="w-4 h-4 text-emerald-400 mr-2" />
            <input
              type="text"
              className="bg-transparent border-none outline-none text-xs w-full text-white"
              placeholder="Filter Hostel"
              value={hostelFilter}
              onChange={(e) => setHostelFilter(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="p-4 flex-1">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-700">Records ({records.length})</h3>
          <button
            onClick={exportCSV}
            className="flex items-center text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-2 rounded-lg"
          >
            <Download className="w-3 h-3 mr-1" />
            Export CSV
          </button>
        </div>

        <div className="space-y-3">
          {records.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm">
              No records found for this criteria.
            </div>
          ) : (
            records.map((record) => (
              <div key={record.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-slate-800">{record.studentName}</h4>
                    <p className="text-xs text-slate-400">{record.studentRegNo}</p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
                    {record.hostelNo}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-50">
                  <div className="text-center">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">OUT</p>
                    <p className="font-mono text-sm font-bold text-amber-600">{record.outTime || '--:--'}</p>
                  </div>
                  <div className="text-center border-l border-slate-50">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">IN</p>
                    <p className="font-mono text-sm font-bold text-emerald-600">{record.inTime || '--:--'}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
