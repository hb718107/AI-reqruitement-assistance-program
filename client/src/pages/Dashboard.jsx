import React, { useState, useEffect } from 'react';
import { Users, Briefcase, Activity, ShieldCheck, Zap, Database, Server, Fingerprint } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 }
  }
};

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    jobs: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersRes, jobsRes] = await Promise.all([
          fetch('http://localhost:5000/api/users'),
          fetch('http://localhost:5000/api/jobs')
        ]);
        
        if (usersRes.ok && jobsRes.ok) {
          const users = await usersRes.json();
          const jobs = await jobsRes.json();
          setStats({ users: users.length, jobs: jobs.length });
        }
      } catch (err) {
        console.warn("Backend offline, using fallback dashboard data");
        setStats({ users: 3, jobs: 2 });
      }
    };
    
    fetchStats();
  }, []);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pt-4"
    >
      
      {/* Header Banner */}
      <motion.div variants={itemVariants} className="relative overflow-hidden glass-panel bg-gradient-to-r from-[#0f172a] to-[#030712] p-8 md:p-10 rounded-3xl border border-white/10 group">
        
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CgkJPHBhdGggZD0iTTU5LjUgMGwuNS41di0xTC0uNS0uNWgtMXYxbDU5LjUgNTloMXYtMW0wLTU5LjV2MWgtMmwtNTkgNTloLzJ2LTJoNTlsMTI1Ljk5LTExOS45OSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPgoJPC9zdmc+')] [mask-image:linear-gradient(to_bottom,white,transparent)] z-0" />
        
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[var(--primary-cyan)]/20 rounded-full blur-[80px]" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-mono tracking-widest uppercase mb-2">
              <ShieldCheck className="w-3.5 h-3.5" /> SECURE NODE ESTABLISHED
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">System Overview</h1>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Welcome back to the Nexus Control Panel. Real-time neural models are currently scanning candidate pools.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6">
        
        {/* Main Stat: Nodes */}
        <motion.div variants={itemVariants} className="lg:col-span-4 glass-panel bg-[#0f172a]/80 p-6 rounded-3xl border border-white/5 relative overflow-hidden group">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[var(--primary-cyan)] to-transparent opacity-30 group-hover:opacity-100 transition-opacity" />
          <div className="flex justify-between items-start mb-10">
            <div className="p-3 bg-black/40 rounded-xl border border-white/5"><Users className="w-6 h-6 text-[var(--primary-cyan)]" /></div>
            <span className="text-xs font-mono text-green-400 bg-green-400/10 px-2 py-1 rounded-full">+1 active today</span>
          </div>
          <div>
            <div className="text-5xl lg:text-6xl font-extrabold text-white mb-1 tracking-tighter">{stats.users}</div>
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mt-2">Total HR Nodes</h3>
          </div>
        </motion.div>

        {/* Main Stat: Roles */}
        <motion.div variants={itemVariants} className="lg:col-span-4 glass-panel bg-[#0f172a]/80 p-6 rounded-3xl border border-white/5 relative overflow-hidden group">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[var(--accent-purple)] to-transparent opacity-30 group-hover:opacity-100 transition-opacity" />
          <div className="flex justify-between items-start mb-10">
            <div className="p-3 bg-black/40 rounded-xl border border-white/5"><Briefcase className="w-6 h-6 text-[var(--accent-purple)]" /></div>
            <span className="text-xs font-mono text-amber-400 bg-amber-400/10 px-2 py-1 rounded-full">Recruitment active</span>
          </div>
          <div>
            <div className="text-5xl lg:text-6xl font-extrabold text-white mb-1 tracking-tighter">{stats.jobs}</div>
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mt-2">Open Roles</h3>
          </div>
        </motion.div>
        
        {/* Processing Load Widget */}
        <motion.div variants={itemVariants} className="lg:col-span-4 glass-panel bg-gradient-to-br from-indigo-900/40 to-black/40 p-6 rounded-3xl border border-indigo-500/20 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-indigo-500/20 rounded-full blur-[40px]" />
          
          <div className="flex justify-between items-center z-10">
             <div className="flex items-center gap-2">
               <Activity className="w-5 h-5 text-indigo-400" />
               <span className="text-xs font-semibold text-indigo-200 uppercase tracking-widest">AI Load</span>
             </div>
             <Zap className="w-4 h-4 text-amber-400" />
          </div>
          
          <div className="mt-8 z-10">
            <div className="flex items-baseline gap-1">
              <span className="text-6xl font-black text-white tracking-tighter">89</span>
              <span className="text-2xl text-indigo-400 font-bold">%</span>
            </div>
            
            <div className="w-full h-1.5 bg-black/50 rounded-full mt-4 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '89%' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-indigo-500 to-[var(--primary-cyan)]"
              />
            </div>
            <p className="text-xs text-indigo-200 mt-3 font-mono">ResNet-50 Analysis Cluster Active</p>
          </div>
        </motion.div>
        
        {/* System Terminal - Wide Widget */}
        <motion.div variants={itemVariants} className="lg:col-span-8 glass-panel bg-black/40 p-1 rounded-3xl border border-white/5 relative overflow-hidden">
          <div className="bg-[#0a0a0a] rounded-[22px] p-6 h-full flex flex-col font-mono text-sm relative">
             <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-300 font-semibold tracking-wider text-xs">REAL-TIME LOGS</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[var(--primary-cyan)] animate-pulse"></div>
                </div>
             </div>
             
             <div className="space-y-3 flex-1">
                <div className="flex items-start gap-3 text-slate-400">
                  <span className="text-green-500 shrink-0 mt-0.5">▶</span>
                  <span className="text-slate-500 shrink-0 w-20">08:42:15</span>
                  <span>CV Parser model initiated for 'Frontend Developer' role pool. Extracted 423 entities.</span>
                </div>
                <div className="flex items-start gap-3 text-slate-400">
                  <span className="text-amber-500 shrink-0 mt-0.5">▶</span>
                  <span className="text-slate-500 shrink-0 w-20">08:41:02</span>
                  <span><span className="text-amber-400/80">WARN:</span> Anomaly detected in Candidate ID-902 structural formatting. Flagging for manual review.</span>
                </div>
                <div className="flex items-start gap-3 text-slate-400 bg-white/[0.02] p-2 rounded -mx-2">
                  <span className="text-green-500 shrink-0 mt-0.5">▶</span>
                  <span className="text-slate-500 shrink-0 w-20">08:35:50</span>
                  <span className="text-white font-medium">Sentiment analysis model successfully generated applicant interview rankings. 12 matching profiles synced.</span>
                </div>
             </div>
          </div>
        </motion.div>

        {/* Security / System Info Widget */}
        <motion.div variants={itemVariants} className="lg:col-span-4 glass-panel bg-[#0f172a]/60 p-6 rounded-3xl border border-white/5">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
            <Server className="w-4 h-4 text-[var(--accent-purple)]" /> Server Status
          </h3>
          
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg"><Fingerprint className="w-4 h-4 text-green-400" /></div>
                <div>
                  <div className="text-sm font-semibold text-white">Auth Core</div>
                  <div className="text-xs text-slate-500 font-mono">auth.nexus.svc</div>
                </div>
              </div>
              <span className="text-xs font-mono text-green-400 border border-green-500/20 px-2 py-0.5 rounded">ONLINE</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[var(--primary-cyan)]/10 rounded-lg"><Activity className="w-4 h-4 text-[var(--primary-cyan)]" /></div>
                <div>
                  <div className="text-sm font-semibold text-white">Analysis Engine</div>
                  <div className="text-xs text-slate-500 font-mono">predict.nexus.svc</div>
                </div>
              </div>
              <span className="text-xs font-mono text-[var(--primary-cyan)] border border-[var(--primary-cyan)]/20 px-2 py-0.5 rounded">SYNCING</span>
            </div>

            <div className="flex items-center justify-between opacity-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-800 rounded-lg"><Database className="w-4 h-4 text-slate-400" /></div>
                <div>
                  <div className="text-sm font-semibold text-white">Cold Storage</div>
                  <div className="text-xs text-slate-500 font-mono">archive.nexus.svc</div>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-400 border border-slate-700 px-2 py-0.5 rounded">STANDBY</span>
            </div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default Dashboard;
