
import React, { useState, useEffect } from 'react';
import { Landing } from './pages/Landing';
import { StudentRegister } from './pages/StudentRegister';
import { StudentLogin } from './pages/StudentLogin';
import { StudentDashboard } from './pages/StudentDashboard';
import { AdminRegister } from './pages/AdminRegister';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { UserRole, AuthState, Student, Admin } from './types';

const App: React.FC = () => {
  const [isMobile, setIsMobile] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [auth, setAuth] = useState<AuthState>({ user: null, token: null });

  // Mobile Device Detection
  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
      const isMobileAgent = /android|iphone|ipad|ipod|windows phone/i.test(userAgent.toLowerCase());
      const isNarrowScreen = window.innerWidth <= 768;
      setIsMobile(isMobileAgent || isNarrowScreen);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Fix: Handle Protected Route Redirects using useEffect instead of direct calls in render
  useEffect(() => {
    if (currentPage === 'student-dashboard' && auth.user?.role !== UserRole.STUDENT) {
      setCurrentPage('student-login');
    }
    if (currentPage === 'admin-dashboard' && auth.user?.role !== UserRole.ADMIN) {
      setCurrentPage('admin-login');
    }
  }, [currentPage, auth.user]);

  if (!isMobile) {
    return (
      <div className="fixed inset-0 bg-slate-900 text-white flex flex-col items-center justify-center p-8 text-center">
        <div className="bg-red-500/10 p-6 rounded-full mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold mb-4">Device Restricted</h1>
        <p className="text-slate-400 max-w-xs">
          Please open it in the mobile to have a perfect look
        </p>
      </div>
    );
  }

  const handleLogout = () => {
    setAuth({ user: null, token: null });
    setCurrentPage('landing');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <Landing onNavigate={setCurrentPage} />;
      case 'student-register':
        return <StudentRegister onNavigate={setCurrentPage} />;
      case 'student-login':
        return <StudentLogin onAuth={(res) => { setAuth(res); setCurrentPage('student-dashboard'); }} onNavigate={setCurrentPage} />;
      case 'student-dashboard':
        // Fix: Return null instead of calling setCurrentPage directly to avoid type mismatch and render side effects
        return auth.user?.role === UserRole.STUDENT ? 
          <StudentDashboard user={auth.user as Student} onLogout={handleLogout} /> : 
          null;
      case 'admin-register':
        return <AdminRegister onNavigate={setCurrentPage} />;
      case 'admin-login':
        return <AdminLogin onAuth={(res) => { setAuth(res); setCurrentPage('admin-dashboard'); }} onNavigate={setCurrentPage} />;
      case 'admin-dashboard':
        // Fix: Return null instead of calling setCurrentPage directly to avoid type mismatch and render side effects
        return auth.user?.role === UserRole.ADMIN ? 
          <AdminDashboard user={auth.user as Admin} onLogout={handleLogout} /> : 
          null;
      default:
        return <Landing onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {renderPage()}
    </div>
  );
};

export default App;
