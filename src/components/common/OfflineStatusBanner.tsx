/**
 * ASPIRE1 — OFFLINE STATUS BANNER (STAGE 9)
 * 
 * Calm, reassuring banner displayed when cellular or broadband connection drops:
 * - Emphasizes that core learning assets (Syllabus books, PYQs, Mistake Notebook) remain 100% accessible.
 * - Bilingual: Tamil and English.
 * - Automatically dismisses and flashes brief green sync confirmation when connection restores.
 */

import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const OfflineStatusBanner: React.FC = () => {
  const { uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [showRestoredNotice, setShowRestoredNotice] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleOffline = () => {
      setIsOffline(true);
      setShowRestoredNotice(false);
    };

    const handleOnline = () => {
      setIsOffline(false);
      setShowRestoredNotice(true);
      const timer = setTimeout(() => {
        setShowRestoredNotice(false);
      }, 4000);
      return () => clearTimeout(timer);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (!isOffline && !showRestoredNotice) {
    return null;
  }

  if (showRestoredNotice) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="w-full bg-[#0d2218] border-b border-[#1b4332] px-4 py-2 text-xs font-mono text-[#4ade80] flex items-center justify-between z-50 animate-fade-in"
      >
        <div className="flex items-center gap-2 max-w-5xl mx-auto w-full">
          <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0" />
          <span>
            {isTamil
              ? 'இணைப்பு மீண்டும் கிடைத்தது — கிளவுட் ஒத்திசைவு முடிந்தது.'
              : 'Connection Restored — Local progress synchronized with cloud.'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full bg-[#1e1708] border-b border-[#634812] px-4 py-2.5 text-xs font-mono text-[#fcd34d] flex items-center justify-between z-50 shadow-sm"
      data-testid="offline-status-banner"
    >
      <div className="flex items-center gap-2.5 max-w-5xl mx-auto w-full">
        <WifiOff className="w-4 h-4 text-[#f59e0b] shrink-0 animate-pulse" />
        <div className="flex-1 flex flex-wrap items-center justify-between gap-2">
          <span>
            {isTamil ? (
              <>
                <strong className="text-[#fbbf24]">ஆஃப்லைன் முறை:</strong> 100% பாடத்திட்ட புத்தகங்கள், மாதிரி வினாக்கள் & குறிப்பேடு சாதனத்தில் தயார்.
              </>
            ) : (
              <>
                <strong className="text-[#fbbf24]">Offline Study Active:</strong> Syllabus Books, Practice PYQs & Mistake Notebook remain 100% accessible locally.
              </>
            )}
          </span>
          <span className="text-[10px] text-[#f59e0b]/80 bg-[#f59e0b]/10 px-2 py-0.5 rounded border border-[#f59e0b]/30">
            {isTamil ? 'சுய சேமிப்பு செயலில்' : 'Auto-Sync on Reconnect'}
          </span>
        </div>
      </div>
    </div>
  );
};
