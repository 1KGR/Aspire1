import React, { useState } from 'react';
import {
  Printer,
  X,
  ShieldCheck,
  AlertTriangle,
  QrCode,
  MapPin,
  Calendar,
  Clock,
  User,
  Building,
  CheckCircle,
  Download,
  Flame,
  Sparkles,
  ExternalLink,
  PenTool,
  FileText,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';

export interface MockHallTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenOmrSheet?: () => void;
  onEnterExamMode?: () => void;
  asPage?: boolean;
}

export const TNPSC_EXAM_CENTERS = [
  {
    code: '0100',
    districtEn: 'Chennai',
    districtTa: 'சென்னை',
    venueEn: 'Government Arts College for Men (Autonomous)',
    venueTa: 'அரசு ஆடவர் கலைக் கல்லூரி (தன்னாட்சி)',
    addressEn: '329, Anna Salai, Nandanam, Chennai - 600035',
    addressTa: '329, அண்ணா சாலை, நந்தனம், சென்னை - 600035',
    landmarkEn: 'Opposite Nandanam Arts Metro Station',
    landmarkTa: 'நந்தனம் கலைக் கல்லூரி மெட்ரோ நிலையம் எதிரில்',
    hallEn: 'Hall No. 12 (Block B, First Floor)',
    hallTa: 'அறை எண். 12 (பி-தொகுதி, முதல் தளம்)',
    seatNo: 'B-14',
  },
  {
    code: '1000',
    districtEn: 'Madurai',
    districtTa: 'மதுரை',
    venueEn: 'The American College (Autonomous)',
    venueTa: 'அமெரிக்கன் கல்லூரி (தன்னாட்சி)',
    addressEn: 'Tallakulam, Madurai - 625002',
    addressTa: 'தல்லாகுளம், மதுரை - 625002',
    landmarkEn: 'Near Goripalayam Junction',
    landmarkTa: 'கோரிப்பாளையம் சந்திப்பு அருகில்',
    hallEn: 'Main Science Hall (Ground Floor)',
    hallTa: 'முதன்மை அறிவியல் அரங்கம் (தரைத்தளம்)',
    seatNo: 'M-22',
  },
  {
    code: '0200',
    districtEn: 'Coimbatore',
    districtTa: 'கோயம்புத்தூர்',
    venueEn: 'Government College of Technology (GCT)',
    venueTa: 'அரசு தொழில்நுட்பக் கல்லூரி (GCT)',
    addressEn: 'Thadagam Road, Coimbatore - 641013',
    addressTa: 'தடாகம் சாலை, கோயம்புத்தூர் - 641013',
    landmarkEn: 'Near Avila Convent',
    landmarkTa: 'அவிலா கான்வென்ட் அருகில்',
    hallEn: 'Civil Block Exam Hall 4',
    hallTa: 'கட்டுமான பொறியியல் தேர்வு கூடம் 4',
    seatNo: 'C-08',
  },
  {
    code: '2500',
    districtEn: 'Tiruchirappalli',
    districtTa: 'திருச்சிராப்பள்ளி',
    venueEn: "St. Joseph's College (Autonomous)",
    venueTa: 'புனித வளனார் தன்னாட்சிக் கல்லூரி',
    addressEn: 'College Road, Teppakulam, Tiruchirappalli - 620002',
    addressTa: 'கல்லூரி சாலை, தெப்பக்குளம், திருச்சி - 620002',
    landmarkEn: 'Near Rockfort Temple',
    landmarkTa: 'மலைக்கோட்டை அருகில்',
    hallEn: 'Arrupe Block Room 104',
    hallTa: 'அருபே தொகுதி அறை 104',
    seatNo: 'T-19',
  },
  {
    code: '2700',
    districtEn: 'Tirunelveli',
    districtTa: 'திருநெல்வேலி',
    venueEn: "St. Xavier's College (Autonomous)",
    venueTa: 'புனித சவேரியார் தன்னாட்சிக் கல்லூரி',
    addressEn: 'Palayamkottai, Tirunelveli - 627002',
    addressTa: 'பாளையங்கோட்டை, திருநெல்வேலி - 627002',
    landmarkEn: 'Near Palayamkottai Bus Stand',
    landmarkTa: 'பாளையங்கோட்டை பேருந்து நிலையம் அருகில்',
    hallEn: 'Centenary Block Hall 2',
    hallTa: 'நூற்றாண்டு தொகுதி கூடம் 2',
    seatNo: 'V-11',
  },
  {
    code: '2200',
    districtEn: 'Salem',
    districtTa: 'சேலம்',
    venueEn: 'Government Arts College (Autonomous)',
    venueTa: 'அரசு கலைக் கல்லூரி (தன்னாட்சி)',
    addressEn: 'Cherry Road, Hasthampatti, Salem - 636007',
    addressTa: 'செர்ரி சாலை, அஸ்தம்பட்டி, சேலம் - 636007',
    landmarkEn: 'Near Collectorate Camp Office',
    landmarkTa: 'ஆட்சியர் முகாம் அலுவலகம் அருகில்',
    hallEn: 'PG Auditorium Hall 1',
    hallTa: 'முதுகலை அரங்கம் கூடம் 1',
    seatNo: 'S-34',
  },
];

