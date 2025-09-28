import React, { useState } from "react";
import "../../../styles/variables.css";
import "./Login.css";
import { useToast } from "../../../contexts/ToastContext";
import Button from "../../../components/Button";
import TextField from "../../../components/TextField";
import Checkbox from "../../../components/Checkbox";
import { loginApi, getProfile } from "../../../api/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      showError("Vui lòng nhập đầy đủ email và mật khẩu", {
        title: "Lỗi đăng nhập",
        duration: 4000
      });
      return;
    }

    if (!formData.email.includes("@")) {
      showError("Email không hợp lệ", {
        title: "Lỗi đăng nhập",
        duration: 4000
      });
      return;
    }

    setIsLoading(true);

    try {
      // Call login API
      await loginApi({ email: formData.email, password: formData.password });

      // Get profile to determine role
      const profile = await getProfile();
      // Expect roles array, e.g., ['user'] or ['admin']
      const roles = (profile && profile.roles) || [];
      const isAdmin = Array.isArray(roles) && roles.some(r => String(r).toLowerCase() === 'admin' || (r && r.name && String(r.name).toLowerCase() === 'admin'));

      try {
        localStorage.setItem('userRole', isAdmin ? 'admin' : 'user');
      } catch {}

      showSuccess("Đăng nhập thành công!", {
        title: "Thành công",
        duration: 2000
      });

      // Navigate based on role
      if (isAdmin) {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch (error) {
      showError(error?.message || "Đăng nhập thất bại. Vui lòng thử lại.", {
        title: "Lỗi đăng nhập",
        duration: 4000
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    showSuccess("Liên kết khôi phục mật khẩu đã được gửi đến email của bạn", {
      title: "Khôi phục mật khẩu",
      duration: 4000
    });
  };

  const handleGoogleLogin = () => {
    showSuccess("Đăng nhập bằng Google (Demo)", {
      title: "Google Login",
      duration: 3000
    });
  };

  const handleFacebookLogin = () => {
    showSuccess("Đăng nhập bằng Facebook (Demo)", {
      title: "Facebook Login",
      duration: 3000
    });
  };

  const handleRegister = () => {
    navigate('/auth/register');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h1>Đăng nhập</h1>
            <p>Chào mừng bạn quay trở lại!</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <TextField
                label="Email"
                type="email"
                placeholder="Nhập email của bạn"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                required
                fullWidth
              />
            </div>

            <div className="form-group">
              <TextField
                label="Mật khẩu"
                type="password"
                placeholder="Nhập mật khẩu"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                required
                fullWidth
              />
            </div>

            <div className="form-options">
              <Checkbox
                label="Nhớ mật khẩu"
                checked={formData.rememberMe}
                onChange={(checked) => handleInputChange("rememberMe", checked)}
              />
              <button
                type="button"
                className="forgot-password-link"
                onClick={handleForgotPassword}
              >
                Quên mật khẩu?
              </button>
            </div>

            <div className="form-actions">
              <Button
                type="submit"
                variant="primary"
                size="large"
                fullWidth
                className={isLoading ? "btn-loading" : ""}
                disabled={isLoading}
              >
                {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
              </Button>
            </div>
          </form>

          <div className="divider">
            <span>Hoặc</span>
          </div>

          <div className="social-login">
            <Button
              variant="outline"
              size="large"
              fullWidth
              onClick={handleGoogleLogin}
              className="social-button google-button"
            >
              <svg className="social-icon" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Đăng nhập bằng Google
            </Button>

            <Button
              variant="outline"
              size="large"
              fullWidth
              onClick={handleFacebookLogin}
              className="social-button facebook-button"
            >
              <svg className="social-icon" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Đăng nhập bằng Facebook
            </Button>
          </div>

          <div className="login-footer">
            <p>
              Chưa có tài khoản?{" "}
              <button
                type="button"
                className="register-link"
                onClick={handleRegister}
              >
                Đăng ký ngay
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
