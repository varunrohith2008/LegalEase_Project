import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import DetailPage from './pages/DetailPage';
import withAuth from './components/hoc/withAuth';
import { AuthProvider } from './context/AuthContext';

const ProtectedDashboard = withAuth(DashboardPage);
const ProtectedDetail = withAuth(DetailPage);

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<ProtectedDashboard />} />
        <Route path="/session/:sessionId/details" element={<ProtectedDetail />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
