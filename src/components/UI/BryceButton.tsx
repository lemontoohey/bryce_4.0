import React from 'react';
import './BryceButton.css';

interface BryceButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  className?: string;
}

/**
 * BryceButton - Pill-shaped button with Bryce 4.0 styling
 */
export const BryceButton: React.FC<BryceButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  className = '',
}) => {
  return (
    <button
      className={`bryce-button bryce-button-${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

