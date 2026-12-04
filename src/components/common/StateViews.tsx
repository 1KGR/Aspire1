import React, { ReactNode } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Badge } from './Badge';
import { AlertCircle, Inbox, Loader2, RefreshCw, ShieldAlert, Sparkles } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionText,
  onAction,
  className = ''
}) => {
  return (
    <Card variant="secondary" padding="lg" className={`empty-state-card ${className}`} style={{ textAlign: 'center', width: '100%' }}>
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto var(--space-md)'
        }}
      >
        {icon || <Inbox size={24} color="var(--text-muted)" />}
      </div>
      <h3 style={{ fontSize: 'var(--font-card-title)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
        {title}
      </h3>
      <p style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '320px', margin: '0 auto var(--space-md)' }}>
        {description}
      </p>
      {actionText && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </Card>
  );
};

interface LoadingStateProps {
  message?: string;
  subMessage?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Synthesizing personal study plan...',
  subMessage = 'Calibrating syllabus portions with TNPSC question patterns'
}) => {
  return (
    <Card variant="elevated" padding="lg" style={{ textAlign: 'center', width: '100%' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 'var(--space-md)'
        }}
      >
        <Loader2 size={32} color="var(--accent-gold)" className="animate-pulse-subtle" />
      </div>
      <div style={{ fontSize: 'var(--font-body)', fontWeight: 650, color: 'var(--text-primary)', marginBottom: '4px' }}>
        {message}
      </div>
      <div style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
        {subMessage}
      </div>
    </Card>
  );
};

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryText?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Unable to Process Request',
  message = 'We encountered an unexpected connection delay while reaching the study engine.',
  onRetry,
  retryText = 'Try Again'
}) => {
  return (
    <Card variant="secondary" padding="lg" style={{ border: '1px solid rgba(181, 43, 50, 0.4)', textAlign: 'center', width: '100%' }}>
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background: 'var(--accent-crimson-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto var(--space-md)'
        }}
      >
        <AlertCircle size={24} color="var(--accent-crimson-soft)" />
      </div>
      <h3 style={{ fontSize: 'var(--font-card-title)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
        {title}
      </h3>
      <p style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.55, maxWidth: '300px', margin: '0 auto var(--space-md)' }}>
        {message}
      </p>
      {onRetry && (
        <Button variant="crimson" size="sm" onClick={onRetry} leftIcon={<RefreshCw size={14} />}>
          {retryText}
        </Button>
      )}
    </Card>
  );
};
