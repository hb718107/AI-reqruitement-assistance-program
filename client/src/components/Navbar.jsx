import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Cpu, Users, Briefcase, BarChart, LogOut, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Basic mock logout
    localStorage.removeItem('nexus_token');
    navigate('/');
  };

  return (
    <nav className="glass-panel sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b border-white/5 bg-[#0f172a]/40 backdrop-blur-xl">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <Cpu className="text-[var(--primary-cyan)] w-6 h-6" />
        <span className="font-extrabold text-xl tracking-tighter text-white">
          NEXUS AI
        </span>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--primary-cyan)] ${isActive ? 'text-[var(--primary-cyan)]' : 'text-slate-400'}`}
        >
          <BarChart className="w-4 h-4" /> Operations Control
        </NavLink>

        <div className="relative group cursor-pointer">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-[var(--primary-cyan)] transition-colors py-2">
            <Users className="w-4 h-4" /> Candidates <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
          </div>
          <div className="absolute top-full left-0 mt-2 w-48 glass-card border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 flex flex-col z-50">
            <span className="px-4 py-2 text-xs text-slate-500 font-mono tracking-wider opacity-50">NOT YET IMPLEMENTED</span>
            <div className="px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-[rgba(6,182,212,0.1)] cursor-not-allowed">Review Applications</div>
            <div className="px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-[rgba(6,182,212,0.1)] cursor-not-allowed">AI Rankings</div>
          </div>
        </div>

        <div className="relative group cursor-pointer">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-[var(--primary-cyan)] transition-colors py-2">
            <Briefcase className="w-4 h-4" /> Open Roles <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
          </div>
          <div className="absolute top-full left-0 mt-2 w-48 glass-card border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 flex flex-col z-50">
            <NavLink to="/jobs" className="px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-[rgba(6,182,212,0.1)] transition-colors block">Manage Postings</NavLink>
            <NavLink to="/jobs/new" className="px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-[rgba(6,182,212,0.1)] transition-colors block">Create New Role</NavLink>
          </div>
        </div>

        <div className="relative group cursor-pointer">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-[var(--primary-cyan)] transition-colors py-2">
            <Users className="w-4 h-4" /> Team Directory <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
          </div>
          <div className="absolute top-full left-0 mt-2 w-48 glass-card border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 flex flex-col z-50">
            <NavLink to="/users" className="px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-[rgba(6,182,212,0.1)] transition-colors block">Manage HR Staff</NavLink>
            <NavLink to="/users/new" className="px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-[rgba(6,182,212,0.1)] transition-colors block">Provision Account</NavLink>
          </div>
        </div>
      </div>

      {/* Action / Auth */}
      <div className="flex items-center gap-4">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-400 hover:text-white hover:bg-red-500/20 px-3 py-1.5 rounded border border-red-500/30 transition-all text-sm font-medium"
        >
          <LogOut className="w-4 h-4" /> Terminate
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
