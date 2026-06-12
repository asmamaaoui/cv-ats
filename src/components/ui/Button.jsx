import React from 'react';
import '../../styles/ui.css';

export default function Button({
  children,
  onClick,
  variant = 'solid',   // solid | outline | ghost | danger
  size = 'md',         // sm | md | lg
  disabled = false,
  type = 'button',
  fullWidth = false,
  style = {},
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size}`}
      onClick={onClick}
      disabled={disabled}
      style={{ width: fullWidth ? '100%' : undefined, ...style }}
    >
      {children}
    </button>
  );
}