import React from 'react'
import './Button.css'

function Button({ 
  label, 
  onClick, 
  variant = 'primary', 
  fullWidth = false,
  disabled = false 
}) {
  return (
    <button
      className={`btn btn-${variant} ${fullWidth ? 'btn-full-width' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  )
}

export default Button
