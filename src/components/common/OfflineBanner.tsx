import React, { useState, useEffect } from 'react';
import { WifiOff, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const OfflineBanner: React.FC = () => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [showRestored, setShowRestored] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      setShowRestored(true);
      const timer = setTimeout(() => setShowRestored(false), 3500);
      return () => clearTimeout(timer);
    };
    const handleOffline = () => {
      setIsOffline(true);
      setShowRestored(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (showRestored) {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          backgroundColor: '#0d2218',
          borderBottom: '1px solid #1b4332',
          padding: '8px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontSize: '12px',
          fontFamily: 'JetBrains Mono, monospace',
          color: '#4ade80',
          position: 'sticky',
          top: 0,
          zIndex: 999,
        }}
      >
        <CheckCircle2 style={{ width: 14, height: 14, color: '#22c55e' }} />
        <span>
          {isTamil
            ? 'இணைப்பு மீண்டும் கிடைத்தது — உங்கள் முன்னேற்றம் கிளவுட்டுடன் ஒத்திசைக்கப்பட்டது.'
            : 'Online Restored — Local study progress synchronized with cloud.'}
        </span>
      </div>
    );
  }

  if (!isOffline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="offline-banner"
      style={{
        backgroundColor: '#1E1B13',
        borderBottom: '1px solid rgba(214, 168, 79, 0.4)',
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        fontSize: '12px',
        fontFamily: 'JetBrains Mono, monospace',
        color: '#D6A84F',
        position: 'sticky',
        top: 0,
        zIndex: 999,
      }}
    >
      <WifiOff style={{ width: 14, height: 14, color: '#f59e0b' }} />
      <span>
        {isTamil
          ? 'ஆஃப்லைன் முறை செயலில் உள்ளது — 100% பாடத்திட்ட புத்தகங்கள், மாதிரி வினாக்கள் & குறிப்பேடு சாதனத்தில் தயார்.'
          : "Offline Mode Active — 100% of Syllabus Books, Practice PYQs & Mistake Notebook remain accessible locally."}
      </span>
      <span
        style={{
          fontSize: '10px',
          padding: '2px 6px',
          backgroundColor: 'rgba(214, 168, 79, 0.15)',
          border: '1px solid rgba(214, 168, 79, 0.3)',
          borderRadius: '4px',
          marginLeft: '4px',
        }}
      >
        {isTamil ? 'சுய சேமிப்பு' : 'Auto-Sync'}
      </span>
    </div>
  );
};
