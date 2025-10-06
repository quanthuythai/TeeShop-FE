import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import VerifyRegister from '../pages/Auth/VerifyRegister';
import ForgotPassword from '../pages/Auth/ForgotPassword';
import VerifyForgotPassword from '../pages/Auth/VerifyForgotPassword';
import Home from '../pages/Home';
import AdminDashboard from '../pages/Admin/Dashboard';
import Button from '../components/Button';
import { logoutApi } from '../api/auth';
import { useToast } from '../contexts/ToastContext';
import { useAuth } from '../contexts/auth';

const LogoutButton = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutApi();
      logout();
      showSuccess('Đăng xuất thành công', { title: 'Success', duration: 2000 });
      navigate('/auth/login', { replace: true });
    } catch (e) {
      showError(e?.message || 'Đăng xuất thất bại', { title: 'Error' });
    }
  };

  return (
    <div style={{ marginTop: 16 }}>
      <Button variant="secondary" onClick={handleLogout}>Đăng xuất</Button>
    </div>
  );
};


const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return <div>Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }
  
  return children;
};

const RequireAdmin = ({ children }) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return <div>Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }
  
  // Check if user is admin
  const roles = (user && user.roles) || [];
  const isAdmin = Array.isArray(roles) && roles.some(r => 
    String(r).toLowerCase() === 'admin' || 
    (r && r.name && String(r.name).toLowerCase() === 'admin')
  );
  
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/auth/register/verify/:id" element={<VerifyRegister />} />
        <Route path="/auth/forgot-password" element={<ForgotPassword />} />
        <Route path="/auth/forgot-password/verify/:token" element={<VerifyForgotPassword />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/admin/dashboard" element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
