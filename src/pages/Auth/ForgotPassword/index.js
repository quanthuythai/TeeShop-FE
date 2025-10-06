import React, { useState } from "react";
import "../../../styles/variables.css";
import "./ForgotPassword.css";
import { useToast } from "../../../contexts/ToastContext";
import Button from "../../../components/Button";
import TextField from "../../../components/TextField";
import { forgotPasswordApi } from "../../../api/auth";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      showError("Vui lòng nhập email", {
        title: "Lỗi",
        duration: 3000
      });
      return;
    }

    if (!email.includes("@")) {
      showError("Email không hợp lệ", {
        title: "Lỗi",
        duration: 3000
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await forgotPasswordApi(email);
      const token = response?.token;

      showSuccess("Mã OTP đã được gửi đến email của bạn. Vui lòng kiểm tra hộp thư.", {
        title: "Thành công",
        duration: 4000
      });

      // Navigate to verify page with token
      if (token) {
        navigate(`/auth/forgot-password/verify/${encodeURIComponent(token)}`, { replace: true });
      } else {
        // Fallback to login if token missing
        navigate('/auth/login', { replace: true });
      }

    } catch (error) {
      showError(error?.message || "Gửi email thất bại. Vui lòng thử lại.", {
        title: "Lỗi",
        duration: 4000
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigate('/auth/login');
  };

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-container">
        <div className="forgot-password-card">
          <div className="forgot-password-header">
            <h1>Quên mật khẩu</h1>
            <p>Nhập email của bạn để nhận mã OTP khôi phục mật khẩu</p>
          </div>

          <form onSubmit={handleSubmit} className="forgot-password-form">
            <div className="form-group">
              <TextField
                label="Email"
                type="email"
                placeholder="Nhập email của bạn"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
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
                {isLoading ? "Đang gửi..." : "Gửi mã OTP"}
              </Button>
            </div>
          </form>

          <div className="forgot-password-footer">
            <p>
              Nhớ mật khẩu?{" "}
              <button
                type="button"
                className="back-to-login-link"
                onClick={handleBackToLogin}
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

export default ForgotPassword;
