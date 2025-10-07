import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/auth';
import { useToast } from '../../../contexts/ToastContext';
import { logoutApi } from '../../../api/auth';
import './AdminLayout.css';

// SVG Icons for Sidebar
const DashboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>;
const ProductIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>;
const OrderIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg>;
const LogoutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>;
const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;


const AdminLayout = () => {
    const { user, logout } = useAuth();
    const { showSuccess, showError } = useToast();
    const navigate = useNavigate();
    const [isSidebarOpen, setSidebarOpen] = useState(true);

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

    const toggleSidebar = () => {
        setSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className={`admin-layout ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <h1 className="sidebar-logo">TeeShop</h1>
                    <button className="sidebar-toggle-desktop" onClick={toggleSidebar}>
                        {isSidebarOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </div>
                <nav className="admin-nav">
                    <NavLink to="/admin/dashboard" className="admin-nav-link">
                        <DashboardIcon />
                        <span>Dashboard</span>
                    </NavLink>
                    <NavLink to="/admin/products" className="admin-nav-link">
                        <ProductIcon />
                        <span>Sản phẩm</span>
                    </NavLink>
                    <NavLink to="/admin/orders" className="admin-nav-link">
                        <OrderIcon />
                        <span>Đơn hàng</span>
                    </NavLink>
                </nav>
                <div className="sidebar-footer">
                    <button onClick={handleLogout} className="admin-nav-link logout-button">
                        <LogoutIcon />
                        <span>Đăng xuất</span>
                    </button>
                </div>
            </aside>

            <div className="admin-main-content">
                <header className="admin-header">
                    <button className="sidebar-toggle-mobile" onClick={toggleSidebar}>
                        <MenuIcon />
                    </button>
                    <div className="header-user-info">
                        <span className="user-greeting">Xin chào, <strong>{user?.email || 'Admin'}</strong></span>
                        <div className="user-avatar">
                            {user?.email ? user.email.charAt(0).toUpperCase() : 'A'}
                        </div>
                    </div>
                </header>
                <main className="admin-page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
