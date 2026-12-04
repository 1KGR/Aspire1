import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw, Home, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });
    // Production telemetry logging
    console.error('[Aspire1 ErrorBoundary] Uncaught runtime exception:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleReturnHome = () => {
    try {
      window.location.href = '/?screen=home';
    } catch {
      window.location.reload();
    }
  };

  private handleResetCorruptState = () => {
    try {
      const keysToClear = ['aspire1_temp_session', 'aspire1_active_view'];
      keysToClear.forEach((k) => localStorage.removeItem(k));
      window.location.href = '/?screen=home';
    } catch {
      window.location.reload();
    }
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          role="alert"
          style={{
            minHeight: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            background: 'var(--bg-primary, #070A12)',
            color: 'var(--text-primary, #F8FAFC)',
            fontFamily: 'var(--font-family-base, sans-serif)',
            boxSizing: 'border-box',
          }}
        >
          <div
            className="codedex-card-raised"
            style={{
              maxWidth: '540px',
              width: '100%',
              padding: '32px 24px',
              borderRadius: '20px',
              border: '2.5px solid #000000',
              boxShadow: '6px 6px 0px #000000',
              background: 'var(--bg-surface, #0E1424)',
              textAlign: 'center',
              boxSizing: 'border-box',
            }}
          >
            {/* Warning Icon Badge */}
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #FFC759 0%, #F5B041 100%)',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
                color: '#000000',
              }}
            >
              <AlertTriangle size={32} />
            </div>

            <h1
              style={{
                fontSize: '22px',
                fontWeight: 900,
                fontFamily: 'var(--font-family-headline, sans-serif)',
                letterSpacing: '-0.02em',
                margin: '0 0 10px',
                color: 'var(--text-primary, #F8FAFC)',
              }}
            >
              Workspace Recovered • பணித்தளம் மீட்கப்பட்டது
            </h1>

            <p
              style={{
                fontSize: '14px',
                lineHeight: 1.6,
                color: 'var(--text-secondary, #94A3B8)',
                margin: '0 0 20px',
              }}
            >
              An unexpected render anomaly occurred, but your exam preparation data and progress are safely preserved.
              <br />
              <span style={{ fontSize: '13px', opacity: 0.9 }}>
                எதிர்பாராத பிழை ஏற்பட்டது, ஆனால் உங்கள் தேர்வுப் பயிற்சி மற்றும் தயாரிப்புத் தரவுகள் பாதுகாப்பாக உள்ளன.
              </span>
            </p>

            {/* Recovery Action Buttons */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                width: '100%',
                marginTop: '10px',
              }}
            >
              <button
                onClick={this.handleReload}
                className="codedex-btn codedex-btn-gold"
                style={{
                  width: '100%',
                  minHeight: '46px',
                  fontSize: '14px',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                }}
              >
                <RefreshCw size={16} />
                <span>Reload Page • பக்கத்தை மீண்டும் ஏற்று</span>
              </button>

              <button
                onClick={this.handleReturnHome}
                className="codedex-btn codedex-btn-dark"
                style={{
                  width: '100%',
                  minHeight: '44px',
                  fontSize: '13px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                }}
              >
                <Home size={15} />
                <span>Return to Calm Desk • முகப்பிற்குச் செல்</span>
              </button>

              <button
                onClick={this.handleResetCorruptState}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted, #64748B)',
                  fontSize: '12px',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  padding: '8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
              >
                <RotateCcw size={12} />
                <span>Clear session cache if problem persists</span>
              </button>
            </div>

            {/* Diagnostic Details (Non-sensitive) */}
            {this.state.error && (
              <details
                style={{
                  marginTop: '20px',
                  textAlign: 'left',
                  fontSize: '11px',
                  color: 'var(--text-muted, #64748B)',
                  background: 'rgba(0, 0, 0, 0.25)',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Diagnostic Details</summary>
                <pre
                  style={{
                    margin: '8px 0 0',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-all',
                    fontFamily: 'monospace',
                    fontSize: '10.5px',
                  }}
                >
                  {this.state.error.message}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
