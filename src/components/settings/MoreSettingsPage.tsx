import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  Calendar,
  Bell,
  TrendingUp,
  BookOpen,
  Settings as SettingsIcon,
  Moon,
  Sun,
  Shield,
  MessageSquare,
  LogOut,
  Trash2,
  Download,
  ChevronRight,
  User,
  KeyRound,
} from 'lucide-react';

export const MoreSettingsPage: React.FC = () => {
  const {
    setScreen,
    currentUser,
    unreadNotificationCount,
    theme,
    setTheme,
    logoutUser,
    deleteUserAccount,
    exportUserData,
    setIsAuthModalOpen,
  } = useApp();

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const toggleTheme = () => {
    arcadeAudio.play('toggle');
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  };

  const handleExport = async () => {
    arcadeAudio.play('buttonPress');
    setIsExporting(true);
    try {
      const data = await exportUserData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `aspire1_data_export_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      arcadeAudio.play('correct');
      setExportNotice('Study data exported successfully.');
      setTimeout(() => setExportNotice(null), 3000);
    } catch {
      arcadeAudio.play('incorrect');
      setExportNotice('Failed to export study data.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleDeleteAccount = async () => {
    arcadeAudio.play('incorrect');
    await deleteUserAccount();
  };

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: 'var(--bg-app)',
        padding: '16px 20px calc(90px + env(safe-area-inset-bottom, 0px))',
        maxWidth: '560px',
        margin: '0 auto',
        boxSizing: 'border-box',
        color: 'var(--text-primary)',
      }}
    >
      {/* Top Header matching Reference Image 2 Screen 5 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 0 20px',
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
            fontSize: '28px',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            margin: 0,
            color: 'var(--text-primary)',
          }}
        >
          More
        </h1>

        {/* Theme quick toggle button */}
        <button
          onClick={toggleTheme}
          className="codedex-btn codedex-btn-dark"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            color: '#FFC759',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-label="Toggle light or dark appearance"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      {/* User profile card */}
      <div
        onClick={() => {
          arcadeAudio.play('click');
          setScreen('profile');
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            arcadeAudio.play('click');
            setScreen('profile');
          }
        }}
        role="button"
        tabIndex={0}
        className="codedex-card"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          background: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderLeft: '6px solid #FFC759',
          borderRadius: '18px',
          padding: '16px 18px',
          marginBottom: '20px',
          boxShadow: '6px 6px 0px #000000',
          cursor: 'pointer',
        }}
      >
        <div
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '14px',
            background: '#FFC759',
            border: '2.5px solid #000000',
            boxShadow: '3px 3px 0px #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#000000',
            fontSize: '22px',
            fontWeight: 900,
            flexShrink: 0,
          }}
        >
          {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : <User size={26} />}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
              fontWeight: 900,
              fontSize: '17px',
              color: '#F8FAFC',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {currentUser?.name || 'Aspirant'}
          </div>
          <div style={{ fontSize: '13px', color: '#CBD5E1', marginTop: '2px', fontWeight: 600 }}>
            {currentUser?.phone || currentUser?.email || 'Verified Aspirant'}
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
            <span
              className="codedex-pill"
              style={{
                fontSize: '10px',
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                padding: '2px 8px',
                background: '#151C33',
                border: '2px solid #000000',
                color: '#FFC759',
              }}
            >
              TNPSC Group II Target ({currentUser?.targetYear || 2027})
            </span>
          </div>
        </div>
        <ChevronRight size={18} color="#94A3B8" />
      </div>

      {/* Navigation List items */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          marginBottom: '28px',
        }}
      >
        {/* Aspirant Profile & Blueprint */}
        <button
          onClick={() => {
            arcadeAudio.play('click');
            setScreen('profile');
          }}
          className="codedex-card"
          style={rowButtonStyle}
        >
          <div style={iconBoxStyle('#151C33', '#FFC759')}>
            <User size={18} />
          </div>
          <span style={rowLabelStyle}>Aspirant Profile & Blueprint</span>
          <ChevronRight size={18} color="#94A3B8" />
        </button>

        {/* Exam Calendar */}
        <button
          onClick={() => {
            arcadeAudio.play('click');
            setScreen('exam-calendar');
          }}
          className="codedex-card"
          style={rowButtonStyle}
        >
          <div style={iconBoxStyle('#151C33', '#FFC759')}>
            <Calendar size={18} />
          </div>
          <span style={rowLabelStyle}>Exam Calendar</span>
          <ChevronRight size={18} color="#94A3B8" />
        </button>

        {/* Notifications */}
        <button
          onClick={() => {
            arcadeAudio.play('click');
            setScreen('notification-center');
          }}
          className="codedex-card"
          style={rowButtonStyle}
        >
          <div style={iconBoxStyle('#2A0B10', '#FCA5A5')}>
            <Bell size={18} />
          </div>
          <span style={rowLabelStyle}>Notifications</span>
          {unreadNotificationCount > 0 && (
            <span
              className="codedex-pill"
              style={{
                background: '#EF4444',
                border: '2px solid #000000',
                color: '#fff',
                fontSize: '11px',
                fontWeight: 900,
                padding: '2px 8px',
                marginRight: '6px',
              }}
            >
              {unreadNotificationCount}
            </span>
          )}
          <ChevronRight size={18} color="#94A3B8" />
        </button>

        {/* Progress & Analytics */}
        <button
          onClick={() => {
            arcadeAudio.play('click');
            setScreen('today');
          }}
          className="codedex-card"
          style={rowButtonStyle}
        >
          <div style={iconBoxStyle('#151C33', '#FFC759')}>
            <TrendingUp size={18} />
          </div>
          <span style={rowLabelStyle}>Progress & Analytics</span>
          <ChevronRight size={18} color="#94A3B8" />
        </button>

        {/* Mistakes & Revision */}
        <button
          onClick={() => {
            arcadeAudio.play('click');
            setScreen('learn');
          }}
          className="codedex-card"
          style={rowButtonStyle}
        >
          <div style={iconBoxStyle('#2A0B10', '#FCA5A5')}>
            <BookOpen size={18} />
          </div>
          <span style={rowLabelStyle}>Mistakes & Revision</span>
          <ChevronRight size={18} color="#94A3B8" />
        </button>

        {/* Settings */}
        <button
          onClick={() => {
            arcadeAudio.play('click');
            setScreen('permissions-privacy');
          }}
          className="codedex-card"
          style={rowButtonStyle}
        >
          <div style={iconBoxStyle('#151C33', '#CBD5E1')}>
            <SettingsIcon size={18} />
          </div>
          <span style={rowLabelStyle}>Settings</span>
          <ChevronRight size={18} color="#94A3B8" />
        </button>

        {/* Appearance */}
        <div
          onClick={toggleTheme}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleTheme();
            }
          }}
          role="button"
          tabIndex={0}
          className="codedex-card"
          style={{ ...rowButtonStyle, cursor: 'pointer' }}
        >
          <div style={iconBoxStyle('#151C33', '#FFC759')}>
            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
          </div>
          <span style={rowLabelStyle}>Appearance</span>
          <span
            className="codedex-pill"
            style={{
              fontSize: '12px',
              fontWeight: 800,
              color: '#FFC759',
              backgroundColor: '#0B101E',
              border: '2px solid #000000',
              padding: '2px 8px',
              marginRight: '8px',
            }}
          >
            {theme === 'dark' ? 'Dark' : 'Light'}
          </span>
          <ChevronRight size={18} color="#94A3B8" />
        </div>

        {/* Privacy & Permissions */}
        <button
          onClick={() => {
            arcadeAudio.play('click');
            setScreen('permissions-privacy');
          }}
          className="codedex-card"
          style={rowButtonStyle}
        >
          <div style={iconBoxStyle('#151C33', '#CBD5E1')}>
            <Shield size={18} />
          </div>
          <span style={rowLabelStyle}>Privacy & Permissions</span>
          <ChevronRight size={18} color="#94A3B8" />
        </button>

        {/* Feedback */}
        <button
          onClick={() => {
            arcadeAudio.play('click');
            const btn = document.querySelector('button[aria-label="Share Feedback"]') as HTMLButtonElement;
            if (btn) btn.click();
          }}
          className="codedex-card"
          style={rowButtonStyle}
        >
          <div style={iconBoxStyle('#151C33', '#FFC759')}>
            <MessageSquare size={18} />
          </div>
          <span style={rowLabelStyle}>Feedback</span>
          <ChevronRight size={18} color="#94A3B8" />
        </button>
      </div>

      {/* Account & Data Section */}
      <div
        style={{
          background: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderRadius: '18px',
          padding: '18px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          boxShadow: '6px 6px 0px #000000',
        }}
      >
        <div
          style={{
            fontSize: '11px',
            fontWeight: 900,
            color: '#94A3B8',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '2px',
          }}
        >
          Account Actions
        </div>

        {exportNotice && (
          <div
            style={{
              fontSize: '12px',
              fontWeight: 800,
              color: '#FFC759',
              padding: '8px 12px',
              background: '#151C33',
              border: '2px solid #FFC759',
              borderRadius: '10px',
            }}
          >
            {exportNotice}
          </div>
        )}

        {/* Account Sign-In / Cloud Sync */}
        <button
          onClick={() => {
            arcadeAudio.play('buttonPress');
            setIsAuthModalOpen(true);
          }}
          className="codedex-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: '#151C33',
            border: '2px solid #000000',
            borderRadius: '12px',
            color: '#F8FAFC',
            fontSize: '14px',
            fontWeight: 800,
            cursor: 'pointer',
            padding: '10px 12px',
            textAlign: 'left',
          }}
        >
          <div style={iconBoxStyle('#0B101E', '#3BCA6D')}>
            <KeyRound size={18} />
          </div>
          <span>Account Sign-In &amp; Cloud Sync</span>
        </button>

        {/* Export Data */}
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="codedex-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: '#151C33',
            border: '2px solid #000000',
            borderRadius: '12px',
            color: '#F8FAFC',
            fontSize: '14px',
            fontWeight: 800,
            cursor: isExporting ? 'not-allowed' : 'pointer',
            padding: '10px 12px',
            textAlign: 'left',
          }}
        >
          <div style={iconBoxStyle('#0B101E', '#FFC759')}>
            <Download size={18} />
          </div>
          <span>{isExporting ? 'Exporting...' : 'Export Study Data (GDPR Archive)'}</span>
        </button>

        {/* Sign Out */}
        <button
          onClick={() => {
            arcadeAudio.play('click');
            logoutUser();
          }}
          className="codedex-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: '#151C33',
            border: '2px solid #000000',
            borderRadius: '12px',
            color: '#F8FAFC',
            fontSize: '14px',
            fontWeight: 800,
            cursor: 'pointer',
            padding: '10px 12px',
            textAlign: 'left',
          }}
        >
          <div style={iconBoxStyle('#0B101E', '#CBD5E1')}>
            <LogOut size={18} />
          </div>
          <span>Sign Out</span>
        </button>

        {/* Delete Account */}
        <button
          onClick={() => {
            arcadeAudio.play('incorrect');
            setShowDeleteConfirm(true);
          }}
          className="codedex-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: '#2A0B10',
            border: '2px solid #000000',
            borderRadius: '12px',
            color: '#FCA5A5',
            fontSize: '14px',
            fontWeight: 800,
            cursor: 'pointer',
            padding: '10px 12px',
            textAlign: 'left',
          }}
        >
          <div style={iconBoxStyle('#3B0D12', '#FCA5A5')}>
            <Trash2 size={18} />
          </div>
          <span>Delete Account</span>
        </button>
      </div>

      {/* Delete Confirmation Modal with createPortal */}
      {showDeleteConfirm &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.85)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: 9999,
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                arcadeAudio.play('click');
                setShowDeleteConfirm(false);
              }
            }}
          >
            <div
              style={{
                background: 'var(--codedex-surface, #0E1424)',
                border: '3px solid #EF4444',
                borderRadius: '20px',
                padding: '24px',
                maxWidth: '400px',
                width: '100%',
                boxShadow: '8px 8px 0px #000000',
                color: '#F8FAFC',
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
                  fontSize: '19px',
                  fontWeight: 900,
                  color: '#FCA5A5',
                  margin: '0 0 10px',
                }}
              >
                Delete Account Permanently?
              </h3>
              <p style={{ fontSize: '13.5px', color: '#CBD5E1', lineHeight: 1.55, margin: '0 0 20px' }}>
                This action is irreversible. All your study progress, mistake records, and daily plans will be wiped permanently.
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => {
                    arcadeAudio.play('click');
                    setShowDeleteConfirm(false);
                  }}
                  className="codedex-btn codedex-btn-dark"
                  style={{
                    flex: 1,
                    height: '44px',
                    borderRadius: '12px',
                    fontWeight: 800,
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteAccount}
                  className="codedex-btn"
                  style={{
                    flex: 1,
                    height: '44px',
                    borderRadius: '12px',
                    background: '#EF4444',
                    border: '2.5px solid #000000',
                    boxShadow: '4px 4px 0px #000000',
                    color: '#FFFFFF',
                    fontWeight: 900,
                  }}
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

const rowButtonStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  padding: '14px 16px',
  borderRadius: '16px',
  background: 'var(--codedex-surface, #0E1424)',
  border: '2.5px solid #000000',
  color: '#F8FAFC',
  textAlign: 'left',
  cursor: 'pointer',
  boxShadow: '4px 4px 0px #000000',
  boxSizing: 'border-box',
};

const rowLabelStyle: React.CSSProperties = {
  flex: 1,
  fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
  fontSize: '15px',
  fontWeight: 800,
  marginLeft: '14px',
  color: '#F8FAFC',
};

function iconBoxStyle(bg: string, color: string): React.CSSProperties {
  return {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    background: bg,
    border: '2px solid #000000',
    boxShadow: '2px 2px 0px #000000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color,
    flexShrink: 0,
  };
}
