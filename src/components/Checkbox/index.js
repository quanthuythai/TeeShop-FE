import React from 'react';
import '../../styles/variables.css';
import './Checkbox.css';

const Checkbox = ({
  label,
  checked = false,
  onChange,
  disabled = false,
  indeterminate = false,
  size = 'medium',
  className = '',
  id,
  name,
  value,
  ...props
}) => {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.checked, e);
    }
  };

  const checkboxClasses = [
    'checkbox',
    `checkbox-${size}`,
    disabled ? 'checkbox-disabled' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="checkbox-container">
      <div className="checkbox-wrapper">
        <input
          type="checkbox"
          id={checkboxId}
          name={name}
          value={value}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          ref={(input) => {
            if (input) {
              input.indeterminate = indeterminate;
            }
          }}
          className="checkbox-input"
          {...props}
        />
        <label htmlFor={checkboxId} className={checkboxClasses}>
          <span className="checkbox-checkmark">
            <svg
              className="checkbox-icon"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.5 4.5L6 12L2.5 8.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </label>
      </div>
      {label && (
        <label htmlFor={checkboxId} className="checkbox-label">
          {label}
        </label>
      )}
    </div>
  );
};

export default Checkbox;
