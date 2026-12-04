import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PersistenceService } from '../../services/persistenceService';

export const PermissionsPrivacyPage: React.FC = () => {
  const {
    permissions,
    setPermission,
    currentUser,
    logoutUser,
    goBack,
    uiLanguage,
    betaParticipantId,
    isBetaAnalyticsEnabled,
    setBetaAnalyticsEnabled,
    resetBetaData,
    theme,
    setTheme
  } = useApp();

  const isTamil = uiLanguage === 'ta';
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [resetMessage, setResetMessage] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState('');

  // Handle Export Data
  const handleExportData = async () => {
    setIsExporting(true);
    try {
      const userId = currentUser?.id || 'current_user';
      const dataJson = await PersistenceService.exportAllUserData(userId);

      const blob = new Blob([dataJson], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `aspire1_data_export_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setExportMessage(isTamil ? 'உங்கள் தரவு வெற்றிகரமாகப் பதிவிறக்கப்பட்டது!' : 'Your data was exported successfully!');
      setTimeout(() => setExportMessage(''), 4000);
    } catch {
      setExportMessage(isTamil ? 'பதிவிறக்கம் தோல்வியடைந்தது.' : 'Export failed. Please try again.');
      setTimeout(() => setExportMessage(''), 4000);
    } finally {
      setIsExporting(false);
    }
  };

  // Handle Delete Account & Purge Data
  const handleDeleteAccount = async () => {
    setDeleteError('');
    try {
      const userId = currentUser?.id || 'current_user';
      await PersistenceService.purgeAllUserData(userId);
      await logoutUser();
      window.location.reload();
    } catch {
      setDeleteError(isTamil ? 'கணக்கை நீக்குவதில் சிக்கல் ஏற்பட்டது. மீண்டும் முயலவும்.' : 'Failed to delete account. Please try again.');
    }
  };

  const permissionItems = [
    {
      id: 'notifications' as const,
      nameEn: 'Exam Alerts & Daily Reminders',
      nameTa: 'தேர்வு அறிவிப்புகள் & நினைவூட்டல்கள்',
      whyEn: 'Alerts you of TNPSC planner gazettes, hall-ticket releases, and scheduled daily study blocks.',
      whyTa: 'அதிகாரப்பூர்வ தேர்வு அறிவிக்கைகள், நுழைவுச்சீட்டு மற்றும் தினசரி படிப்பு நேரங்களை நினைவூட்டுகிறது.',
      state: permissions.notifications,
    },
    {
      id: 'storage' as const,
      nameEn: 'Files & Study Material',
      nameTa: 'கோப்புகள் & படிப்புப் பொருட்கள்',
      whyEn: 'Allows choosing academy portions (PDF, DOCX) via the OS secure file picker.',
      whyTa: 'அகாடமி பாடத்திட்ட கோப்புகளை (PDF, DOCX) தேர்ந்தெடுக்க பயன்படுகிறது.',
      state: permissions.storage,
    },
  ];

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '24px 16px 100px 16px', color: 'var(--text-primary, #F8FAFC)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <button
          onClick={goBack}
          aria-label="Go back"
          className="codedex-btn codedex-btn-dark"
          style={{
            padding: '8px 14px',
            minHeight: '44px',
            minWidth: '44px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            fontSize: '13px',
            fontWeight: 800,
          }}
        >
          <span>←</span>
          <span>{isTamil ? 'பின்செல்' : 'Back'}</span>
        </button>
        <span style={{ color: 'var(--text-muted, #94A3B8)', fontWeight: 900 }}>/</span>
        <h1
          style={{
            fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
            fontSize: '21px',
            fontWeight: 900,
            margin: 0,
            color: 'var(--text-primary, #F8FAFC)',
          }}
        >
          {isTamil ? 'அமைப்புகள் & தனியுரிமை' : 'Settings & Privacy'}
        </h1>
      </div>

      {exportMessage && (
        <div
          style={{
            backgroundColor: '#0E241C',
            border: '2.5px solid #22C55E',
            boxShadow: '4px 4px 0px #000000',
            borderRadius: '14px',
            padding: '12px 16px',
            marginBottom: '20px',
            fontSize: '13px',
            fontWeight: 800,
            color: '#4ADE80',
          }}
        >
          ✓ {exportMessage}
        </div>
      )}

      {/* SECTION: APPEARANCE / THEME SWITCHER */}
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ fontSize: '12px', fontWeight: 900, color: 'var(--text-secondary, #CBD5E1)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
          {isTamil ? 'தோற்றம் (Appearance)' : 'Appearance'}
        </h2>
        <div
          style={{
            backgroundColor: 'var(--codedex-surface, #0E1424)',
            border: '3px solid #000000',
            borderRadius: '18px',
            padding: '18px',
            boxShadow: '6px 6px 0px #000000',
            color: '#F8FAFC',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 900, color: '#F8FAFC' }}>
                {isTamil ? 'வண்ண வடிவம்' : 'Theme Mode'}
              </div>
              <div style={{ fontSize: '12px', color: '#CBD5E1', marginTop: '2px', fontWeight: 500 }}>
                {isTamil ? 'இருண்ட அல்லது வெளிச்ச பின்னணி முறையைத் தேர்ந்தெடுக்கவும்' : 'Select Dark, Light, or follow your System settings.'}
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {(['dark', 'light', 'system'] as const).map(mode => {
              const active = theme === mode;
              return (
                <button
                  key={mode}
                  onClick={() => setTheme(mode)}
                  className={`codedex-btn ${active ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                  style={{
                    padding: '12px 10px',
                    borderRadius: '12px',
                    fontWeight: 900,
                    fontSize: '13px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    minHeight: '56px',
                  }}
                >
                  <span style={{ fontSize: '20px' }}>{mode === 'dark' ? '🌙' : mode === 'light' ? '☀️' : '💻'}</span>
                  <span>{mode === 'dark' ? (isTamil ? 'Dark (இருள்)' : 'Dark') : mode === 'light' ? (isTamil ? 'Light (வெளிச்சம்)' : 'Light') : (isTamil ? 'System (கணினி)' : 'System')}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SECTION 1: PERMISSIONS AUDIT & MANAGEMENT */}
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ fontSize: '12px', fontWeight: 900, color: 'var(--text-secondary, #CBD5E1)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
          {isTamil ? 'சாதன அனுமதிகள்' : 'Device Permissions & Status'}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {permissionItems.map(item => {
            const isGranted = item.state === 'granted';
            const isDenied = item.state === 'denied';

            return (
              <div
                key={item.id}
                style={{
                  backgroundColor: 'var(--codedex-surface, #0E1424)',
                  border: '2.5px solid #000000',
                  borderLeft: `6px solid ${isGranted ? '#22C55E' : isDenied ? '#EF4444' : '#FFC759'}`,
                  borderRadius: '16px',
                  padding: '18px',
                  boxShadow: '4px 4px 0px #000000',
                  color: '#F8FAFC',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '15px', fontWeight: 900, color: '#F8FAFC' }}>
                    {isTamil ? item.nameTa : item.nameEn}
                  </span>
                  <span
                    className="codedex-pill"
                    style={{
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '3px 10px',
                      border: '2px solid #000000',
                      backgroundColor: isGranted ? '#0E241C' : isDenied ? '#3B0D12' : '#151C33',
                      color: isGranted ? '#4ADE80' : isDenied ? '#FCA5A5' : '#CBD5E1',
                    }}
                  >
                    {isGranted
                      ? (isTamil ? 'அனுமதிக்கப்பட்டது' : 'Allowed')
                      : isDenied
                      ? (isTamil ? 'மறுக்கப்பட்டது' : 'Not Allowed')
                      : (isTamil ? 'கேட்கப்படவில்லை' : 'Not Requested')}
                  </span>
                </div>

                <p style={{ fontSize: '12.5px', color: '#CBD5E1', margin: '0 0 12px 0', lineHeight: 1.5 }}>
                  {isTamil ? item.whyTa : item.whyEn}
                </p>

                <div style={{ display: 'flex', gap: '8px' }}>
                  {!isGranted && (
                    <button
                      onClick={() => setPermission(item.id, 'granted')}
                      className="codedex-btn codedex-btn-gold"
                      style={{
                        padding: '7px 14px',
                        borderRadius: '10px',
                        fontSize: '12px',
                        fontWeight: 900,
                      }}
                    >
                      {isTamil ? 'அனுமதிக்க' : 'Grant Permission'}
                    </button>
                  )}
                  {isGranted && (
                    <button
                      onClick={() => setPermission(item.id, 'denied')}
                      className="codedex-btn codedex-btn-dark"
                      style={{
                        padding: '7px 14px',
                        borderRadius: '10px',
                        fontSize: '12px',
                        fontWeight: 800,
                      }}
                    >
                      {isTamil ? 'முடக்க' : 'Revoke'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: PRIVACY & DATA TRANSPARENCY */}
      <div
        style={{
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderRadius: '18px',
          padding: '20px',
          marginBottom: '28px',
          boxShadow: '6px 6px 0px #000000',
          color: '#F8FAFC',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <span style={{ fontSize: '18px' }}>🛡️</span>
          <h2 style={{ fontSize: '15px', fontWeight: 900, margin: 0, color: '#F8FAFC' }}>
            {isTamil ? 'தனியுரிமை & தரவு பாதுகாப்பு' : 'Privacy & Data Commitments'}
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: '#CBD5E1', lineHeight: 1.55 }}>
          <div style={{ padding: '10px 12px', backgroundColor: '#151C33', border: '2px solid #000000', borderRadius: '12px' }}>
            <strong style={{ color: '#FFC759' }}>• {isTamil ? 'உங்கள் தரவு உங்களின் உரிமையே:' : 'Zero Third-Party Ad Trackers:'} </strong>
            {isTamil
              ? 'உங்கள் தயாரிப்பு முன்னேற்றம், தவறுகள், மற்றும் மதிப்பெண்கள் தனிப்பட்ட முறையில் பாதுகாக்கப்படுகின்றன.'
              : 'Your study logs, mistakes notebook, and daily plans are private to you.'}
          </div>
          <div style={{ padding: '10px 12px', backgroundColor: '#151C33', border: '2px solid #000000', borderRadius: '12px' }}>
            <strong style={{ color: '#FFC759' }}>• {isTamil ? 'AI பாதுகாப்பு வரம்பு:' : 'Server-Side AI Privacy:'} </strong>
            {isTamil
              ? 'Gemini API க்கு பாடத்திட்ட குறிப்புகள் மட்டுமே அனுப்பப்படுகின்றன. உங்கள் தனிப்பட்ட தரவுகள் அனுப்பப்படாது.'
              : 'Only syllabus lesson queries are processed through our secure server proxy. No API keys or credentials reside in your browser.'}
          </div>
          <div style={{ padding: '10px 12px', backgroundColor: '#151C33', border: '2px solid #000000', borderRadius: '12px' }}>
            <strong style={{ color: '#FFC759' }}>• {isTamil ? 'தனிப்பட்ட அகாடமி ஆவணங்கள்:' : 'Private Uploaded Documents:'} </strong>
            {isTamil
              ? 'நீங்கள் பதிவேற்றும் தேர்வு அட்டவணைகள் உங்கள் கணக்குக்கு மட்டுமே தெரியும்.'
              : 'Uploaded academy portion files are stored in private access-controlled storage.'}
          </div>
        </div>
      </div>

      {/* SECTION 2.5: CLOSED BETA DIAGNOSTICS & CONTROLS */}
      <div
        style={{
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderRadius: '18px',
          padding: '20px',
          marginBottom: '20px',
          boxShadow: '6px 6px 0px #000000',
          color: '#F8FAFC',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: '13px', fontWeight: 900, color: '#FFC759', textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
            🧪 {isTamil ? 'மூடிய பீட்டா கண்டறிதல்' : 'Closed Beta Diagnostics'}
          </h2>
          <span
            className="codedex-pill"
            style={{
              fontSize: '10.5px',
              color: '#94A3B8',
              backgroundColor: '#0B101E',
              border: '2px solid #000000',
              fontFamily: 'monospace',
              padding: '2px 8px',
            }}
          >
            ID: {betaParticipantId}
          </span>
        </div>

        <p style={{ fontSize: '12.5px', color: '#CBD5E1', lineHeight: 1.5, marginBottom: '14px' }}>
          {isTamil
            ? 'அநாமதேய தயாரிப்பு நிகழ்வுகள் மட்டுமே பதிவு செய்யப்படுகின்றன. கடவுச்சொற்கள், தனிப்பட்ட ஆவணங்கள் அல்லது இருப்பிடத் தரவு எதுவும் சேகரிக்கப்படுவதில்லை.'
            : 'Privacy-preserving event diagnostics active for Aspire1 closed beta. Zero passwords, private documents, or sensitive data are collected.'}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            marginBottom: '14px',
            padding: '12px 14px',
            borderRadius: '12px',
            backgroundColor: '#151C33',
            border: '2px solid #000000',
          }}
        >
          <div>
            <div style={{ fontSize: '13px', fontWeight: 800, color: '#F8FAFC' }}>
              {isTamil ? 'பீட்டா பகுப்பாய்வு பங்கேற்பு' : 'Beta Analytics Participation'}
            </div>
            <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 600 }}>
              {isBetaAnalyticsEnabled ? (isTamil ? 'இயக்கப்பட்டுள்ளது (செயலில்)' : 'Active (Opt-In)') : (isTamil ? 'முடக்கப்பட்டது' : 'Disabled')}
            </div>
          </div>
          <button
            onClick={() => setBetaAnalyticsEnabled(!isBetaAnalyticsEnabled)}
            className={`codedex-btn ${isBetaAnalyticsEnabled ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
            style={{
              padding: '7px 14px',
              borderRadius: '10px',
              fontSize: '12px',
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            {isBetaAnalyticsEnabled ? (isTamil ? 'இயக்குகிறது ✓' : 'Enabled ✓') : (isTamil ? 'முடக்கு' : 'Disabled')}
          </button>
        </div>

        {/* Beta Reset Action for Testing */}
        {!showResetConfirm ? (
          <button
            onClick={() => setShowResetConfirm(true)}
            className="codedex-btn codedex-btn-dark"
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: '10px',
              fontSize: '12px',
              fontWeight: 800,
              textAlign: 'center',
            }}
          >
            🔄 {isTamil ? 'பீட்டா அமர்வை மீட்டமை (சோதனை முறை)' : 'Reset Beta Session (Moderator / Test Mode)'}
          </button>
        ) : (
          <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: '#151C33', border: '2.5px solid #FFC759', boxShadow: '4px 4px 0px #000000' }}>
            <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#F8FAFC', marginBottom: '10px' }}>
              {isTamil ? 'சோதனை அமர்வு நிகழ்வுகளை மீட்டமைக்கவா?' : 'Reset test events and assign fresh participant ID?'}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="codedex-btn codedex-btn-dark"
                style={{ flex: 1, padding: '8px', borderRadius: '8px', fontSize: '12px', fontWeight: 800 }}
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  const res = await resetBetaData();
                  setResetMessage(res.message);
                  setShowResetConfirm(false);
                  setTimeout(() => setResetMessage(''), 3000);
                }}
                className="codedex-btn codedex-btn-gold"
                style={{ flex: 1, padding: '8px', borderRadius: '8px', fontSize: '12px', fontWeight: 900 }}
              >
                Confirm Reset
              </button>
            </div>
          </div>
        )}

        {resetMessage && (
          <div style={{ marginTop: '10px', fontSize: '12px', fontWeight: 800, color: '#4ADE80', textAlign: 'center' }}>
            ✓ {resetMessage}
          </div>
        )}
      </div>

      {/* SECTION 3: ACCOUNT & DATA MANAGEMENT */}
      <div
        style={{
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderRadius: '18px',
          padding: '20px',
          boxShadow: '6px 6px 0px #000000',
          color: '#F8FAFC',
        }}
      >
        <h2 style={{ fontSize: '12px', fontWeight: 900, color: '#CBD5E1', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '14px' }}>
          {isTamil ? 'கணக்கு & தரவு மேலாண்மை' : 'Account & Data Controls'}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Export Data Button */}
          <button
            onClick={handleExportData}
            disabled={isExporting}
            className="codedex-btn codedex-btn-gold"
            style={{
              padding: '12px 18px',
              borderRadius: '12px',
              fontSize: '13px',
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span>📥 {isTamil ? 'அனைத்து தரவுகளையும் பதிவிறக்கு (JSON)' : 'Export Complete User Data (JSON)'}</span>
            <span>{isExporting ? '...' : '→'}</span>
          </button>

          {/* Delete Account Button */}
          {!showDeleteConfirm ? (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="codedex-btn"
              style={{
                padding: '12px 18px',
                borderRadius: '12px',
                backgroundColor: '#3B0D12',
                border: '2.5px solid #000000',
                boxShadow: '4px 4px 0px #000000',
                color: '#FCA5A5',
                fontSize: '13px',
                fontWeight: 900,
                textAlign: 'left',
              }}
            >
              🗑️ {isTamil ? 'கணக்கை நீக்குக (Delete Account)' : 'Delete Account & Purge Data'}
            </button>
          ) : (
            <div
              style={{
                backgroundColor: '#2A0B10',
                border: '2.5px solid #EF4444',
                boxShadow: '4px 4px 0px #000000',
                borderRadius: '14px',
                padding: '16px',
              }}
            >
              <h4 style={{ fontSize: '14px', fontWeight: 900, color: '#FCA5A5', margin: '0 0 6px 0' }}>
                {isTamil ? 'நிச்சயமாக கணக்கை நீக்க விரும்புகிறீர்களா?' : 'Are you completely sure?'}
              </h4>
              <p style={{ fontSize: '12.5px', color: '#F8FAFC', margin: '0 0 14px 0', lineHeight: 1.45 }}>
                {isTamil
                  ? 'உங்கள் சுயவிவரம், கற்றல் முன்னேற்றம், தவறுகள் மற்றும் தினசரி திட்டம் அனைத்தும் நிரந்தரமாக நீக்கப்படும்.'
                  : 'This will permanently delete your profile, study progress, mistake records, and daily plans. This action cannot be undone.'}
              </p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => {
                    setShowDeleteConfirm(false);
                    setDeleteError('');
                  }}
                  className="codedex-btn codedex-btn-dark"
                  style={{
                    flex: 1,
                    height: '40px',
                    borderRadius: '10px',
                    fontSize: '12px',
                    fontWeight: 800,
                  }}
                >
                  {isTamil ? 'ரத்து' : 'Cancel'}
                </button>
                <button
                  onClick={handleDeleteAccount}
                  className="codedex-btn"
                  style={{
                    flex: 1,
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: '#EF4444',
                    border: '2.5px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    fontWeight: 900,
                  }}
                >
                  {isTamil ? 'ஆம், நிரந்தரமாக நீக்கு' : 'Confirm Deletion'}
                </button>
              </div>
              {deleteError && (
                <div
                  role="status"
                  style={{
                    marginTop: '10px',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    backgroundColor: '#3B0D12',
                    border: '2px solid #F87171',
                    color: '#FCA5A5',
                    fontSize: '12px',
                    fontWeight: 700,
                  }}
                >
                  {deleteError}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
