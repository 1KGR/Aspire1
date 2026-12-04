import React from 'react';

interface ProgressBarProps {
  progress: number; // 0 to 100
  label?: string;
  subLabel?: string;
  variant?: 'gold' | 'crimson';
  height?: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  label,
  subLabel,
  variant = 'gold',
  height = 6
}) => {
  const clamped = Math.min(100, Math.max(0, progress));

  const barColor =
    variant === 'crimson'
      ? 'linear-gradient(90deg, var(--accent-crimson) 0%, var(--accent-crimson-soft) 100%)'
      : 'linear-gradient(90deg, var(--accent-gold) 0%, var(--accent-gold-bright) 100%)';

  return (
    <div style={{ width: '100%' }}>
      {(label || subLabel) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: '6px',
            fontSize: 'var(--font-caption)'
          }}
        >
          {label && <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>}
          {subLabel && (
            <span style={{ color: 'var(--accent-gold-bright)', fontWeight: 600 }}>{subLabel}</span>
          )}
        </div>
      )}
      <div
        style={{
          width: '100%',
          height: `${height}px`,
          backgroundColor: 'var(--bg-tertiary)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        <div
          className="codedex-stripes"
          style={{
            width: `${clamped}%`,
            height: '100%',
            background: barColor,
            borderRadius: 'var(--radius-full)',
            transition: 'width var(--transition-smooth)'
          }}
        />
      </div>
    </div>
  );
};
