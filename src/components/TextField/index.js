import React, { useState } from 'react';
import '../../styles/variables.css';
import './TextField.css';

const TextField = ({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  disabled = false,
  error = false,
  errorMessage = '',
  helperText = '',
  required = false,
  className = '',
  size = 'medium',
  fullWidth = false,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const textFieldClasses = [
    'textfield',
    `textfield-${size}`,
    error ? 'textfield-error' : '',
    disabled ? 'textfield-disabled' : '',
    isFocused ? 'textfield-focused' : '',
    fullWidth ? 'textfield-full-width' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="textfield-container">
      {label && (
        <label className="textfield-label">
          {label}
          {required && <span className="textfield-required">*</span>}
        </label>
      )}
      <div className="textfield-wrapper">
        <input
          type={type}
          className={textFieldClasses}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          required={required}
          {...props}
        />
      </div>
      {error && errorMessage && (
        <span className="textfield-error-message">{errorMessage}</span>
      )}
      {!error && helperText && (
        <span className="textfield-helper-text">{helperText}</span>
      )}
    </div>
  );
};

export default TextField;
