import React from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { Bell, ShieldCheck, Check, X } from 'lucide-react';

interface NotificationPreferencesModalProps {
  onClose: () => void;
}

export const NotificationPreferencesModal: React.FC<NotificationPreferencesModalProps> = ({ onClose }) => {
  const { notificationChannels, toggleNotificationChannel } = useApp();

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 200,
        padding: 'var(--space-md)'
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Exam Alert Preferences"
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--codedex-surface, #0E1424)',
          borderRadius: '20px',
          border: '3px solid #000000',
          padding: '24px',
          maxWidth: '480px',
          width: '100%',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '8px 8px 0px #000000, 0 24px 60px rgba(0, 0, 0, 0.85)',
          color: '#F8FAFC',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: '#FFC759',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Bell size={18} color="#000000" strokeWidth={2.5} />
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 900, color: '#FFFFFF', margin: 0, fontFamily: 'var(--font-family-headline)' }}>
                Exam Alert Preferences
              </h3>
              <p style={{ fontSize: '12px', color: '#94A3B8', margin: '2px 0 0' }}>
                Zero Spam Policy: Only critical verified announcements
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="codedex-btn codedex-btn-dark"
            style={{
              width: '38px',
              height: '38px',
              padding: 0,
              borderRadius: '10px',
              flexShrink: 0,
            }}
            aria-label="Close Preferences"
          >
            <X size={18} />
          </button>
        </div>

        {/* Channels List */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '2px 4px', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
          {notificationChannels.map(ch => (
            <div
              key={ch.category}
              role="button"
              tabIndex={0}
              onClick={() => toggleNotificationChannel(ch.category)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleNotificationChannel(ch.category);
                }
              }}
              className="codedex-card"
              style={{
                padding: '14px',
                borderColor: ch.enabled ? '#FFC759' : '#000000',
                background: ch.enabled ? '#151C33' : '#0B101E',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '13.5px', fontWeight: 800, color: '#F8FAFC' }}>
                      {ch.label}
                    </span>
                    {ch.isUrgent && (
                      <Badge variant="crimson" size="sm">
                        High Priority
                      </Badge>
                    )}
                  </div>
                  <p style={{ fontSize: '12px', color: '#94A3B8', lineHeight: 1.4, margin: 0 }}>
                    {ch.description}
                  </p>
                </div>

                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '8px',
                    border: '2px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    background: ch.enabled ? '#FFC759' : '#0E1424',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginLeft: '12px',
                    flexShrink: 0,
                  }}
                >
                  {ch.enabled && <Check size={14} color="#000000" strokeWidth={3} />}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '16px',
            padding: '10px 12px',
            borderRadius: '12px',
            background: '#151C33',
            border: '2px solid #000000',
          }}
        >
          <ShieldCheck size={16} color="#FFC759" />
          <span style={{ fontSize: '12px', color: '#CBD5E1', fontWeight: 600 }}>
            Official dates are verified before any alert is dispatched.
          </span>
        </div>

        <button
          type="button"
          className="codedex-btn codedex-btn-gold"
          style={{ width: '100%', padding: '12px', fontSize: '14px' }}
          onClick={onClose}
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
};
