import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, ShieldAlert, Cpu } from 'lucide-react';

const CreateUser = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    username: '',
    password: '',
    role: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        navigate('/users');
      }
    } catch (err) {
      console.error(err);
      // Fallback
      navigate('/users');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in flex flex-col lg:flex-row gap-8">
      
      {/* Form Area */}
      <div className="flex-1">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white">User Provisioning</h1>
          <p className="text-[var(--text-muted)] mt-2">
            Register a new identity in the AI recruitment ecosystem with specific access tokens.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Profile Section */}
          <div>
            <h5 className="mb-4 text-[var(--primary-cyan)] font-bold flex items-center gap-2">
              <span className="mono bg-[var(--primary-cyan)] text-[#020617] px-2 py-0.5 rounded text-xs">01</span> Profile Information
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">Full Legal Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Muhammad Ali" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">Official Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="ali.m@nexus-ai.com.pk" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">Primary Contact</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+92 300 0000000" />
              </div>
            </div>
          </div>

          <hr className="border-[var(--glass-border)]" />

          {/* Access & Security */}
          <div>
            <h5 className="mb-4 text-[var(--primary-cyan)] font-bold flex items-center gap-2">
              <span className="mono bg-[var(--primary-cyan)] text-[#020617] px-2 py-0.5 rounded text-xs">02</span> Access & Security
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">System Username</label>
                <input type="text" name="username" value={formData.username} onChange={handleChange} placeholder="ali_m" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">Initial Password</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">Authority Role</label>
                <select name="role" value={formData.role} onChange={handleChange} required>
                  <option value="" disabled>Select Role</option>
                  <option value="ADMIN">System Administrator</option>
                  <option value="HR_MANAGER">HR Manager</option>
                  <option value="HR_STAFF">HR Staff</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
              <UserPlus className="w-5 h-5" /> Provision User Account
            </button>
            <button type="button" onClick={() => navigate('/users')} className="px-6 py-3 rounded-lg border border-[#475569] text-[var(--text-muted)] hover:bg-white/5 transition-colors font-bold uppercase text-sm tracking-wider">
              Cancel
            </button>
          </div>
        </form>
      </div>

      {/* Sidebar Info */}
      <div className="w-full lg:w-80 glass-card p-6 h-fit sticky top-24">
        <h6 className="uppercase font-bold text-xs text-[var(--primary-cyan)] mb-4 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4" /> Provisioning Guide
        </h6>
        <p className="text-sm text-[var(--text-muted)] mb-6">
          User roles determine the complexity of AI models the user can access and their authority over the ledger.
        </p>

        <div className="space-y-3">
          <div className="bg-purple-500/10 border border-purple-500/20 p-3 rounded-lg">
            <h6 className="text-white text-xs font-bold mb-1">ADMIN</h6>
            <p className="text-xs text-[var(--text-muted)]">Total control over system logs, API keys, and user hierarchy.</p>
          </div>
          <div className="bg-cyan-500/10 border border-cyan-500/20 p-3 rounded-lg">
            <h6 className="text-white text-xs font-bold mb-1">HR MANAGER</h6>
            <p className="text-xs text-[var(--text-muted)]">Can create job modules, provision staff accounts, and view final AI rankings.</p>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-lg">
            <h6 className="text-white text-xs font-bold mb-1">HR STAFF</h6>
            <p className="text-xs text-[var(--text-muted)]">Standard access to candidate sourcing and AI-driven screening reports.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default CreateUser;
