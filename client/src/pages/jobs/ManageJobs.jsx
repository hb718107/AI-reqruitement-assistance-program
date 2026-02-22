import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, PlusCircle, Trash2, Edit, Link as LinkIcon } from 'lucide-react';

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/jobs');
      if (res.ok) {
        const data = await res.json();
        setJobs(data);
      }
    } catch (err) {
      console.error('Failed to fetch jobs', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to deactivate this role?')) return;
    
    try {
      await fetch(`http://localhost:5000/api/jobs/${id}`, { method: 'DELETE' });
      setJobs(jobs.filter(job => job.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8 border-b border-[var(--glass-border)] pb-6">
        <div>
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <Briefcase className="text-[var(--primary-cyan)]" /> Manage Pipeline
          </h1>
          <p className="text-[var(--text-muted)] mt-2 text-sm">Active career deployments and recruitment modules.</p>
        </div>
        <Link to="/jobs/new" className="btn-primary flex items-center gap-2">
          <PlusCircle className="w-4 h-4" /> Post New Role
        </Link>
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-cyan-400 animate-pulse">Establishing connection to Node...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#0b1224] text-[var(--primary-cyan)] uppercase text-xs tracking-wider font-bold">
                <tr>
                  <th className="p-4 rounded-tl-lg">ID</th>
                  <th className="p-4">Title</th>
                  <th className="p-4">Required Skills</th>
                  <th className="p-4">Experience / Ed.</th>
                  <th className="p-4">Link Token</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 rounded-tr-lg text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--glass-border)]">
                {jobs.map(job => (
                  <tr key={job.id} className="hover:bg-[rgba(6,182,212,0.05)] transition-colors group">
                    <td className="p-4 font-mono text-[var(--text-muted)]">#{job.id}</td>
                    <td className="p-4 font-bold text-white max-w-[200px] truncate" title={job.description}>
                      {job.title}
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {job.required_skills?.map((skill, i) => (
                          <span key={i} className="text-xs bg-[cyan]/10 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 text-[var(--text-muted)] text-xs">
                      <div>{job.min_experience}</div>
                      <div className="text-gray-500">{job.education_level}</div>
                    </td>
                    <td className="p-4">
                      <span className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 cursor-pointer text-xs font-mono">
                        <LinkIcon className="w-3 h-3" /> {job.job_link_token}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`text-xs px-2 py-1 rounded font-bold ${job.status === 'OPEN' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {job.status}
                      </span>
                    </td>
                    <td className="p-4 text-right opacity-50 group-hover:opacity-100 transition-opacity flex justify-end gap-2">
                      <Link to={`/jobs/edit/${job.id}`} className="p-1.5 bg-[#1e293b] rounded border border-gray-600 hover:bg-cyan-500 hover:text-black transition-colors block">
                        <Edit className="w-4 h-4" />
                      </Link>
                      <button onClick={() => handleDelete(job.id)} className="p-1.5 bg-[#1e293b] rounded border border-gray-600 hover:bg-red-500 hover:text-white transition-colors block">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {jobs.length === 0 && (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-[var(--text-muted)]">No active roles found. Deploy a new module.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageJobs;
