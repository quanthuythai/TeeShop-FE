import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/Button';
import { logoutApi } from '../../../api/auth';
import { useToast } from '../../../contexts/ToastContext';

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

const AdminDashboard = () => (
  <div style={{ padding: 20 }}>
    <h1>Admin Dashboard</h1>
    <p>Chào mừng Admin đến với bảng điều khiển!</p>
    <LogoutButton />
  </div>
);

export default AdminDashboard;
