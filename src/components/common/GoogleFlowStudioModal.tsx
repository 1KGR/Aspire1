import React, { useState } from 'react';
import { RealmId, REALM_CATALOG } from '../../services/realmAssetService';
import { RealmMediaBanner } from '../plan/RealmMediaBanner';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { X, Copy, Check, Sparkles, Film, Image as ImageIcon, Upload, Play, Info } from 'lucide-react';

interface GoogleFlowStudioModalProps {
  initialRealmId?: RealmId;
  onClose: () => void;
  onAssetUploaded?: (realmId: RealmId, url: string, type: 'video' | 'image') => void;
}

interface RealmPromptSpec {
  realmId: RealmId;
  nameEn: string;
  nameTa: string;
  targetFolder: string;
  targetFileName: string;
  videoPrompt: string;
  imagePrompt: string;
  negativePrompt: string;
  aspectRatio: string;
  styleKeywords: string[];
}

const FLOW_PROMPT_SPECS: Record<RealmId, RealmPromptSpec> = {
  polity: {
    realmId: 'polity',
    nameEn: 'Citadel of Indian Polity',
    nameTa: 'இந்திய அரசியல் சாசனக் கோட்டை',
    targetFolder: 'public/assets/realms/polity/',
    targetFileName: 'banner.mp4 (or banner.png)',
    videoPrompt:
      'Cinematic 16-bit retro pixel art animation loop, grand ancient Indian constitutional assembly hall with majestic neo-brutalist pillars, glowing scales of justice floating in the air, golden parchment scroll with royal seal on a marble pedestal, dramatic midnight blue and warm amber lighting, retro SNES RPG aesthetic, smooth looping video, ultra-clean line work, 16:9 aspect ratio.',
    imagePrompt:
      'Isometric 2.5D retro pixel art floating island of the Indian Constitution Citadel, marble parliament dome with Ashoka lions, floating scales of justice, ancient pillars, gold seal, deep obsidian sky with twinkling 8-bit stars, Neo-Brutalist hard borders, vibrant sovereign gold and cyan accents, 16:9.',
    negativePrompt:
      'blurry, 3D photorealistic, modern computer screens, low resolution, messy pixels, text watermark, oversaturated blur, distorted geometry.',
    aspectRatio: '16:9 Landscape (1920x1080 or 1280x720)',
    styleKeywords: ['16-bit SNES Pixel Art', 'Neo-Brutalism', 'Isometric RPG', 'Lo-Fi Nostalgia'],
  },
  sangam: {
    realmId: 'sangam',
    nameEn: 'Valley of Sangam Literature & Heritage',
    nameTa: 'சங்க இலக்கியம் & தொல்லியல் பள்ளத்தாக்கு',
    targetFolder: 'public/assets/realms/sangam/',
    targetFileName: 'banner.mp4 (or banner.png)',
    videoPrompt:
      'Cinematic retro 16-bit pixel art animation loop of ancient Tamil Nadu heritage, Keezhadi terracotta excavation trench with ancient pottery, Vaigai river flowing gently, distant Madurai temple gopuram silhouette under twilight emerald sky, ancient palm-leaf manuscripts (olai chuvadi) on wooden table, Studio Ghibli retro palette, looping motion, 16:9 aspect ratio.',
    imagePrompt:
      'Isometric 2.5D pixel art floating realm of ancient Tamil Sangam academy, river Vaigai with wooden sailing boats, Keezhadi excavation trenches, giant stone Thiruvalluvar statue silhouette, terracotta urns, vibrant emerald green and warm terracotta orange palette, crisp black outlines, 16:9.',
    negativePrompt:
      'blurry, modern buildings, asphalt roads, electric poles, low quality, artifacting, modern clothing.',
    aspectRatio: '16:9 Landscape (1920x1080 or 1280x720)',
    styleKeywords: ['Ancient Sangam Era', 'Terracotta Keezhadi', 'Studio Ghibli Pixel Art', 'Retro RPG'],
  },
  aptitude: {
    realmId: 'aptitude',
    nameEn: 'Labyrinth of Aptitude & Reasoning',
    nameTa: 'கணித புதிர் & பகுத்தறிவு பிரமை',
    targetFolder: 'public/assets/realms/aptitude/',
    targetFileName: 'banner.mp4 (or banner.png)',
    videoPrompt:
      'Retro cyber-arcade isometric puzzle maze, floating neon cyan gears and brass clockwork mechanisms rotating smoothly, glowing mathematical formulas and geometric crystals floating in space, deep navy obsidian backdrop, clean pixel art neo-brutalist game aesthetic, seamless looping animation, 16:9 aspect ratio.',
    imagePrompt:
      'Isometric 2.5D pixel art labyrinth of mathematics and mental ability, giant glowing neon gears, clockwork time dials, glowing numbers (25/25, π, √x), geometric crystal pyramids, dark obsidian arcade stage, high contrast cyan and gold lighting, 16:9.',
    negativePrompt:
      'chaotic, messy doodle, unreadable symbols, blurry 3D render, low frame rate, noisy textures.',
    aspectRatio: '16:9 Landscape (1920x1080 or 1280x720)',
    styleKeywords: ['Cyber-Clockwork', 'Arcade Puzzle Grid', 'Chronomancy Math', 'Neon Cyan Glow'],
  },
  geography: {
    realmId: 'geography',
    nameEn: 'Highlands of Tamil Nadu Geography',
    nameTa: 'தமிழ்நாடு புவியியல் & இயற்கை சிகரங்கள்',
    targetFolder: 'public/assets/realms/geography/',
    targetFileName: 'banner.mp4 (or banner.png)',
    videoPrompt:
      'Scenic pixel art landscape of Tamil Nadu Western Ghats, misty mountain peaks with tea plantation terraces, a classic coastal lighthouse on the Coromandel coast with beam sweeping over starry ocean, retro 90s Japanese RPG world map look, vibrant purple and deep navy twilight, looping night sky, 16:9 aspect ratio.',
    imagePrompt:
      'Isometric 2.5D pixel art floating island of Tamil Nadu geography, Anamudi mountain peak, tea estates, Cauvery waterfall, Coromandel lighthouse on rocky coast, starry retro sky, lush green and deep twilight purple palette, 16:9.',
    negativePrompt:
      'foggy gray, flat lighting, barren desert, realistic photography, watermark, overexposed.',
    aspectRatio: '16:9 Landscape (1920x1080 or 1280x720)',
    styleKeywords: ['Western Ghats', 'Coromandel Lighthouse', 'Scenic 16-Bit Vista', 'Ghibli Atmosphere'],
  },
};

