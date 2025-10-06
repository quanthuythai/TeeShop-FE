import React, { useState } from "react";
import "../../../styles/variables.css";
import "./VerifyForgotPassword.css";
import { useToast } from "../../../contexts/ToastContext";
import Button from "../../../components/Button";
import TextField from "../../../components/TextField";
import { verifyForgotPasswordApi } from "../../../api/auth";
import { useNavigate, useParams } from "react-router-dom";

const VerifyForgotPassword = () => {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();
  const { token } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!otp) {
      showError("Vui lòng nhập mã OTP", {
        title: "Lỗi",
        duration: 3000
      });
      return;
    }

    if (otp.length < 4) {
      showError("Mã OTP phải có ít nhất 4 ký tự", {
        title: "Lỗi",
        duration: 3000
      });
      return;
    }

    if (!token) {
      showError("Token không hợp lệ. Vui lòng thử lại từ đầu.", {
        title: "Lỗi",
        duration: 4000
      });
      navigate('/auth/forgot-password');
      return;
    }

    setIsLoading(true);

    try {
      await verifyForgotPasswordApi(token, otp);

      showSuccess("Xác thực thành công! Mật khẩu mới đã được gửi về email của bạn. Vui lòng kiểm tra hộp thư và đăng nhập lại.", {
        title: "Thành công",
        duration: 6000
      });

      // Navigate to login after success
      setTimeout(() => {
        navigate('/auth/login', { replace: true });
      }, 2000);

    } catch (error) {
      showError(error?.message || "Mã OTP không đúng. Vui lòng thử lại.", {
        title: "Lỗi",
        duration: 4000
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToForgotPassword = () => {
    navigate('/auth/forgot-password');
  };

  const handleBackToLogin = () => {
    navigate('/auth/login');
  };

  return (
    <div className="verify-forgot-password-page">
      <div className="verify-forgot-password-container">
        <div className="verify-forgot-password-card">
          <div className="verify-forgot-password-header">
            <h1>Xác thực OTP</h1>
            <p>Nhập mã OTP đã được gửi đến email của bạn</p>
          </div>

          <form onSubmit={handleSubmit} className="verify-forgot-password-form">
            <div className="form-group">
              <TextField
                label="Mã OTP"
                type="text"
                placeholder="Nhập mã OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                fullWidth
                maxLength={6}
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
                {isLoading ? "Đang xác thực..." : "Xác thực OTP"}
              </Button>
            </div>
          </form>

          <div className="verify-forgot-password-footer">
            <p>
              Không nhận được mã?{" "}
              <button
                type="button"
                className="resend-link"
                onClick={handleBackToForgotPassword}
              >
                Gửi lại
              </button>
            </p>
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

export default VerifyForgotPassword;
