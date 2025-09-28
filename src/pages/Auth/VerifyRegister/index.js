import React, { useState } from "react";
import "../../../styles/variables.css";
import "./VerifyRegister.css";
import { useParams, useNavigate } from "react-router-dom";
import { useToast } from "../../../contexts/ToastContext";
import Button from "../../../components/Button";
import TextField from "../../../components/TextField";
import { verifyRegister } from "../../../api/auth";

const VerifyRegister = () => {
  const { id } = useParams();
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!otp || otp.length < 4) {
      showError("Vui lòng nhập mã OTP hợp lệ", {
        title: "Xác thực thất bại",
        duration: 3000
      });
      return;
    }

    setIsLoading(true);
    try {
      await verifyRegister(id, otp);
      showSuccess("Xác thực tài khoản thành công!", {
        title: "Thành công",
        duration: 2000
      });
      navigate('/auth/login', { replace: true });
    } catch (error) {
      showError(error?.message || "Xác thực thất bại. Vui lòng thử lại.", {
        title: "Xác thực thất bại",
        duration: 4000
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="verify-page">
      <div className="verify-container">
        <div className="verify-card">
          <div className="verify-header">
            <h1>Xác thực đăng ký</h1>
            <p>Nhập mã OTP đã được gửi đến email của bạn.</p>
          </div>

          <form onSubmit={handleSubmit} className="verify-form">
            <div className="form-group">
              <TextField
                label="Mã OTP"
                placeholder="Nhập mã OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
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
                {isLoading ? "Đang xác thực..." : "Xác thực"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VerifyRegister;
