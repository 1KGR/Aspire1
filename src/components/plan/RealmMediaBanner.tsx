import React, { useState } from 'react';
import { RealmId, REALM_CATALOG } from '../../services/realmAssetService';
import { Sparkles, Film, Image as ImageIcon } from 'lucide-react';

interface RealmMediaBannerProps {
  realmId: RealmId;
  height?: number;
  className?: string;
  showOverlayText?: boolean;
  showBadges?: boolean;
}

export const RealmMediaBanner: React.FC<RealmMediaBannerProps> = ({
  realmId,
  height = 180,
  className = '',
  showOverlayText = false,
  showBadges = true,
}) => {
  const meta = REALM_CATALOG[realmId] || REALM_CATALOG.polity;
  const [videoError, setVideoError] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Fallback SVG retro pixel landscapes tailored for each realm
  const renderFallbackSvg = () => {
    switch (realmId) {
      case 'polity':
        return (
          <svg viewBox="0 0 600 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="polityBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0B1021" />
                <stop offset="60%" stopColor="#151E3D" />
                <stop offset="100%" stopColor="#251F3A" />
              </linearGradient>
              <linearGradient id="goldGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFC759" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <rect width="600" height="200" fill="url(#polityBg)" />
            {/* Retro Pixel Stars */}
            <circle cx="45" cy="25" r="2" fill="#FFC759" opacity="0.8" />
            <circle cx="120" cy="40" r="1.5" fill="#FFFFFF" opacity="0.6" />
            <circle cx="210" cy="20" r="2.5" fill="#8FDCE7" opacity="0.7" />
            <circle cx="340" cy="35" r="2" fill="#FFC759" opacity="0.9" />
            <circle cx="480" cy="22" r="1.5" fill="#FFFFFF" opacity="0.7" />
            <circle cx="550" cy="45" r="2.5" fill="#3BCA6D" opacity="0.8" />
            {/* Grand Constitutional Pillars (Isometric Neo-Brutalist) */}
            <g transform="translate(180, 50)">
              {/* Central Dome */}
              <path d="M 90 60 Q 120 15 150 60 Z" fill="#FFC759" stroke="#000000" strokeWidth="3" />
              <rect x="116" y="5" width="8" height="15" fill="#3BCA6D" stroke="#000" strokeWidth="2" />
              {/* Assembly Base */}
              <rect x="30" y="60" width="180" height="15" fill="#1E294B" stroke="#000" strokeWidth="3" />
              {/* Pillars */}
              <rect x="45" y="75" width="16" height="55" fill="#FFC759" stroke="#000" strokeWidth="2.5" />
              <rect x="75" y="75" width="16" height="55" fill="#FFC759" stroke="#000" strokeWidth="2.5" />
              <rect x="105" y="75" width="16" height="55" fill="#FFC759" stroke="#000" strokeWidth="2.5" />
              <rect x="135" y="75" width="16" height="55" fill="#FFC759" stroke="#000" strokeWidth="2.5" />
              <rect x="165" y="75" width="16" height="55" fill="#FFC759" stroke="#000" strokeWidth="2.5" />
              {/* Grand Pedestal */}
              <rect x="15" y="130" width="210" height="20" fill="#0E1424" stroke="#000" strokeWidth="3" />
            </g>
            {/* Scales of Justice Badge */}
            <circle cx="80" cy="110" r="32" fill="#151C33" stroke="#000" strokeWidth="3" />
            <text x="80" y="117" fontSize="26" textAnchor="middle">⚖️</text>
            {/* Indian Constitution Scroll */}
            <circle cx="510" cy="110" r="32" fill="#151C33" stroke="#000" strokeWidth="3" />
            <text x="510" y="117" fontSize="26" textAnchor="middle">📜</text>
          </svg>
        );

      case 'sangam':
        return (
          <svg viewBox="0 0 600 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="sangamBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#081A14" />
                <stop offset="70%" stopColor="#102E23" />
                <stop offset="100%" stopColor="#1C422C" />
              </linearGradient>
            </defs>
            <rect width="600" height="200" fill="url(#sangamBg)" />
            {/* Keezhadi Terracotta Layers & Vaigai Waves */}
            <path d="M 0 150 Q 150 130 300 150 T 600 150 L 600 200 L 0 200 Z" fill="#0C1B14" stroke="#000" strokeWidth="3" />
            <path d="M 0 165 Q 120 155 240 170 T 480 165 T 600 170 L 600 200 L 0 200 Z" fill="#2E7D52" opacity="0.4" />
            {/* Madurai Meenakshi Temple Gopuram Silhouette */}
            <g transform="translate(240, 35)">
              <polygon points="60,20 20,120 100,120" fill="#3BCA6D" stroke="#000" strokeWidth="3" />
              <rect x="55" y="8" width="10" height="14" fill="#FFC759" stroke="#000" strokeWidth="2" />
              <line x1="30" y1="50" x2="90" y2="50" stroke="#000" strokeWidth="2" />
              <line x1="25" y1="80" x2="95" y2="80" stroke="#000" strokeWidth="2" />
            </g>
            {/* Keezhadi Terracotta Pot */}
            <circle cx="100" cy="115" r="30" fill="#162E23" stroke="#000" strokeWidth="3" />
            <text x="100" y="122" fontSize="24" textAnchor="middle">🏺</text>
            {/* Tamil Vowel 'அ' Palm Leaf Scroll */}
            <circle cx="490" cy="115" r="30" fill="#162E23" stroke="#000" strokeWidth="3" />
            <text x="490" y="122" fontSize="24" textAnchor="middle">அ</text>
          </svg>
        );

      case 'aptitude':
        return (
          <svg viewBox="0 0 600 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="aptBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#08141C" />
                <stop offset="60%" stopColor="#0E2333" />
                <stop offset="100%" stopColor="#14344D" />
              </linearGradient>
            </defs>
            <rect width="600" height="200" fill="url(#aptBg)" />
            {/* Isometric Matrix Grid Lines */}
            <line x1="0" y1="50" x2="600" y2="50" stroke="rgba(143, 220, 231, 0.15)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="0" y1="100" x2="600" y2="100" stroke="rgba(143, 220, 231, 0.2)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="0" y1="150" x2="600" y2="150" stroke="rgba(143, 220, 231, 0.25)" strokeWidth="1" strokeDasharray="4 4" />
            {/* Rotating Gear / Clockwork Center */}
            <g transform="translate(250, 45)">
              <circle cx="50" cy="50" r="42" fill="#0E2433" stroke="#000" strokeWidth="3" />
              <circle cx="50" cy="50" r="26" fill="#8FDCE7" stroke="#000" strokeWidth="2.5" />
              <circle cx="50" cy="50" r="10" fill="#FFC759" stroke="#000" strokeWidth="2" />
            </g>
            {/* Mathematical Formulas floating */}
            <circle cx="90" cy="100" r="30" fill="#11293C" stroke="#000" strokeWidth="3" />
            <text x="90" y="106" fontSize="18" fill="#8FDCE7" fontWeight="bold" textAnchor="middle">π • √x</text>
            <circle cx="500" cy="100" r="30" fill="#11293C" stroke="#000" strokeWidth="3" />
            <text x="500" y="106" fontSize="18" fill="#FFC759" fontWeight="bold" textAnchor="middle">25/25</text>
          </svg>
        );

      case 'geography':
        return (
          <svg viewBox="0 0 600 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="geoBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#100C1E" />
                <stop offset="60%" stopColor="#1C1536" />
                <stop offset="100%" stopColor="#2D1F52" />
              </linearGradient>
            </defs>
            <rect width="600" height="200" fill="url(#geoBg)" />
            {/* Western Ghats Peaks Silhouette */}
            <polygon points="50,180 140,70 230,180" fill="#1B1433" stroke="#000" strokeWidth="3" />
            <polygon points="180,180 290,50 400,180" fill="#2C2054" stroke="#000" strokeWidth="3" />
            <polygon points="350,180 440,90 530,180" fill="#191230" stroke="#000" strokeWidth="3" />
            {/* Coromandel Lighthouse */}
            <g transform="translate(480, 70)">
              <polygon points="20,10 5,80 35,80" fill="#FFC759" stroke="#000" strokeWidth="2.5" />
              <rect x="14" y="2" width="12" height="10" fill="#FF5757" stroke="#000" strokeWidth="2" />
              <circle cx="20" cy="6" r="3" fill="#FFF" />
            </g>
            <circle cx="90" cy="110" r="28" fill="#1C1438" stroke="#000" strokeWidth="3" />
            <text x="90" y="117" fontSize="24" textAnchor="middle">⛰️</text>
          </svg>
        );
    }
  };

  return (
    <div
      className={`codedex-card-raised relative w-full overflow-hidden ${className}`}
      style={{
        height: `${height}px`,
        border: '3px solid #000000',
        borderRadius: '20px',
        boxShadow: '5px 5px 0px #000000',
        background: meta.bgGradient,
      }}
    >
      {/* 1. Video Layer: Try loading Google Flow video if present */}
      {!videoError ? (
        <video
          src={meta.videoUrl}
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoError(true)}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
      ) : !imageError ? (
        /* 2. Image Layer: Try loading Google Flow image if present */
        <img
          src={meta.imageUrl}
          alt={meta.nameEn}
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
      ) : (
        /* 3. High-Fidelity Retro SVG Pixel Landscape Fallback */
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
          {renderFallbackSvg()}
        </div>
      )}

      {/* Retro CRT Scanline & Grain Texture */}
      <div
        className="absolute inset-0 pointer-events-none z-10 opacity-30"
        style={{
          backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.4) 50%)',
          backgroundSize: '100% 4px',
        }}
      />

      {/* Top Banner Tag: Google Flow Ready Indicator */}
      {showBadges && (
        <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
          <span
            className="codedex-pill"
            style={{
              background: meta.accentColor,
              color: '#000000',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              fontSize: '10px',
              fontWeight: 900,
            }}
          >
            <span>{meta.icon}</span>
            <span>{meta.badge}</span>
          </span>

          {!videoError ? (
            <span className="codedex-pill bg-black/80 text-emerald-400 border border-black text-[9px] font-mono font-bold flex items-center gap-1">
              <Film size={10} /> FLOW VIDEO
            </span>
          ) : !imageError ? (
            <span className="codedex-pill bg-black/80 text-cyan-400 border border-black text-[9px] font-mono font-bold flex items-center gap-1">
              <ImageIcon size={10} /> FLOW MEDIA
            </span>
          ) : (
            <span className="codedex-pill bg-black/80 text-amber-300 border border-black text-[9px] font-mono font-bold flex items-center gap-1">
              <Sparkles size={10} /> FLOW READY
            </span>
          )}
        </div>
      )}

      {/* Bottom Title Bar Overlay */}
      {showOverlayText && (
        <div className="absolute bottom-0 inset-x-0 z-20 p-3 sm:p-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex items-end justify-between gap-3">
          <div>
            <span
              className="codedex-pixel block text-[9px] text-[#8FDCE7] tracking-wider uppercase mb-1"
            >
              {meta.nameEn}
            </span>
            <h3 className="text-sm sm:text-base font-black text-white leading-tight font-headline">
              {meta.nameTa}
            </h3>
          </div>
          <div className="codedex-pill bg-[#FFC759] text-black shrink-0 hidden sm:inline-flex">
            <span>🎁</span>
            <span>+50 XP</span>
          </div>
        </div>
      )}
    </div>
  );
};
