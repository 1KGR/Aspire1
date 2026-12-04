import React, { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'gold' | 'crimson' | 'neutral' | 'success' | 'outline';
  size?: 'sm' | 'md';
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  size = 'sm',
  children,
  icon,
  className = ''
}) => {
  const getColors = () => {
    switch (variant) {
      case 'gold':
        return {
          background: '#facc15',
          color: '#000000',
          border: '1.5px solid #000000',
          boxShadow: '1.5px 1.5px 0px #000000',
        };
      case 'crimson':
        return {
          background: '#ef4444',
          color: '#ffffff',
          border: '1.5px solid #000000',
          boxShadow: '1.5px 1.5px 0px #000000',
        };
      case 'success':
        return {
          background: '#10b981',
          color: '#000000',
          border: '1.5px solid #000000',
          boxShadow: '1.5px 1.5px 0px #000000',
        };
      case 'outline':
        return {
          background: '#1e293b',
          color: '#f1f5f9',
          border: '1.5px solid #000000',
          boxShadow: '1.5px 1.5px 0px #000000',
        };
      case 'neutral':
      default:
        return {
          background: '#334155',
          color: '#f8fafc',
          border: '1.5px solid #000000',
          boxShadow: '1.5px 1.5px 0px #000000',
        };
    }
  };

  const colors = getColors();

  return (
    <span
      className={`app-badge ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: size === 'sm' ? '3px 8px' : '5px 12px',
        fontSize: size === 'sm' ? 'var(--font-micro)' : 'var(--font-caption)',
        fontWeight: 800,
        borderRadius: '999px',
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
        ...colors,
      }}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </span>
  );
};
