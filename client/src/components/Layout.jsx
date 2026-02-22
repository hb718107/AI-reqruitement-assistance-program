import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#030712] font-inter text-slate-300 relative flex flex-col">
      {/* Global Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--primary-cyan)]/5 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--accent-purple)]/5 blur-[120px] pointer-events-none" />
      
      <Navbar />
      
      <main className="flex-1 w-full max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8 z-10 relative">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
