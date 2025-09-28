import React, { useState } from 'react';
import '../../styles/variables.css';
import './Demo.css';
import Button from '../../components/Button';
import TextField from '../../components/TextField';
import Checkbox from '../../components/Checkbox';

const Demo = () => {
  const [textValue, setTextValue] = useState('');
  const [checkboxValue, setCheckboxValue] = useState(false);
  const [checkboxValue2, setCheckboxValue2] = useState(false);

  const handleButtonClick = () => {
    alert('Button clicked!');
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
                <Button size="small" onClick={handleButtonClick}>Small</Button>
                <Button size="medium" onClick={handleButtonClick}>Medium</Button>
                <Button size="large" onClick={handleButtonClick}>Large</Button>
              </div>
            </div>
            
            <div className="demo-item">
              <h3>Button Variants</h3>
              <div className="button-group">
                <Button variant="primary" onClick={handleButtonClick}>Primary</Button>
                <Button variant="secondary" onClick={handleButtonClick}>Secondary</Button>
                <Button variant="outline" onClick={handleButtonClick}>Outline</Button>
                <Button variant="ghost" onClick={handleButtonClick}>Ghost</Button>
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
                <TextField
                  size="small"
                  placeholder="Small size"
                />
                <TextField
                  size="medium"
                  placeholder="Medium size"
                />
                <TextField
                  size="large"
                  placeholder="Large size"
                />
              </div>
            </div>
            
            <div className="demo-item">
              <h3>TextField States</h3>
              <div className="textfield-group">
                <TextField
                  label="Normal"
                  placeholder="Normal state"
                />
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
                <Checkbox
                  label="Checkbox disabled"
                  disabled={true}
                />
              </div>
            </div>
            
            <div className="demo-item">
              <h3>Checkbox Sizes</h3>
              <div className="checkbox-group">
                <Checkbox
                  size="small"
                  label="Small checkbox"
                />
                <Checkbox
                  size="medium"
                  label="Medium checkbox"
                />
                <Checkbox
                  size="large"
                  label="Large checkbox"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Usage Examples */}
        <section className="demo-section">
          <h2>Cách sử dụng</h2>
          <div className="usage-examples">
            <div className="usage-item">
              <h3>Button</h3>
              <pre><code>{`<Button 
  variant="primary" 
  size="medium" 
  onClick={handleClick}
>
  Click me
</Button>`}</code></pre>
            </div>
            
            <div className="usage-item">
              <h3>TextField</h3>
              <pre><code>{`<TextField
  label="Tên đăng nhập"
  placeholder="Nhập tên đăng nhập"
  value={value}
  onChange={handleChange}
/>`}</code></pre>
            </div>
            
            <div className="usage-item">
              <h3>Checkbox</h3>
              <pre><code>{`<Checkbox
  label="Tôi đồng ý với điều khoản"
  checked={checked}
  onChange={handleChange}
/>`}</code></pre>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Demo;
