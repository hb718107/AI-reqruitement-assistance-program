import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Activity, Target } from 'lucide-react';

const CreateJob = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    required_skills: '',
    min_experience: '',
    education_level: '',
    job_link_token: '',
    deadline: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Convert comma separated string to array for backend
      const payload = {
        ...formData,
        required_skills: formData.required_skills.split(',').map(s => s.trim()).filter(Boolean),
        created_by: 1 // hardcoded admin for mock
      };

      const res = await fetch('http://localhost:5000/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        navigate('/jobs');
      }
    } catch (err) {
      console.error(err);
      // Fallback navigation if backend is down
      navigate('/jobs'); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in max-w-5xl mx-auto">
      <div className="border-l-4 border-l-[var(--primary-cyan)] pl-5 mb-8">
        <h2 className="text-3xl font-extrabold uppercase tracking-tight">Create Job Module</h2>
        <p className="text-[var(--text-muted)] mt-2 text-sm">
          Initialize new recruitment parameters for the global talent ledger.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Core Info */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-6 text-xl font-bold text-[var(--accent-purple)]">
            <Target className="w-5 h-5" /> 1. Operational Parameters
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[var(--primary-cyan)] uppercase tracking-wider mb-2">Job Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Senior MERN Stack Developer" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-[var(--primary-cyan)] uppercase tracking-wider mb-2">Required Skill Matrix</label>
              <input type="text" name="required_skills" value={formData.required_skills} onChange={handleChange} placeholder="React, Node.js, Tailwind CSS (Comma separated)" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-[var(--primary-cyan)] uppercase tracking-wider mb-2">Experience Bracket</label>
              <input type="text" name="min_experience" value={formData.min_experience} onChange={handleChange} placeholder="e.g. 2-3 Years" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-[var(--primary-cyan)] uppercase tracking-wider mb-2">Education Level</label>
              <select name="education_level" value={formData.education_level} onChange={handleChange} required>
                <option value="" disabled>Select Minimum Education</option>
                <option value="High School">High School / Matric</option>
                <option value="Associate Degree">Associate Degree / Intermediate</option>
                <option value="Bachelor's Degree">Bachelor's Degree</option>
                <option value="Master's Degree">Master's Degree</option>
                <option value="PhD">PhD</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[var(--primary-cyan)] uppercase tracking-wider mb-2">Application Deadline</label>
              <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} required />
            </div>
          </div>
        </div>

        {/* Details & Routing */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-6 text-xl font-bold text-amber-400">
            <Briefcase className="w-5 h-5" /> 2. Module Details
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-[var(--primary-cyan)] uppercase tracking-wider mb-2">Full Job Description</label>
              <textarea 
                name="description" 
                value={formData.description} 
                onChange={handleChange} 
                rows="5"
                placeholder="Enter the full scope of responsibilities and mission objectives..." 
                required
              ></textarea>
            </div>
            <div>
              <label className="block text-xs font-bold text-[var(--primary-cyan)] uppercase tracking-wider mb-2">Routing Token (Unique URL Identifier)</label>
              <input type="text" name="job_link_token" value={formData.job_link_token} onChange={handleChange} placeholder="e.g. lhr-dev-001" required className="font-mono text-sm" />
              <p className="mt-2 text-xs text-gray-500">Candidates will apply via <code>nexus.ai/apply/{formData.job_link_token || '...'}</code></p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--glass-border)]">
          <div className="text-[var(--text-muted)] text-sm flex items-center gap-2">
             <Activity className="w-4 h-4 text-green-400" /> System Status: Ready for Broadcast
          </div>
          <div className="flex gap-4">
            <button type="button" onClick={() => navigate('/jobs')} className="px-6 py-3 rounded-lg border border-[#475569] text-[var(--text-muted)] hover:bg-white/5 transition-colors font-bold uppercase text-sm tracking-wider">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Deploying...' : 'Deploy Module'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateJob;
