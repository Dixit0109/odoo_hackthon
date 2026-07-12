import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import SafetyDashboard from './pages/SafetyDashboard';
import FinanceDashboard from './pages/FinanceDashboard';
import Vehicles from './pages/Vehicles';
import Drivers from './pages/Drivers';
import Trips from './pages/Trips';

import Maintenance from './pages/Maintenance';
import Expenses from './pages/Expenses';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;
  return <Layout>{children}</Layout>;
};

const RoleRouter = () => {
  const { user } = useContext(AuthContext);
  if (user.role === 'Fleet Manager') return <Dashboard />;
  if (user.role === 'Safety Officer') return <SafetyDashboard />;
  if (user.role === 'Financial Analyst') return <FinanceDashboard />;
  if (user.role === 'Driver') return <Trips />;
  return <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/" element={<ProtectedRoute><RoleRouter /></ProtectedRoute>} />
        <Route path="/fleet" element={<ProtectedRoute allowedRoles={['Fleet Manager', 'Safety Officer']}><Vehicles /></ProtectedRoute>} />
        <Route path="/drivers" element={<ProtectedRoute allowedRoles={['Fleet Manager', 'Safety Officer']}><Drivers /></ProtectedRoute>} />
        <Route path="/trips" element={<ProtectedRoute allowedRoles={['Fleet Manager', 'Driver']}><Trips /></ProtectedRoute>} />
        
        <Route path="/maintenance" element={<ProtectedRoute allowedRoles={['Fleet Manager']}><Maintenance /></ProtectedRoute>} />
        <Route path="/expenses" element={<ProtectedRoute allowedRoles={['Fleet Manager', 'Financial Analyst', 'Driver']}><Expenses /></ProtectedRoute>} />
        <Route path="/analytics" element={<ProtectedRoute allowedRoles={['Fleet Manager', 'Financial Analyst']}><FinanceDashboard /></ProtectedRoute>} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
