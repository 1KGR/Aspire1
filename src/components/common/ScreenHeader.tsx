import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from './Badge';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  badgeVariant?: 'gold' | 'crimson' | 'neutral';
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  badge,
  badgeVariant = 'gold',
  showBack = true,
  onBack,
  rightAction,
  className = '',
  style: customStyle,
}) => {
  const { goBack } = useApp();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      goBack();
    }
  };

  return (
    <header
      className={`screen-header-bar ${className}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        marginBottom: 'var(--space-lg)',
        ...customStyle,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '44px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {showBack && (
            <button
              onClick={handleBack}
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                width: '44px',
                height: '44px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all var(--transition-fast)',
              }}
              aria-label="Go back to previous screen"
              title="Back"
            >
              <ArrowLeft size={18} />
            </button>
          )}

          {badge && (
            <Badge variant={badgeVariant} size="sm">
              {badge}
            </Badge>
          )}
        </div>

        {rightAction && <div>{rightAction}</div>}
      </div>

      <div>
        <h1
          style={{
            fontSize: 'var(--font-title-lg)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontSize: 'var(--font-caption)',
              color: 'var(--text-secondary)',
              marginTop: '4px',
              lineHeight: 1.5,
              margin: '4px 0 0 0',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </header>
  );
};
