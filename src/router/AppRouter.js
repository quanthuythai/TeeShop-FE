import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import VerifyRegister from '../pages/Auth/VerifyRegister';
import Button from '../components/Button';
import { logoutApi } from '../api/auth';
import { useToast } from '../contexts/ToastContext';

const LogoutButton = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();

  const handleLogout = async () => {
    try {
      await logoutApi();
      try {
        localStorage.removeItem('userRole');
      } catch {}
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

const Home = () => (
  <div style={{ padding: 20 }}>
    Home page (placeholder)
    <LogoutButton />
  </div>
);

const AdminDashboard = () => (
  <div style={{ padding: 20 }}>
    Admin Dashboard (placeholder)
    <LogoutButton />
  </div>
);

function getStoredRole() {
  try {
    return localStorage.getItem('userRole') || '';
  } catch {
    return '';
  }
}

const RequireAdmin = ({ children }) => {
  const role = getStoredRole();
  if (role !== 'admin') return <Navigate to="/" replace />;
  return children;
};

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/auth/register/verify/:id" element={<VerifyRegister />} />
        <Route path="/admin/dashboard" element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
