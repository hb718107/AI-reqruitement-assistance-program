import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ManageJobs from './pages/jobs/ManageJobs';
import CreateJob from './pages/jobs/CreateJob';
import ManageUsers from './pages/users/ManageUsers';
import CreateUser from './pages/users/CreateUser';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* Protected Routes Wrapper (simulated for now) */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/jobs" element={<ManageJobs />} />
          <Route path="/jobs/new" element={<CreateJob />} />
          <Route path="/users" element={<ManageUsers />} />
          <Route path="/users/new" element={<CreateUser />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
