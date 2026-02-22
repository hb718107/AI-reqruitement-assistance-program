import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, UserPlus, Trash2, Edit } from 'lucide-react';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (err) {
      console.error('Failed to fetch users', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to revoke this user access?')) return;
    
    try {
      await fetch(`http://localhost:5000/api/users/${id}`, { method: 'DELETE' });
      setUsers(users.filter(user => user.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'ADMIN': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'HR_MANAGER': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';
      case 'HR_STAFF': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8 border-b border-[var(--glass-border)] pb-6">
        <div>
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <Users className="text-[var(--primary-cyan)]" /> Manage Users
          </h1>
          <p className="text-[var(--text-muted)] mt-2 text-sm">System Directory: Edit or revoke user access tokens.</p>
        </div>
        <Link to="/users/new" className="btn-primary flex items-center gap-2">
          <UserPlus className="w-4 h-4" /> Provision New User
        </Link>
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-cyan-400 animate-pulse">Scanning Neural Ledger...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#0b1224] text-[var(--primary-cyan)] uppercase text-xs tracking-wider font-bold">
                <tr>
                  <th className="p-4 rounded-tl-lg">ID</th>
                  <th className="p-4">Full Identity</th>
                  <th className="p-4">Email Endpoint</th>
                  <th className="p-4">Access Role</th>
                  <th className="p-4">Created</th>
                  <th className="p-4 rounded-tr-lg text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--glass-border)]">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-[rgba(6,182,212,0.05)] transition-colors group">
                    <td className="p-4 font-mono text-[var(--text-muted)]">#{user.id}</td>
                    <td className="p-4 font-bold text-white">{user.name}</td>
                    <td className="p-4 text-[var(--text-muted)]">{user.email}</td>
                    <td className="p-4">
                      <span className={`text-xs px-2 py-1 rounded border font-bold ${getRoleBadgeColor(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4 text-[var(--text-muted)] text-xs font-mono">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right opacity-50 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 bg-[#1e293b] rounded border border-gray-600 hover:bg-cyan-500 hover:text-black mr-2 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(user.id)} className="p-1.5 bg-[#1e293b] rounded border border-gray-600 hover:bg-red-500 hover:text-white transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-[var(--text-muted)]">No users found. Directory empty.</td>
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

export default ManageUsers;
