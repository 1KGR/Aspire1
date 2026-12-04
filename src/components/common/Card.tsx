import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  active?: boolean;
  activeVariant?: 'gold' | 'crimson';
  clickable?: boolean;
  onClick?: () => void;
  className?: string;
  variant?: 'elevated' | 'secondary' | 'glass';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({
  children,
  active = false,
  activeVariant = 'crimson', // Default to crimson accent edge for selected states
  clickable = false,
  onClick,
  className = '',
  variant = 'elevated',
  padding = 'md',
  style: customStyle
}) => {
  const getBg = () => {
    if (active) return 'var(--card-selected-bg)';
    switch (variant) {
      case 'secondary':
        return 'var(--bg-secondary)';
      case 'glass':
        return 'var(--glass-bg)';
      case 'elevated':
      default:
        return 'var(--card-bg)';
    }
  };

  const getPadding = () => {
    switch (padding) {
      case 'none':
        return '0';
      case 'sm':
        return 'var(--space-sm)';
      case 'lg':
        return 'var(--space-lg)';
      case 'md':
      default:
        return 'var(--space-md)';
    }
  };

  const getActiveBorder = () => {
    if (!active) return '2px solid #000000';
    return '2.5px solid #000000';
  };

  const getActiveShadow = () => {
    if (!active) return '3.5px 3.5px 0px #000000';
    return '5px 5px 0px #000000';
  };

  const style: React.CSSProperties = {
    background: getBg(),
    borderRadius: '16px',
    border: getActiveBorder(),
    borderLeft: active
      ? activeVariant === 'gold'
        ? '6px solid var(--accent-gold, #FFC759)'
        : '6px solid var(--accent-crimson, #EF4444)'
      : undefined,
    boxShadow: getActiveShadow(),
    padding: getPadding(),
    cursor: clickable ? 'pointer' : 'default',
    transition: 'transform 0.12s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.12s ease',
    position: 'relative',
    overflow: 'hidden',
    ...customStyle
  };

  return (
    <div
      style={style}
      className={`app-card ${active ? 'active' : ''} ${className}`}
      onClick={clickable ? onClick : undefined}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={e => {
        if (clickable && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      {children}
    </div>
  );
};
