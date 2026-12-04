import React, { ButtonHTMLAttributes, ReactNode } from 'react';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass' | 'crimson' | 'important' | 'danger' | 'ghost' | 'tertiary';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  disabled,
  style: customStyle,
  onClick,
  ...props
}) => {
  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case 'primary':
        return {
          background: 'linear-gradient(180deg, #FFD05B 0%, #F5B731 100%)',
          color: '#111114',
          border: '2.5px solid #000000',
          boxShadow: '3.5px 3.5px 0px #000000',
          fontWeight: 900,
        };
      case 'secondary':
        return {
          background: 'var(--codedex-surface, #18181C)',
          color: 'var(--text-primary, #F5F4F0)',
          border: '2px solid #000000',
          boxShadow: '3px 3px 0px #000000',
          fontWeight: 800,
        };
      case 'glass':
        return {
          background: 'var(--glass-bg, rgba(24, 24, 28, 0.86))',
          color: 'var(--text-primary, #F5F4F0)',
          border: '2px solid #000000',
          boxShadow: '3px 3px 0px #000000',
          fontWeight: 700,
        };
      case 'crimson':
      case 'important':
      case 'danger':
        return {
          background: 'linear-gradient(180deg, #EF7668 0%, #D94E3E 100%)',
          color: '#FFFFFF',
          border: '2.5px solid #000000',
          boxShadow: '3.5px 3.5px 0px #000000',
          fontWeight: 900,
        };
      case 'ghost':
      case 'tertiary':
      default:
        return {
          background: 'transparent',
          color: 'var(--text-secondary)',
          border: '2px solid transparent',
          fontWeight: 600,
        };
    }
  };

  const getSizeStyles = (): React.CSSProperties => {
    switch (size) {
      case 'sm':
        return { padding: '8px 14px', fontSize: 'var(--font-caption)', borderRadius: '10px' };
      case 'lg':
        return { padding: '16px 24px', fontSize: 'var(--font-body)', borderRadius: '16px' };
      case 'md':
      default:
        return { padding: '12px 20px', fontSize: 'var(--font-body)', borderRadius: '12px' };
    }
  };

  const computedStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'transform 0.12s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.12s ease',
    width: fullWidth ? '100%' : 'auto',
    maxWidth: '100%',
    boxSizing: 'border-box',
    letterSpacing: '-0.01em',
    userSelect: 'none',
    minHeight: '44px', // Touch accessibility guideline
    ...getVariantStyles(),
    ...getSizeStyles(),
    ...customStyle,
  };

  return (
    <button
      disabled={disabled}
      style={computedStyle}
      className={`app-btn codedex-btn ${className}`}
      onClick={(e) => {
        if (!disabled) {
          arcadeAudio.play('buttonPress');
        }
        onClick?.(e);
      }}
      {...props}
    >
      {leftIcon && <span style={{ display: 'inline-flex', flexShrink: 0 }}>{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span style={{ display: 'inline-flex', flexShrink: 0 }}>{rightIcon}</span>}
    </button>
  );
};
