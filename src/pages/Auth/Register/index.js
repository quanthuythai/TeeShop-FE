import React, { useState } from "react";
import "../../../styles/variables.css";
import "./Register.css";
import { useToast } from "../../../contexts/ToastContext";
import Button from "../../../components/Button";
import TextField from "../../../components/TextField";
import Checkbox from "../../../components/Checkbox";
import { registerApi } from "../../../api/auth";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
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

  const validateForm = () => {
    if (!formData.email || !formData.password || !formData.confirmPassword) {
      showError("Vui lòng nhập đầy đủ thông tin", {
        title: "Lỗi đăng ký",
        duration: 4000
      });
      return false;
    }

    if (!formData.email.includes("@")) {
      showError("Email không hợp lệ", {
        title: "Lỗi đăng ký",
        duration: 4000
      });
      return false;
    }

    if (formData.password.length < 8) {
      showError("Mật khẩu phải có ít nhất 8 ký tự", {
        title: "Lỗi đăng ký",
        duration: 4000
      });
      return false;
    }

    // Check password strength (at least 1 uppercase, 1 lowercase, 1 number, 1 special char)
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;
    if (!passwordRegex.test(formData.password)) {
      showError("Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ thường, 1 số và 1 ký tự đặc biệt", {
        title: "Lỗi đăng ký",
        duration: 5000
      });
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      showError("Mật khẩu xác nhận không khớp", {
        title: "Lỗi đăng ký",
        duration: 4000
      });
      return false;
    }

    if (!formData.agreeTerms) {
      showError("Vui lòng đồng ý với điều khoản sử dụng", {
        title: "Lỗi đăng ký",
        duration: 4000
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Call register API
      const response = await registerApi({ 
        email: formData.email, 
        password: formData.password 
      });

      const token = response?.token;

      showSuccess("Đăng ký thành công! Vui lòng kiểm tra email để lấy mã OTP và xác thực.", {
        title: "Thành công",
        duration: 4000
      });

      // Reset form
      setFormData({
        email: "",
        password: "",
        confirmPassword: "",
        agreeTerms: false,
      });

      // Navigate to verify page with token id
      if (token) {
        navigate(`/auth/register/verify/${encodeURIComponent(token)}`, { replace: true });
      } else {
        // Fallback to login if token missing
        navigate('/auth/login', { replace: true });
      }

    } catch (error) {
      showError(error?.message || "Đăng ký thất bại. Vui lòng thử lại.", {
        title: "Lỗi đăng ký",
        duration: 4000
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleRegister = () => {
    showSuccess("Đăng ký bằng Google (Demo)", {
      title: "Google Register",
      duration: 3000
    });
  };

  const handleFacebookRegister = () => {
    showSuccess("Đăng ký bằng Facebook (Demo)", {
      title: "Facebook Register",
      duration: 3000
    });
  };

  const handleLogin = () => {
    navigate('/auth/login');
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-card">
          <div className="register-header">
            <h1>Đăng ký</h1>
            <p>Tạo tài khoản mới để bắt đầu!</p>
          </div>

          <form onSubmit={handleSubmit} className="register-form">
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
                helperText="Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt"
              />
            </div>

            <div className="form-group">
              <TextField
                label="Xác nhận mật khẩu"
                type="password"
                placeholder="Nhập lại mật khẩu"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                required
                fullWidth
              />
            </div>

            <div className="form-group">
              <Checkbox
                label="Tôi đồng ý với điều khoản sử dụng và chính sách bảo mật"
                checked={formData.agreeTerms}
                onChange={(checked) => handleInputChange("agreeTerms", checked)}
              />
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
                {isLoading ? "Đang đăng ký..." : "Đăng ký"}
              </Button>
            </div>
          </form>

          <div className="divider">
            <span>Hoặc</span>
          </div>

          <div className="social-register">
            <Button
              variant="outline"
              size="large"
              fullWidth
              onClick={handleGoogleRegister}
              className="social-button google-button"
            >
              <svg className="social-icon" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Đăng ký bằng Google
            </Button>

            <Button
              variant="outline"
              size="large"
              fullWidth
              onClick={handleFacebookRegister}
              className="social-button facebook-button"
            >
              <svg className="social-icon" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Đăng ký bằng Facebook
            </Button>
          </div>

          <div className="register-footer">
            <p>
              Đã có tài khoản?{" "}
              <button
                type="button"
                className="login-link"
                onClick={handleLogin}
              >
                Đăng nhập ngay
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
