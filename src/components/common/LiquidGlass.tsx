import React, { ReactNode } from 'react';

interface LiquidGlassProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export const LiquidGlass: React.FC<LiquidGlassProps> = ({
  children,
  className = '',
  style: customStyle,
  onClick
}) => {
  return (
    <div
      onClick={onClick}
      className={`liquid-glass-panel ${className}`}
      style={{
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(var(--glass-blur))',
        WebkitBackdropFilter: 'blur(var(--glass-blur))',
        border: '1px solid var(--glass-border)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.45)',
        position: 'relative',
        overflow: 'hidden',
        ...customStyle
      }}
    >
      {/* Soft internal light specular highlight */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
          pointerEvents: 'none'
        }}
      />
      {children}
    </div>
  );
};
