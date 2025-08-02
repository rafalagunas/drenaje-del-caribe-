'use client';

import React, { useState } from 'react';
import './FloatingButton.css';

interface FloatingButtonProps {
  onClick?: () => void;
  icon?: React.ReactNode;
  text?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  size?: 'small' | 'medium' | 'large';
  variant?: 'primary' | 'secondary' | 'accent' | 'whatsapp';
  className?: string;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({
  onClick,
  icon,
  text,
  position = 'bottom-right',
  size = 'medium',
  variant = 'primary',
  className = '',
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = () => {
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 150);
    onClick?.();
  };

  return (
    <button
      className={`floating-button floating-button--${position} floating-button--${size} floating-button--${variant} ${isPressed ? 'floating-button--pressed' : ''} ${className}`}
      onClick={handleClick}
      aria-label={text || 'Botón flotante'}
    >
      {icon && <span className="floating-button__icon">{icon}</span>}
      {text && <span className="floating-button__text">{text}</span>}
    </button>
  );
};

export default FloatingButton; 