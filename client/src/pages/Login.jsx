import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cpu, User, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Typewriter from '../components/Typewriter';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem('nexus_token', data.token);
        localStorage.setItem('nexus_user', JSON.stringify(data));
        navigate('/dashboard');
      } else {
        setError(data.message || 'Authentication failed');
      }
    } catch (err) {
      console.warn("Backend not detected. Falling back to dummy auth.", err);
      const validAdmins = ['hussainadmin', 'moeedadmin', 'hassanadmin'];
      if (validAdmins.includes(email) && password === 'admin') {
        localStorage.setItem('nexus_token', 'fallback-mock-token');
        navigate('/dashboard');
      } else {
        setError('Server offline: Invalid fallback credentials');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center p-6 relative overflow-hidden font-inter">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--primary-cyan)]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--accent-purple)]/10 blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl w-full flex flex-col md:flex-row relative z-10"
      >
        {/* Book Card Simulation Container */}
        <div className="flex w-full rounded-2xl shadow-2xl overflow-hidden glass-panel border border-white/5 bg-[#0f172a]/60 backdrop-blur-xl">
          
          {/* Left Panel - "Book Cover" side */}
          <div className="w-full md:w-5/12 p-10 flex flex-col justify-between relative bg-gradient-to-br from-[#082f49]/40 to-transparent border-r border-white/5">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--primary-cyan)] to-[var(--accent-purple)] opacity-50"></div>
            
            <div className="flex items-center gap-2 mb-12">
              <div className="p-2 rounded-lg bg-black/30 border border-white/5">
                <Cpu className="text-[var(--primary-cyan)] w-6 h-6" />
              </div>
              <span className="font-bold text-xl tracking-wide text-white">NEXUS AI</span>
            </div>
            
            <div className="mb-12">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--primary-cyan)]/10 border border-[var(--primary-cyan)]/20 text-[var(--primary-cyan)] text-xs font-medium mb-6"
              >
                <Sparkles className="w-3 h-3" /> System v2.0 Online
              </motion.div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-[1.1] tracking-tight text-white">
                Intelligence for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary-cyan)] to-[var(--accent-purple)]">
                  <Typewriter text="Recruitment." delay={100} />
                </span>
              </h1>
              
              <p className="text-slate-400 mt-6 leading-relaxed text-sm max-w-sm">
                Next-generation talent acquisition fueled by neural networks. Securely authenticate to access the recruitment ledger.
              </p>
            </div>
            
            <div className="flex items-center gap-3 text-xs text-slate-500 font-mono">
              <div className="h-[1px] w-8 bg-slate-700"></div>
              SECURE NODE ENCRYPTION
            </div>
          </div>

          {/* Right Panel - Login Form side */}
          <div className="w-full md:w-7/12 p-10 md:p-16 flex flex-col justify-center bg-black/20">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-1">Welcome Back</h2>
              <p className="text-slate-400 text-sm">Log in to your administrative node to continue.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm flex items-start gap-3"
                >
                  <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" /> 
                  <p>{error}</p>
                </motion.div>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-widest pl-1">
                  Username
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors group-focus-within:text-[var(--primary-cyan)] text-slate-500">
                    <User className="h-4 w-4" />
                  </div>
                  <input 
                    type="text" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-11 block w-full bg-black/40 border border-slate-700/50 rounded-xl py-3.5 text-white focus:border-[var(--primary-cyan)] focus:ring-1 focus:ring-[var(--primary-cyan)] transition-all outline-none text-sm shadow-inner" 
                    placeholder="Enter system username" 
                    required 
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center pl-1">
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-widest">
                    Access Token
                  </label>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors group-focus-within:text-[var(--primary-cyan)] text-slate-500">
                    <ShieldAlert className="h-4 w-4" />
                  </div>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-11 block w-full bg-black/40 border border-slate-700/50 rounded-xl py-3.5 text-white focus:border-[var(--primary-cyan)] focus:ring-1 focus:ring-[var(--primary-cyan)] transition-all outline-none text-sm shadow-inner" 
                    placeholder="••••••••" 
                    required 
                  />
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.01, translateY: -1 }}
                whileTap={{ scale: 0.99 }}
                type="submit" 
                disabled={loading}
                className="w-full bg-gradient-to-r from-[var(--primary-cyan)] to-[#0ea5e9] hover:from-[#06b6d4] hover:to-[#0284c7] text-black font-bold mt-8 py-3.5 rounded-xl transition-all shadow-lg shadow-[var(--primary-cyan)]/20 flex items-center justify-center gap-2 group border border-white/10"
              >
                {loading ? 'Authenticating...' : (
                  <>
                    Initialize Session <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/5 text-center flex flex-col gap-2">
              <p className="text-xs text-slate-500">
                <span className="font-semibold text-slate-300">Developer Bypass:</span> hussainadmin / moeedadmin / hassanadmin
              </p>
              <p className="text-xs text-slate-500">Password: admin</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
