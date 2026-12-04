import React from 'react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ArrowRight, ArrowLeft, Bell, Camera, Mic, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export const PermissionsScreen: React.FC = () => {
  const { permissions, setPermission, nextScreen, prevScreen, uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const permissionItems = [
    {
      key: 'notifications' as const,
      title: 'Exam Timelines & Revision Alerts',
      icon: <Bell size={22} color="var(--accent-gold)" />,
      badge: 'Recommended',
      description: 'Instant notification if TNPSC changes exam dates, issues hall tickets, or alters syllabus rules.',
      whyNeeded: 'Prevents missing application windows or hall ticket download dates.',
      currentStatus: permissions.notifications
    },
    {
      key: 'storage' as const,
      title: 'Offline Question Cache & Mock Tests',
      icon: <ShieldCheck size={22} color="var(--accent-gold-bright)" />,
      badge: 'Core Performance',
      description: 'Caches downloaded previous year questions and audio explanations for offline practice.',
      whyNeeded: 'Ensures zero interruption during study sessions without cellular data.',
      currentStatus: (permissions as any).storage
    },
    {
      key: 'microphone' as const,
      title: 'Voice-to-Text Doubt Resolution',
      icon: <Mic size={22} color="#7BA4D9" />,
      badge: 'Optional',
      description: 'Ask AI coach questions verbally in Tamil or English while studying hands-free.',
      whyNeeded: 'Only active when you explicitly tap the voice input button in AI Coach.',
      currentStatus: permissions.microphone
    },
    {
      key: 'camera' as const,
      title: 'Syllabus & Textbook OCR Scan',
      icon: <Camera size={22} color="#A5A1A0" />,
      badge: 'Optional',
      description: 'Scan book questions or coaching handouts to immediately find related PYQs.',
      whyNeeded: 'Only active during document upload or handout scanning.',
      currentStatus: permissions.camera
    }
  ];

  return (
    <div className="screen-content">
      {/* Top Navigation */}
      <div className="screen-header">
        <button
          onClick={prevScreen}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            padding: '8px',
            minWidth: '44px',
            minHeight: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Previous step"
        >
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: 'var(--font-caption)', color: 'var(--text-muted)', fontWeight: 600 }} aria-label="Step 9 of 12" data-step="Step 9 of 12">
          {isTamil ? 'பகுதி 2 · படிப்பு முறை • அனுமதிகள் & நினைவூட்டல்' : 'PHASE 2 · YOUR RHYTHM & METHOD • Permissions & Notifications'}
        </span>
        <div style={{ width: '44px' }} />
      </div>

      {/* Header */}
      <div style={{ marginBottom: 'var(--space-md)' }}>
        <h1 className="screen-title">Contextual Permissions</h1>
        <p className="screen-subtitle" style={{ marginBottom: '14px' }}>
          Transparent, zero-dark-pattern privacy. You decide what tools Aspire1 can access. The app works fully even if you decline.
        </p>

        {/* Rationale Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            background: 'rgba(214, 168, 79, 0.08)',
            border: '1px solid var(--accent-gold-border)',
            borderRadius: 'var(--radius-sm)',
            padding: '10px 14px',
            textAlign: 'left',
          }}
        >
          <Sparkles size={16} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            <strong style={{ color: 'var(--accent-gold)' }}>Why is Aspire1 asking me this?</strong>{' '}
            Notification permissions guarantee you are alerted to TNPSC application deadlines and hall tickets. Offline storage allows practice even when traveling without signal.
          </div>
        </div>
      </div>

      {/* Permission Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
        {permissionItems.map(item => {
          const isGranted = item.currentStatus === 'granted';
          const isDenied = item.currentStatus === 'denied';

          return (
            <Card key={item.key} variant="secondary" padding="md">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-md)' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-sm)',
                    background: isGranted ? 'rgba(85, 194, 124, 0.15)' : 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {isGranted ? <CheckCircle2 size={22} color="#55C27C" /> : item.icon}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: 'var(--font-card-title)', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {item.title}
                    </span>
                    <Badge variant={isGranted ? 'success' : isDenied ? 'neutral' : 'gold'} size="sm">
                      {isGranted ? 'Allowed' : isDenied ? 'Skipped' : item.badge}
                    </Badge>
                  </div>

                  <div style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', marginBottom: '3px' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Why needed:</strong> {item.whyNeeded}
                  </div>
                  <div style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)', marginBottom: '10px', lineHeight: 1.45 }}>
                    <strong style={{ color: 'var(--text-secondary)' }}>If declined:</strong> The app works fully; you can review alerts or enter notes manually at any time.
                  </div>

                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    {!isGranted && !isDenied && (
                      <>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setPermission(item.key, 'granted')}
                        >
                          Allow
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setPermission(item.key, 'denied')}
                        >
                          Not now
                        </Button>
                      </>
                    )}

                    {isGranted && (
                      <span style={{ fontSize: 'var(--font-micro)', color: '#55C27C', fontWeight: 600 }}>
                        ✓ Permission Enabled
                      </span>
                    )}

                    {isDenied && (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                        <span style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)' }}>
                          Skipped (Full app features remain active)
                        </span>
                        <button
                          onClick={() => setPermission(item.key, 'granted')}
                          style={{ background: 'none', border: 'none', color: 'var(--accent-gold)', fontSize: 'var(--font-micro)', cursor: 'pointer', fontWeight: 650 }}
                        >
                          Enable
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Trust note */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-md)' }}>
        <ShieldCheck size={18} color="var(--accent-gold)" />
        <span style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)' }}>
          We never sell or share study materials or audio recordings with third parties.
        </span>
      </div>

      {/* Footer */}
      <div style={{ marginTop: 'auto', paddingTop: 'var(--space-md)' }}>
        <Button
          variant="primary"
          fullWidth
          size="lg"
          onClick={nextScreen}
          rightIcon={<ArrowRight size={18} />}
        >
          Proceed to Quick Assessment
        </Button>
      </div>
    </div>
  );
};