export const GoogleFlowStudioModal: React.FC<GoogleFlowStudioModalProps> = ({
  initialRealmId = 'polity',
  onClose,
  onAssetUploaded,
}) => {
  const [selectedRealm, setSelectedRealm] = useState<RealmId>(initialRealmId);
  const [copiedType, setCopiedType] = useState<'video' | 'image' | null>(null);
  const [previewMediaUrl, setPreviewMediaUrl] = useState<string | null>(null);
  const [previewMediaType, setPreviewMediaType] = useState<'video' | 'image'>('video');

  const currentSpec = FLOW_PROMPT_SPECS[selectedRealm] || FLOW_PROMPT_SPECS.polity;

  const handleCopyPrompt = (text: string, type: 'video' | 'image') => {
    arcadeAudio.play('click');
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    arcadeAudio.play('pop');
    const url = URL.createObjectURL(file);
    const isVideo = file.type.startsWith('video');
    setPreviewMediaUrl(url);
    setPreviewMediaType(isVideo ? 'video' : 'image');

    if (onAssetUploaded) {
      onAssetUploaded(selectedRealm, url, isVideo ? 'video' : 'image');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="flow-studio-title"
    >
      <div
        className="w-full max-w-2xl bg-[#0E1424] text-white border-[3px] border-black rounded-3xl p-5 sm:p-6 shadow-[8px_8px_0px_#000] relative flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
        style={{ boxSizing: 'border-box' }}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between pb-3 border-b-2 border-black">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#8FDCE7] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center text-xl text-black">
              🎬
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="codedex-pixel text-[9px] text-[#8FDCE7] tracking-wider uppercase">
                  GOOGLE FLOW MEDIA STUDIO
                </span>
                <span className="codedex-pill bg-[#3BCA6D] text-black text-[9px] font-black py-0.5 px-2">
                  VEO & IMAGEN READY
                </span>
              </div>
              <h2 id="flow-studio-title" className="text-base sm:text-lg font-black font-headline text-white mt-0.5">
                Codédex Video & Photo Production Center
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              arcadeAudio.play('pop');
              onClose();
            }}
            className="codedex-btn codedex-btn-dark w-9 h-9 min-h-[36px] min-w-[36px] p-0"
            aria-label="Close Studio"
          >
            <X size={18} />
          </button>
        </div>

        {/* Realm Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {(['polity', 'sangam', 'aptitude', 'geography'] as RealmId[]).map((rId) => {
            const rMeta = REALM_CATALOG[rId];
            const isSelected = selectedRealm === rId;
            return (
              <button
                key={rId}
                onClick={() => {
                  setSelectedRealm(rId);
                  setPreviewMediaUrl(null);
                  arcadeAudio.play('click');
                }}
                className={`codedex-btn ${isSelected ? 'codedex-btn-gold' : 'codedex-btn-dark'} py-2 px-3 text-xs whitespace-nowrap`}
              >
                <span>{rMeta.icon}</span>
                <span>{rMeta.nameEn.split(' ')[0]} {rMeta.nameEn.split(' ')[2] || ''}</span>
              </button>
            );
          })}
        </div>

        {/* Live Banner Preview */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-black uppercase text-slate-400">
              LIVE BANNER PREVIEW ({currentSpec.nameEn})
            </span>
            <span className="text-[10px] font-mono text-[#8FDCE7]">
              Destination: {currentSpec.targetFolder}{currentSpec.targetFileName}
            </span>
          </div>

          {previewMediaUrl ? (
            <div className="relative rounded-2xl overflow-hidden border-[2.5px] border-black shadow-[4px_4px_0px_#000] h-40 bg-black">
              {previewMediaType === 'video' ? (
                <video src={previewMediaUrl} autoPlay loop muted playsInline className="w-full h-full object-cover" />
              ) : (
                <img src={previewMediaUrl} alt="Preview" className="w-full h-full object-cover" />
              )}
              <div className="absolute top-2 right-2">
                <button
                  onClick={() => setPreviewMediaUrl(null)}
                  className="codedex-btn codedex-btn-dark py-1 px-2 text-[10px]"
                >
                  Reset Preview
                </button>
              </div>
            </div>
          ) : (
            <RealmMediaBanner realmId={selectedRealm} height={160} />
          )}
        </div>

        {/* Prompt Recipe 1: Text-to-Video Loop (Google Flow / Veo) */}
        <div className="codedex-card p-4 bg-[#141B2D]">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Film size={16} className="text-[#3BCA6D]" />
              <span className="text-xs font-headline font-black text-white">
                1. Text-to-Video Looping Prompt (Veo / Google Flow)
              </span>
            </div>
            <button
              onClick={() => handleCopyPrompt(currentSpec.videoPrompt, 'video')}
              className="codedex-btn codedex-btn-green py-1 px-3 text-[11px]"
            >
              {copiedType === 'video' ? <Check size={13} /> : <Copy size={13} />}
              <span>{copiedType === 'video' ? 'Copied!' : 'Copy Video Prompt'}</span>
            </button>
          </div>

          <p className="text-xs text-slate-300 font-mono bg-[#0B101E] p-3 rounded-xl border border-black leading-relaxed select-all">
            {currentSpec.videoPrompt}
          </p>
        </div>

        {/* Prompt Recipe 2: Text-to-Image (Google Flow / Imagen 3) */}
        <div className="codedex-card p-4 bg-[#141B2D]">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <ImageIcon size={16} className="text-[#8FDCE7]" />
              <span className="text-xs font-headline font-black text-white">
                2. Text-to-Image / Island Map Prompt (Imagen 3 / Google Flow)
              </span>
            </div>
            <button
              onClick={() => handleCopyPrompt(currentSpec.imagePrompt, 'image')}
              className="codedex-btn codedex-btn-cyan py-1 px-3 text-[11px]"
            >
              {copiedType === 'image' ? <Check size={13} /> : <Copy size={13} />}
              <span>{copiedType === 'image' ? 'Copied!' : 'Copy Image Prompt'}</span>
            </button>
          </div>

          <p className="text-xs text-slate-300 font-mono bg-[#0B101E] p-3 rounded-xl border border-black leading-relaxed select-all">
            {currentSpec.imagePrompt}
          </p>
        </div>

        {/* Direct Local Preview / Upload Test Action */}
        <div className="p-3.5 bg-[#11172A] border-2 border-black rounded-2xl flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Upload size={16} className="text-[#FFC759]" />
            <div>
              <span className="text-xs font-bold text-white block">Test Generated Media In-Browser</span>
              <span className="text-[10px] text-slate-400">Select .mp4 or .png from your device to preview instantly</span>
            </div>
          </div>

          <label className="codedex-btn codedex-btn-gold py-1.5 px-3.5 text-xs cursor-pointer">
            <span>Choose File</span>
            <input type="file" accept="video/mp4,image/*" onChange={handleFileSelect} className="hidden" />
          </label>
        </div>
      </div>
    </div>
  );
};