export const MockHallTicketModal: React.FC<MockHallTicketModalProps> = ({
  isOpen,
  onClose,
  onEnterExamMode,
  asPage,
}) => {
  const { currentUser, learningLanguage, setScreen } = useApp();
  const isTamil = learningLanguage === 'ta';

  // Configurable candidate parameters
  const [selectedCenterIdx, setSelectedCenterIdx] = useState<number>(0);
  const [community, setCommunity] = useState<string>('BC');
  const [pstmEligible, setPstmEligible] = useState<boolean>(true);
  const [examLanguage, setExamLanguage] = useState<'ta' | 'en'>(isTamil ? 'ta' : 'en');

  const currentCenter = TNPSC_EXAM_CENTERS[selectedCenterIdx] || TNPSC_EXAM_CENTERS[0];
  const candidateName = currentUser?.name?.trim() ? currentUser.name.toUpperCase() : 'K. SATHISH KUMAR';
  const registerNumber = '2401089204';
  const applicationNumber = 'TN2026-CCSE2-89204';

  if (!isOpen && !asPage) return null;

  const handlePrint = () => {
    arcadeAudio.play('buttonPress');
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleEnterExam = () => {
    arcadeAudio.play('buttonPress');
    onClose();
    if (onEnterExamMode) {
      onEnterExamMode();
    } else {
      setScreen('exam-mode');
    }
  };

  return (
    <div
      style={
        asPage
          ? {
              width: '100%',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '16px 16px 80px 16px',
              minHeight: 'calc(100vh - 120px)',
            }
          : {
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: 'rgba(0, 0, 0, 0.88)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
              animation: 'fadeIn 0.2s ease-out',
            }
      }
      role="dialog"
      aria-modal={!asPage}
    >
      {/* Modal Container */}
      <div
        className={asPage ? '' : 'codedex-card-raised'}
        style={{
          width: '100%',
          maxWidth: asPage ? '100%' : '1040px',
          maxHeight: asPage ? 'none' : '94vh',
          backgroundColor: '#FAF8F5',
          borderRadius: asPage ? '0px' : '16px',
          border: asPage ? 'none' : '3px solid #000000',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          display: 'flex',
          flexDirection: 'column',
          overflow: asPage ? 'visible' : 'hidden',
          color: '#1E1E1E',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Presidential Control Ribbon */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0B1120 0%, #162035 50%, #0B1120 100%)',
            padding: '14px 20px',
            borderBottom: '3px solid #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                backgroundColor: '#FFC759',
                border: '2px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                boxShadow: '2px 2px 0px #000000',
              }}
            >
              🏛️
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    backgroundColor: '#10B981',
                    color: '#000000',
                    border: '1.5px solid #000000',
                    fontWeight: 900,
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  OFFICIAL ADMIT CARD PORTAL
                </span>
                <span style={{ fontSize: '11px', color: '#FCD34D', fontWeight: 700 }}>
                  Notification No. 03/2026
                </span>
              </div>
              <h2 style={{ fontSize: '15px', fontWeight: 900, color: '#FFFFFF', margin: '2px 0 0', letterSpacing: '0.02em' }}>
                {isTamil
                  ? 'தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம் — தேர்வுக்கூட அனுமதிச் சீட்டு'
                  : 'Tamil Nadu Public Service Commission — Memorandum of Admission (Hall Ticket)'}
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-yellow"
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  color: '#000000',
                  fontSize: '12px',
                  fontWeight: 900,
                  border: '2px solid #000000',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: '3px 3px 0px #000000',
                }}
              >
                ← {isTamil ? 'முகப்புக்குத் திரும்பு' : 'Back to Dashboard'}
              </button>
            )}

            <button
              onClick={handlePrint}
              className="codedex-btn codedex-btn-crimson"
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                color: '#FFFFFF',
                fontSize: '12px',
                fontWeight: 900,
                border: '2px solid #000000',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '3px 3px 0px #000000',
              }}
            >
              <Printer size={14} />
              <span>{isTamil ? 'அச்சிடு (Print)' : 'Print Admit Card'}</span>
            </button>

            <button
              onClick={handleEnterExam}
              className="codedex-btn codedex-btn-gold"
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                color: '#000000',
                fontSize: '12px',
                fontWeight: 900,
                border: '2px solid #000000',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '3px 3px 0px #000000',
              }}
            >
              <PenTool size={14} />
              <span>{isTamil ? 'தேர்வு தொடங்கு' : 'Enter Exam Hall'}</span>
            </button>

            {!asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-dark"
                style={{
                  padding: '6px',
                  borderRadius: '8px',
                  color: '#CBD5E1',
                  border: '2px solid #000000',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '2px 2px 0px #000000',
                }}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Configuration Bar */}
        <div
          style={{
            backgroundColor: '#EFECE3',
            borderBottom: '1px solid #D8D0C0',
            padding: '10px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 800, color: '#3B3830' }}>
              ⚙️ {isTamil ? 'அனுமதிச் சீட்டு அமைப்புகள்:' : 'Configure Candidate Details:'}
            </span>

            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#666258', fontWeight: 600 }}>{isTamil ? 'மையம்:' : 'Center:'}</span>
              <select
                value={selectedCenterIdx}
                onChange={(e) => {
                  arcadeAudio.play('toggle');
                  setSelectedCenterIdx(Number(e.target.value));
                }}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #C7BFA8',
                  color: '#1E1E1E',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontSize: '12px',
                  fontWeight: 700,
                  outline: 'none',
                }}
              >
                {TNPSC_EXAM_CENTERS.map((c, idx) => (
                  <option key={c.code} value={idx}>
                    {c.code} - {c.districtEn} ({c.districtTa})
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#666258', fontWeight: 600 }}>{isTamil ? 'பிரிவு:' : 'Category:'}</span>
              <select
                value={community}
                onChange={(e) => {
                  arcadeAudio.play('toggle');
                  setCommunity(e.target.value);
                }}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #C7BFA8',
                  color: '#982B1C',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontSize: '12px',
                  fontWeight: 800,
                  outline: 'none',
                }}
              >
                <option value="OC">OC (General Turn)</option>
                <option value="BC">BC (Backward Class)</option>
                <option value="BCM">BCM (BC Muslim)</option>
                <option value="MBC">MBC / DNC</option>
                <option value="SC">SC (Scheduled Caste)</option>
                <option value="SCA">SCA (Arunthathiyar)</option>
                <option value="ST">ST (Scheduled Tribe)</option>
              </select>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', backgroundColor: '#FFFFFF', padding: '3px 8px', borderRadius: '6px', border: '1px solid #C7BFA8' }}>
              <input
                type="checkbox"
                checked={pstmEligible}
                onChange={(e) => {
                  arcadeAudio.play('toggle');
                  setPstmEligible(e.target.checked);
                }}
                style={{ accentColor: '#982B1C' }}
              />
              <span style={{ fontWeight: 800, color: '#1E1E1E' }}>PSTM (20% Tamil Medium)</span>
            </label>
          </div>

          <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#64748B' }}>
            BARCODE: *{registerNumber}*
          </span>
        </div>

        {/* Scrollable Printable Document Area */}
        <div style={{ flex: 1, overflowY: asPage ? 'visible' : 'auto', padding: '24px', backgroundColor: '#FAF8F5' }}>
          {/* THE OFFICIAL TNPSC CREDENTIAL SHEET */}
          <div
            className="codedex-card-raised"
            style={{
              position: 'relative',
              border: '3px solid #000000',
              padding: '28px',
              borderRadius: '8px',
              backgroundColor: '#FFFFFF',
              boxShadow: '6px 6px 0px #000000',
            }}
          >
            {/* Watermark Crest Background */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
                opacity: 0.04,
                userSelect: 'none',
              }}
            >
              <svg viewBox="0 0 100 100" style={{ width: '380px', height: '380px', color: '#982B1C' }} fill="currentColor">
                <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="4" />
                <path d="M50 14 L55 24 L68 24 L57 32 L61 44 L50 36 L39 44 L43 32 L32 24 L45 24 Z" />
                <path d="M35 80 L35 48 L65 48 L65 80 Z" fill="none" stroke="currentColor" strokeWidth="3" />
                <path d="M42 80 L42 58 L58 58 L58 80 Z" />
                <line x1="30" y1="80" x2="70" y2="80" stroke="currentColor" strokeWidth="4" />
              </svg>
            </div>

            {/* Official Commission Header */}
            <div style={{ textAlign: 'center', borderBottom: '2px solid #982B1C', paddingBottom: '16px', marginBottom: '18px', position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', marginBottom: '6px' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    border: '2px solid #982B1C',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#FEF3C7',
                    flexShrink: 0,
                  }}
                >
                  <svg viewBox="0 0 100 100" style={{ width: '44px', height: '44px', color: '#982B1C' }} fill="currentColor">
                    <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="50" cy="50" r="41" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <path d="M50 14 L55 24 L68 24 L57 32 L61 44 L50 36 L39 44 L43 32 L32 24 L45 24 Z" />
                    <path d="M35 80 L35 48 L65 48 L65 80 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                    <path d="M42 80 L42 58 L58 58 L58 80 Z" />
                    <line x1="30" y1="80" x2="70" y2="80" stroke="currentColor" strokeWidth="3" />
                  </svg>
                </div>
                <div>
                  <h1 style={{ fontSize: '18px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#982B1C', fontFamily: 'serif', margin: 0 }}>
                    TAMIL NADU PUBLIC SERVICE COMMISSION
                  </h1>
                  <h2 style={{ fontSize: '13px', fontWeight: 800, color: '#1E1E1E', margin: '2px 0 0' }}>
                    தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம், சென்னை - 600 003
                  </h2>
                </div>
              </div>

              <div style={{ marginTop: '8px', fontSize: '13px', fontFamily: 'serif', fontWeight: 900, color: '#7A1E11', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                MEMORANDUM OF ADMISSION (HALL TICKET)
              </div>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#3B3830', marginTop: '2px' }}>
                COMBINED CIVIL SERVICES EXAMINATION - II (GROUP II / IIA SERVICES) (PRELIMINARY EXAMINATION)
              </div>
              <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'monospace', marginTop: '2px' }}>
                NOTIFICATION NO. 03/2026 | COMMISSION ADVERTISEMENT DATE: 15-02-2026
              </div>
            </div>

            {/* Top Barcode Strip */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid #E2E8F0',
                paddingBottom: '10px',
                marginBottom: '16px',
                fontSize: '12px',
                fontFamily: 'monospace',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontWeight: 800, color: '#1E1E1E' }}>REG NO:</span>
                <span style={{ fontSize: '15px', fontWeight: 900, color: '#982B1C', backgroundColor: '#FEF3C7', padding: '2px 8px', borderRadius: '4px', border: '1px solid #FCD34D' }}>
                  {registerNumber}
                </span>
                {/* Realistic Barcode Lines */}
                <div style={{ height: '24px', display: 'flex', alignItems: 'center', gap: '2px', backgroundColor: '#FFFFFF', padding: '2px 8px', border: '1px solid #CBD5E1' }}>
                  <span style={{ width: '2px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '1px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '3px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '1px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '2px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '4px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '1px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '2px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '3px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '2px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '1px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '3px', height: '20px', backgroundColor: '#000000' }} />
                  <span style={{ width: '2px', height: '20px', backgroundColor: '#000000' }} />
                </div>
              </div>

              <div>
                <span style={{ fontWeight: 700, color: '#64748B' }}>APPLICATION NO: </span>
                <span style={{ fontWeight: 800, color: '#1E1E1E' }}>{applicationNumber}</span>
              </div>
            </div>

            {/* Candidate Credentials Matrix with Official Photo & QR */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px', gap: '16px', border: '1px solid #CBD5E1', borderRadius: '6px', overflow: 'hidden', marginBottom: '16px' }}>
              {/* Left Candidate Data Grid */}
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11.5px' }}>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
                    <td style={{ padding: '7px 10px', fontWeight: 800, color: '#982B1C', width: '38%' }}>
                      NAME OF THE CANDIDATE / தேர்வர் பெயர்:
                    </td>
                    <td style={{ padding: '7px 10px', fontWeight: 900, color: '#0F172A', fontSize: '13px' }}>
                      {candidateName}
                    </td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '7px 10px', fontWeight: 800, color: '#982B1C' }}>
                      DATE OF BIRTH / பிறந்த தேதி:
                    </td>
                    <td style={{ padding: '7px 10px', fontWeight: 700, color: '#1E1E1E' }}>
                      15/04/1998 (28 Yrs)
                    </td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
                    <td style={{ padding: '7px 10px', fontWeight: 800, color: '#982B1C' }}>
                      FATHER'S NAME / தந்தை பெயர்:
                    </td>
                    <td style={{ padding: '7px 10px', fontWeight: 700, color: '#1E1E1E' }}>
                      P. KUMARESAN
                    </td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '7px 10px', fontWeight: 800, color: '#982B1C' }}>
                      GENDER / பாலினம்:
                    </td>
                    <td style={{ padding: '7px 10px', fontWeight: 700, color: '#1E1E1E' }}>
                      MALE (ஆண்)
                    </td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
                    <td style={{ padding: '7px 10px', fontWeight: 800, color: '#982B1C' }}>
                      COMMUNITY / வகுப்புப் பிரிவு:
                    </td>
                    <td style={{ padding: '7px 10px', fontWeight: 900, color: '#982B1C' }}>
                      {community} (Backward Class)
                    </td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '7px 10px', fontWeight: 800, color: '#982B1C' }}>
                      PSTM QUOTA / தமிழ்வழி ஒதுக்கீடு:
                    </td>
                    <td style={{ padding: '7px 10px', fontWeight: 800, color: pstmEligible ? '#059669' : '#DC2626' }}>
                      {pstmEligible ? 'YES (ELIGIBLE - 20% QUOTA)' : 'NO'}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: '7px 10px', fontWeight: 800, color: '#982B1C' }}>
                      SPECIAL CATEGORY / சிறப்புப் பிரிவு:
                    </td>
                    <td style={{ padding: '7px 10px', fontWeight: 700, color: '#1E1E1E' }}>
                      GENERAL ASPIRANT (NON-EX-SERVICEMEN / NON-PH)
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Right Photo & Digital Verification Zone */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '12px',
                  backgroundColor: '#F8FAFC',
                  borderLeft: '1px solid #CBD5E1',
                }}
              >
                {/* Photo Card with Red Stamp */}
                <div
                  style={{
                    position: 'relative',
                    width: '110px',
                    height: '130px',
                    border: '2px solid #1E293B',
                    borderRadius: '4px',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  }}
                >
                  <User size={52} color="#64748B" />
                  <span style={{ fontSize: '9px', fontWeight: 800, color: '#0F172A', marginTop: '4px' }}>
                    {candidateName.split(' ')[0]}
                  </span>
                  
                  {/* Official Red Verification Stamp */}
                  <div
                    style={{
                      position: 'absolute',
                      right: '-8px',
                      bottom: '8px',
                      border: '2px solid #DC2626',
                      borderRadius: '4px',
                      padding: '2px 4px',
                      transform: 'rotate(-12deg)',
                      backgroundColor: 'rgba(254, 226, 226, 0.95)',
                      color: '#DC2626',
                      fontWeight: 900,
                      fontSize: '8px',
                      letterSpacing: '0.05em',
                      textAlign: 'center',
                      lineHeight: 1.1,
                    }}
                  >
                    TNPSC<br />VERIFIED<br />KGR
                  </div>
                </div>

                <div style={{ marginTop: '8px', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'cursive', fontSize: '13px', color: '#1E293B' }}>
                    kgr.sathish
                  </div>
                  <div style={{ fontSize: '9px', color: '#64748B', fontWeight: 700, borderTop: '1px solid #CBD5E1', paddingTop: '2px' }}>
                    தேர்வரின் கையொப்பம்
                  </div>
                </div>
              </div>
            </div>

            {/* Venue & Hall Allotment Box */}
            <div
              style={{
                border: '2px solid #982B1C',
                borderRadius: '6px',
                backgroundColor: '#FFFDF9',
                padding: '12px 16px',
                marginBottom: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: '#982B1C', fontWeight: 900, fontSize: '13px' }}>
                <MapPin size={16} />
                <span>EXAMINATION VENUE & ALLOTMENT / தேர்வு மையம் & அறை விவரம்</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '14px', fontSize: '11.5px' }}>
                <div>
                  <div style={{ color: '#64748B', fontSize: '10px', fontWeight: 700 }}>VENUE NAME & FULL ADDRESS:</div>
                  <div style={{ fontWeight: 900, color: '#0F172A', fontSize: '13px', marginTop: '2px' }}>
                    {currentCenter.venueEn} ({currentCenter.venueTa})
                  </div>
                  <div style={{ color: '#334155', fontWeight: 600, marginTop: '2px' }}>
                    {currentCenter.addressEn}
                  </div>
                  <div style={{ color: '#982B1C', fontWeight: 700, fontSize: '11px', marginTop: '4px' }}>
                    📍 Landmark: {currentCenter.landmarkEn}
                  </div>
                </div>

                <div style={{ borderLeft: '1px solid #E2E8F0', paddingLeft: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
                    <span style={{ color: '#64748B', fontWeight: 700 }}>CENTER CODE:</span>
                    <span style={{ fontWeight: 900, color: '#0F172A', fontFamily: 'monospace' }}>{currentCenter.code} - {currentCenter.districtEn.toUpperCase()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
                    <span style={{ color: '#64748B', fontWeight: 700 }}>HALL / BLOCK:</span>
                    <span style={{ fontWeight: 900, color: '#982B1C' }}>{currentCenter.hallEn}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
                    <span style={{ color: '#64748B', fontWeight: 700 }}>BENCH / SEAT:</span>
                    <span style={{ fontWeight: 900, color: '#059669', fontSize: '13px' }}>Seat No: {currentCenter.seatNo}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
                    <span style={{ color: '#64748B', fontWeight: 700 }}>QR AUDIT ID:</span>
                    <span style={{ fontWeight: 700, color: '#64748B', fontFamily: 'monospace', fontSize: '10px' }}>TN-2026-CCSE-09A</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Time Table & Session Matrix */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: '#982B1C', fontWeight: 900, fontSize: '13px' }}>
                <Calendar size={16} />
                <span>EXAMINATION TIME TABLE / தேர்வு கால அட்டவணை:</span>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11.5px', border: '1px solid #CBD5E1' }}>
                <thead>
                  <tr style={{ backgroundColor: '#982B1C', color: '#FFFFFF' }}>
                    <th style={{ padding: '8px 10px', textAlign: 'left', fontWeight: 800 }}>Date & Day</th>
                    <th style={{ padding: '8px 10px', textAlign: 'left', fontWeight: 800 }}>Session</th>
                    <th style={{ padding: '8px 10px', textAlign: 'left', fontWeight: 800 }}>Timing</th>
                    <th style={{ padding: '8px 10px', textAlign: 'left', fontWeight: 800 }}>Subject & Standard</th>
                    <th style={{ padding: '8px 10px', textAlign: 'center', fontWeight: 800 }}>Max Marks</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '8px 10px', fontWeight: 900, color: '#0F172A' }}>
                      28-06-2026<br />
                      <span style={{ fontSize: '10.5px', color: '#64748B', fontWeight: 600 }}>(Sunday)</span>
                    </td>
                    <td style={{ padding: '8px 10px', fontWeight: 800, color: '#982B1C' }}>
                      Forenoon<br />(FN)
                    </td>
                    <td style={{ padding: '8px 10px', fontFamily: 'monospace', fontWeight: 700, color: '#0F172A' }}>
                      09:30 AM to 12:30 PM<br />
                      <span style={{ color: '#DC2626', fontSize: '10px' }}>
                        (Reporting: 08:30 AM | Gates Close: 09:00 AM)
                      </span>
                    </td>
                    <td style={{ padding: '8px 10px' }}>
                      <div style={{ fontWeight: 800, color: '#0F172A' }}>
                        Code 003 — General Studies (Degree Standard) (175 Qs) + Aptitude & Mental Ability (SSLC Standard - 25 Qs)
                      </div>
                      <div style={{ fontSize: '10.5px', color: '#64748B', marginTop: '2px' }}>
                        Single Paper • 200 Questions • Objective Type (OMR Method)
                      </div>
                    </td>
                    <td style={{ padding: '8px 10px', textAlign: 'center', fontWeight: 900, color: '#0F172A', fontSize: '13px' }}>
                      300<br /><span style={{ fontSize: '10px', color: '#64748B' }}>Marks</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Crucial Instructions Banner */}
            <div
              style={{
                backgroundColor: '#FFF9F5',
                border: '1.5px solid #FDBA74',
                borderRadius: '6px',
                padding: '12px 14px',
                marginBottom: '18px',
                fontSize: '11px',
                color: '#334155',
                lineHeight: 1.5,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 900, color: '#C2410C', marginBottom: '4px' }}>
                <AlertTriangle size={14} />
                <span>IMPORTANT INSTRUCTIONS TO CANDIDATES / தேர்வர்களுக்கான முக்கிய அறிவுரைகள்:</span>
              </div>
              <ul style={{ paddingLeft: '18px', margin: 0, lineHeight: '1.4' }}>
                <li><strong>Entry Deadline (கண்டிப்பான நுழைவு நேரம்):</strong> Candidate must enter the examination hall before <strong>09:00 A.M.</strong> No candidate will be allowed entry inside the campus under any circumstance after 09:00 A.M.</li>
                <li><strong>Black Ballpoint Pen Only (கருப்பு நிற பந்துமுனைப் பேனா மட்டுமே):</strong> Candidates must use only <strong>BLACK BALLPOINT PEN</strong> for filling the details and shading the answers in the OMR Answer Sheet. Pencils, gel pens, and blue ink pens are strictly prohibited.</li>
                <li><strong>Option 'E' Mandate (விடை தெரியவில்லை எனில் 'E' கட்டாயம்):</strong> If the candidate does not know the answer for any question, option <strong>(E)</strong> must be shaded. Leaving any bubble blank will result in deduction of marks as per revised TNPSC statutory rules.</li>
                <li><strong>Left Thumb Impression (இடது பெருவிரல் ரேகை):</strong> Candidate must affix their Left Hand Thumb impression in Section IV of the OMR sheet in the presence of the Invigilator before the close of the exam.</li>
              </ul>
            </div>

            {/* Official Signatures & Seal Footer */}
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderTop: '2px solid #982B1C', paddingTop: '14px', fontSize: '11px' }}>
              <div>
                <div style={{ fontWeight: 800, color: '#1E1E1E' }}>Date of Issue: 15-05-2026</div>
                <div style={{ color: '#64748B', fontSize: '10px' }}>Chennai - 600 003</div>
                <div style={{ marginTop: '4px', fontSize: '10px', color: '#059669', fontWeight: 800 }}>
                  ✓ Digitally Generated & Validated by TNPSC e-Services Engine
                </div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'cursive', fontSize: '15px', color: '#982B1C', fontWeight: 700 }}>
                  Dr. S. K. Prabhakar, IAS
                </div>
                <div style={{ fontWeight: 900, color: '#0F172A', fontSize: '11px', marginTop: '2px' }}>
                  CONTROLLER OF EXAMINATIONS
                </div>
                <div style={{ fontSize: '10px', color: '#64748B' }}>
                  Tamil Nadu Public Service Commission
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
