import React, { useState } from "react";
import "../../styles/variables.css";
import "./Demo.css";
import { useToast } from "../../contexts/ToastContext";
import Button from "../../components/Button";
import TextField from "../../components/TextField";
import Checkbox from "../../components/Checkbox";

const Demo = () => {
  const [textValue, setTextValue] = useState("");
  const [checkboxValue, setCheckboxValue] = useState(false);
  const [checkboxValue2, setCheckboxValue2] = useState(false);
  const { showSuccess, showError, showWarning, showInfo } = useToast();

  const handleButtonClick = () => {
    showSuccess("Button clicked successfully!", {
      title: "Success",
      duration: 3000,
    });
  };

  const handleTextChange = (e) => {
    setTextValue(e.target.value);
  };

  const handleCheckboxChange = (checked) => {
    setCheckboxValue(checked);
  };

  const handleCheckboxChange2 = (checked) => {
    setCheckboxValue2(checked);
  };

  const handleSuccessToast = () => {
    showSuccess("Operation completed successfully!", {
      title: "Success",
      duration: 4000,
    });
  };

  const handleErrorToast = () => {
    showError("Something went wrong. Please try again.", {
      title: "Error",
      duration: 5000,
    });
  };

  const handleWarningToast = () => {
    showWarning("Please check your input before proceeding.", {
      title: "Warning",
      duration: 4000,
    });
  };

  const handleInfoToast = () => {
    showInfo("This is an informational message.", {
      title: "Information",
      duration: 3000,
    });
  };

  return (
    <div className="demo-page">
      <div className="demo-container">
        <header className="demo-header">
          <h1>TeeShop Components Demo</h1>
          <p>Màu chủ đạo: #1c5b41</p>
          <div className="color-palette">
            <div className="color-item">
              <div className="color-box primary"></div>
              <span>Primary: #1c5b41</span>
            </div>
            <div className="color-item">
              <div className="color-box secondary"></div>
              <span>Secondary: #164a35</span>
            </div>
          </div>
        </header>

        {/* Button Demo */}
        <section className="demo-section">
          <h2>Button Components</h2>
          <div className="demo-grid">
            <div className="demo-item">
              <h3>Primary Buttons</h3>
              <div className="button-group">
                <Button size="small" onClick={handleButtonClick}>
                  Small
                </Button>
                <Button size="medium" onClick={handleButtonClick}>
                  Medium
                </Button>
                <Button size="large" onClick={handleButtonClick}>
                  Large
                </Button>
              </div>
            </div>

            <div className="demo-item">
              <h3>Button Variants</h3>
              <div className="button-group">
                <Button variant="primary" onClick={handleButtonClick}>
                  Primary
                </Button>
                <Button variant="secondary" onClick={handleButtonClick}>
                  Secondary
                </Button>
                <Button variant="outline" onClick={handleButtonClick}>
                  Outline
                </Button>
                <Button variant="ghost" onClick={handleButtonClick}>
                  Ghost
                </Button>
              </div>
            </div>

            <div className="demo-item">
              <h3>Button States</h3>
              <div className="button-group">
                <Button onClick={handleButtonClick}>Normal</Button>
                <Button disabled>Disabled</Button>
                <Button className="btn-loading">Loading</Button>
              </div>
            </div>
          </div>
        </section>

        {/* TextField Demo */}
        <section className="demo-section">
          <h2>TextField Components</h2>
          <div className="demo-grid">
            <div className="demo-item">
              <h3>Basic TextFields</h3>
              <div className="textfield-group">
                <TextField
                  label="Tên đăng nhập"
                  placeholder="Nhập tên đăng nhập"
                  value={textValue}
                  onChange={handleTextChange}
                />
                <TextField
                  label="Mật khẩu"
                  type="password"
                  placeholder="Nhập mật khẩu"
                />
                <TextField
                  label="Email"
                  type="email"
                  placeholder="Nhập email"
                />
              </div>
            </div>

            <div className="demo-item">
              <h3>TextField Sizes</h3>
              <div className="textfield-group">
                <TextField size="small" placeholder="Small size" />
                <TextField size="medium" placeholder="Medium size" />
                <TextField size="large" placeholder="Large size" />
              </div>
            </div>

            <div className="demo-item">
              <h3>TextField States</h3>
              <div className="textfield-group">
                <TextField label="Normal" placeholder="Normal state" />
                <TextField
                  label="Error"
                  placeholder="Error state"
                  error={true}
                  errorMessage="Đây là lỗi"
                />
                <TextField
                  label="Disabled"
                  placeholder="Disabled state"
                  disabled={true}
                />
                <TextField
                  label="With Helper Text"
                  placeholder="Helper text"
                  helperText="Đây là text hỗ trợ"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Checkbox Demo */}
        <section className="demo-section">
          <h2>Checkbox Components</h2>
          <div className="demo-grid">
            <div className="demo-item">
              <h3>Basic Checkboxes</h3>
              <div className="checkbox-group">
                <Checkbox
                  label="Tôi đồng ý với điều khoản sử dụng"
                  checked={checkboxValue}
                  onChange={handleCheckboxChange}
                />
                <Checkbox
                  label="Nhận thông báo qua email"
                  checked={checkboxValue2}
                  onChange={handleCheckboxChange2}
                />
                <Checkbox label="Checkbox disabled" disabled={true} />
              </div>
            </div>

            <div className="demo-item">
              <h3>Checkbox Sizes</h3>
              <div className="checkbox-group">
                <Checkbox size="small" label="Small checkbox" />
                <Checkbox size="medium" label="Medium checkbox" />
                <Checkbox size="large" label="Large checkbox" />
              </div>
            </div>
          </div>
        </section>

        {/* Toast Demo */}
        <section className="demo-section">
          <h2>Toast Notifications</h2>
          <div className="demo-grid">
            <div className="demo-item">
              <h3>Toast Types</h3>
              <div className="button-group">
                <Button variant="primary" onClick={handleSuccessToast}>
                  Success Toast
                </Button>
                <Button variant="secondary" onClick={handleErrorToast}>
                  Error Toast
                </Button>
                <Button variant="outline" onClick={handleWarningToast}>
                  Warning Toast
                </Button>
                <Button variant="ghost" onClick={handleInfoToast}>
                  Info Toast
                </Button>
              </div>
            </div>

            <div className="demo-item">
              <h3>Interactive Demo</h3>
              <div className="textfield-group">
                <TextField
                  label="Test Input"
                  placeholder="Type something and see toast on change"
                  value={textValue}
                  onChange={(e) => {
                    setTextValue(e.target.value);
                    if (e.target.value.length > 0) {
                      showInfo(`You typed: "${e.target.value}"`, {
                        title: "Input Changed",
                        duration: 2000,
                      });
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Demo;
