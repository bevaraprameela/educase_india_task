import React from 'react'
import './Input.css'

function Input({ 
  label, 
  type = 'text', 
  placeholder = '', 
  value, 
  onChange,
  required = false,
  name = ''
}) {
  return (
    <div className="input-group">
      {label && (
        <label htmlFor={name} className="input-label">
          {label}
          {required && <span className="required-star">*</span>}
        </label>
      )}
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="input-field"
        required={required}
        name={name}
      />
    </div>
  )
}

export default Input
