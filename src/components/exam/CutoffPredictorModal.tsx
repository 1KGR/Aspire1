/**
 * ASPIRE1 — STATEWIDE CUTOFF PREDICTOR & MULTI-SHIFT NORMALIZER MODAL (STAGE 23)
 * Tamil Nadu 69% Reservation Quota, PSTM (20%), Women & Vacancy Multipliers
 */

import React, { useState, useEffect } from 'react';
import {
  X,
  Award,
  ShieldCheck,
  TrendingUp,
  Percent,
  Layers,
  Sparkles,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Info,
  Building2,
  FileText,
} from 'lucide-react';
import {
  TargetExamType,
  CommunalCategory,
  HorizontalOptions,
  CutoffPredictionResult,
} from '../../types/cutoffPredictor';
import { CutoffPredictorService } from '../../services/cutoffPredictorService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { useApp } from '../../context/AppContext';

interface CutoffPredictorModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const CutoffPredictorModal: React.FC<CutoffPredictorModalProps> = ({ isOpen, onClose, asPage = false }) => {
  const { uiLanguage } = useApp();
  const isTamilUI = uiLanguage === 'ta';

  // Input States
  const [selectedExam, setSelectedExam] = useState<TargetExamType>('TNPSC_GROUP_1');
  const [rawScore, setRawScore] = useState<number>(205); // default 205 marks
  const [communalCategory, setCommunalCategory] = useState<CommunalCategory>('BC');
  const [horizontal, setHorizontal] = useState<HorizontalOptions>({
    isPstm: false,
    isWoman: false,
    isDestituteWidow: false,
    isExServiceman: false,
    isDifferentlyAbled: false,
  });
  const [shiftId, setShiftId] = useState<string>('shift_std');

  // Calculated Prediction
  const [prediction, setPrediction] = useState<CutoffPredictionResult | null>(null);

  useEffect(() => {
    if (isOpen || asPage) {
      const pred = CutoffPredictorService.predictCutoff(
        selectedExam,
        rawScore,
        communalCategory,
        horizontal,
        shiftId
      );
      setPrediction(pred);
    }
  }, [isOpen, asPage, selectedExam, rawScore, communalCategory, horizontal, shiftId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen && !asPage) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, asPage, onClose]);

  if (!isOpen && !asPage) return null;

  const blueprints = CutoffPredictorService.getExamBlueprints();
  const shifts = CutoffPredictorService.getShifts();
  const currentBlueprint = blueprints[selectedExam];

  const categories: { code: CommunalCategory; labelTa: string; labelEn: string; pct: string }[] = [
    { code: 'GT', labelTa: 'பொதுப் போட்டி (GT)', labelEn: 'General Turn', pct: '31%' },
    { code: 'BC', labelTa: 'பிற்படுத்தப்பட்டோர் (BC)', labelEn: 'Backward Class', pct: '26.5%' },
    { code: 'BCM', labelTa: 'பி.வ. முஸ்லிம் (BCM)', labelEn: 'BC Muslim', pct: '3.5%' },
    { code: 'MBC_DNC', labelTa: 'மிகவும் பிற்படுத்தப்பட்டோர் (MBC/DNC)', labelEn: 'MBC & DNC', pct: '20%' },
    { code: 'SC', labelTa: 'ஆதிதிராவிடர் (SC)', labelEn: 'Scheduled Caste', pct: '15%' },
    { code: 'SCA', labelTa: 'அருந்ததியர் (SC-A)', labelEn: 'SC Arunthathiyar', pct: '3%' },
    { code: 'ST', labelTa: 'பழங்குடியினர் (ST)', labelEn: 'Scheduled Tribe', pct: '1%' },
  ];

  return (
    <div
      style={asPage ? {
        width: '100%',
        maxWidth: '1360px',
        margin: '0 auto',
        padding: '16px 16px 100px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      } : {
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
      }}
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
    >
      <div
        className={asPage ? '' : 'codedex-card-raised'}
        style={{
          width: '100%',
          maxWidth: asPage ? '100%' : '1120px',
          maxHeight: asPage ? 'none' : '92vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          backgroundColor: asPage ? 'transparent' : '#0A0F1D',
          borderRadius: asPage ? '0px' : '16px',
          border: asPage ? 'none' : '3px solid #000000',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          display: 'flex',
          flexDirection: 'column',
          overflow: asPage ? 'visible' : 'hidden',
          color: '#F8FAFC',
        }}
      >
        {/* HEADER */}
        <div
          style={{
            padding: '16px 20px',
            background: 'linear-gradient(135deg, #0369A1 0%, #075985 50%, #0C4A6E 100%)',
            borderBottom: '3px solid #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                backgroundColor: '#38BDF8',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#000000',
                flexShrink: 0,
              }}
            >
              <TrendingUp size={24} strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h2 className="font-headline" style={{ fontSize: '18px', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                  {isTamilUI ? 'TNPSC மாநில கட்-ஆஃப் கணிப்பொறி' : 'Statewide Cutoff & Normalization Forecaster'}
                </h2>
                <span
                  style={{
                    backgroundColor: '#FFC759',
                    color: '#000000',
                    fontSize: '11px',
                    fontWeight: 900,
                    padding: '2px 8px',
                    borderRadius: '6px',
                    border: '1.5px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  69% ROSTER + PSTM
                </span>
              </div>
              <p style={{ fontSize: '12px', color: '#BAE6FD', margin: '3px 0 0 0', fontWeight: 600 }}>
                {isTamilUI
                  ? 'உண்மையான காலிப்பணியிடங்கள் (1:10 & 1:20 விகிதம்), ஷிப்ட் சமன்செய்தல் மற்றும் சமூக இடஒதுக்கீடு பகுப்பாய்வு'
                  : 'Multi-shift normalization, PSTM 20% cushion, and real vacancy ratio cutoff modeling'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-cyan font-headline"
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  fontSize: '11px',
                  fontWeight: 900,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <span>←</span>
                <span>{isTamilUI ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
              </button>
            )}

            {!asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-dark"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: '#1E293B',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  color: '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                }}
                title="Close (Esc)"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>

        {/* BODY */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6">
            {/* LEFT COLUMN: CONTROLS & INPUTS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* EXAM SELECTOR */}
              <div>
                <label
                  style={{
                    fontSize: '12px',
                    fontWeight: 900,
                    color: '#94a3b8',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '8px',
                    display: 'block',
                  }}
                >
                  {isTamilUI ? 'இலக்குத் தேர்வு (Target Exam)' : 'Target Examination'}
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {(['TNPSC_GROUP_1', 'TNPSC_GROUP_2_2A', 'TNPSC_GROUP_4'] as TargetExamType[]).map((examKey) => {
                    const bp = blueprints[examKey];
                    const isSelected = selectedExam === examKey;

                    return (
                      <button
                        key={examKey}
                        onClick={() => {
                          arcadeAudio.play('click');
                          setSelectedExam(examKey);
                        }}
                        className="codedex-card"
                        style={{
                          padding: '12px 14px',
                          borderRadius: '10px',
                          backgroundColor: isSelected ? '#0369A1' : '#1E293B',
                          border: '2px solid #000000',
                          boxShadow: isSelected ? '4px 4px 0px #000000' : '2.5px 2.5px 0px #000000',
                          transform: isSelected ? 'translate(-1px, -1px)' : 'none',
                          color: '#ffffff',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          textAlign: 'left',
                          transition: 'all 0.1s ease',
                        }}
                      >
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 900 }}>{bp.titleEn}</div>
                          <div style={{ fontSize: '11px', color: isSelected ? '#BAE6FD' : '#94A3B8', fontWeight: 600 }}>
                            {bp.totalNotifiedVacancies} {isTamilUI ? 'காலிப்பணியிடங்கள்' : 'Vacancies'} • {bp.prelimsMainsRatio}
                          </div>
                        </div>
                        {isSelected && (
                          <div
                            style={{
                              width: '24px',
                              height: '24px',
                              borderRadius: '6px',
                              backgroundColor: '#FFC759',
                              border: '1.5px solid #000000',
                              boxShadow: '1.5px 1.5px 0px #000000',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#000000',
                              flexShrink: 0,
                            }}
                          >
                            <CheckCircle2 size={16} strokeWidth={2.5} />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RAW SCORE SLIDER */}
              <div
                className="codedex-card"
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  backgroundColor: '#1E293B',
                  border: '2px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 900, color: '#E2E8F0' }}>
                    {isTamilUI ? 'பெற்ற உத்தேச மதிப்பெண் (Raw Score)' : 'Candidate Raw Score'}
                  </label>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                    <span style={{ fontSize: '24px', fontWeight: 900, color: '#38BDF8' }}>{rawScore}</span>
                    <span style={{ fontSize: '12px', color: '#94A3B8', fontWeight: 700 }}>/ {currentBlueprint.maxMarks}</span>
                  </div>
                </div>

                <input
                  type="range"
                  min="90"
                  max={currentBlueprint.maxMarks}
                  step="1.5"
                  value={rawScore}
                  onChange={(e) => {
                    setRawScore(parseFloat(e.target.value));
                  }}
                  style={{ width: '100%', accentColor: '#38BDF8', cursor: 'pointer' }}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#94A3B8', marginTop: '6px', fontWeight: 700 }}>
                  <span>90 Marks</span>
                  <span style={{ color: '#FFC759', fontWeight: 900 }}>{Math.round(rawScore / 1.5)} {isTamilUI ? 'வினாக்கள்' : 'Questions'}</span>
                  <span>{currentBlueprint.maxMarks} Marks</span>
                </div>
              </div>

              {/* 69% COMMUNAL CATEGORY CHIPS */}
              <div>
                <label
                  style={{
                    fontSize: '12px',
                    fontWeight: 900,
                    color: '#94A3B8',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '8px',
                    display: 'block',
                  }}
                >
                  {isTamilUI ? 'சமூக இடஒதுக்கீட்டுப் பிரிவு (69% Roster)' : 'Communal Category'}
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                  {categories.map((cat) => {
                    const isSelected = communalCategory === cat.code;

                    return (
                      <button
                        key={cat.code}
                        onClick={() => {
                          arcadeAudio.play('click');
                          setCommunalCategory(cat.code);
                        }}
                        className="codedex-card"
                        style={{
                          padding: '10px 12px',
                          borderRadius: '10px',
                          backgroundColor: isSelected ? '#FFC759' : '#1E293B',
                          border: '2px solid #000000',
                          boxShadow: isSelected ? '4px 4px 0px #000000' : '2.5px 2.5px 0px #000000',
                          transform: isSelected ? 'translate(-1px, -1px)' : 'none',
                          color: isSelected ? '#000000' : '#ffffff',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '12px',
                          fontWeight: 900,
                          transition: 'all 0.1s ease',
                        }}
                      >
                        <span>{cat.code}</span>
                        <span
                          style={{
                            fontSize: '10px',
                            backgroundColor: isSelected ? '#000000' : '#0F172A',
                            color: isSelected ? '#FFC759' : '#E2E8F0',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            fontWeight: 900,
                            border: '1px solid #000000',
                          }}
                        >
                          {cat.pct}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* HORIZONTAL RESERVATIONS (Tactile 3D Buttons) */}
              <div
                className="codedex-card"
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  backgroundColor: '#1E293B',
                  border: '2px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 900, color: '#38BDF8', marginBottom: '10px', textTransform: 'uppercase' }}>
                  {isTamilUI ? 'கிடைமட்ட சிறப்பு இடஒதுக்கீடு (Horizontal)' : 'Horizontal Quotas'}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setHorizontal((prev) => ({ ...prev, isPstm: !prev.isPstm }));
                    }}
                    className="codedex-card"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      backgroundColor: horizontal.isPstm ? '#0369A1' : '#0F172A',
                      border: '2px solid #000000',
                      boxShadow: horizontal.isPstm ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transform: horizontal.isPstm ? 'translate(-1px, -1px)' : 'none',
                      transition: 'all 0.1s ease',
                    }}
                  >
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '6px',
                        backgroundColor: horizontal.isPstm ? '#38BDF8' : '#1E293B',
                        border: '1.5px solid #000000',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#000000',
                        fontWeight: 900,
                        fontSize: '12px',
                        flexShrink: 0,
                      }}
                    >
                      {horizontal.isPstm ? '✓' : ''}
                    </div>
                    <span style={{ color: horizontal.isPstm ? '#FFFFFF' : '#E2E8F0', fontWeight: horizontal.isPstm ? 900 : 600, fontSize: '12px' }}>
                      PSTM (தமிழ்வழி பயின்றவர் - 20% Quota)
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setHorizontal((prev) => ({ ...prev, isWoman: !prev.isWoman }));
                    }}
                    className="codedex-card"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      backgroundColor: horizontal.isWoman ? '#0369A1' : '#0F172A',
                      border: '2px solid #000000',
                      boxShadow: horizontal.isWoman ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transform: horizontal.isWoman ? 'translate(-1px, -1px)' : 'none',
                      transition: 'all 0.1s ease',
                    }}
                  >
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '6px',
                        backgroundColor: horizontal.isWoman ? '#38BDF8' : '#1E293B',
                        border: '1.5px solid #000000',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#000000',
                        fontWeight: 900,
                        fontSize: '12px',
                        flexShrink: 0,
                      }}
                    >
                      {horizontal.isWoman ? '✓' : ''}
                    </div>
                    <span style={{ color: horizontal.isWoman ? '#FFFFFF' : '#E2E8F0', fontWeight: horizontal.isWoman ? 900 : 600, fontSize: '12px' }}>
                      {isTamilUI ? 'மகளிர் இடஒதுக்கீடு (Women 30% Quota)' : 'Women Reservation (30% Quota)'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      arcadeAudio.play('pop');
                      setHorizontal((prev) => ({ ...prev, isExServiceman: !prev.isExServiceman }));
                    }}
                    className="codedex-card"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      backgroundColor: horizontal.isExServiceman ? '#0369A1' : '#0F172A',
                      border: '2px solid #000000',
                      boxShadow: horizontal.isExServiceman ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transform: horizontal.isExServiceman ? 'translate(-1px, -1px)' : 'none',
                      transition: 'all 0.1s ease',
                    }}
                  >
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '6px',
                        backgroundColor: horizontal.isExServiceman ? '#38BDF8' : '#1E293B',
                        border: '1.5px solid #000000',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#000000',
                        fontWeight: 900,
                        fontSize: '12px',
                        flexShrink: 0,
                      }}
                    >
                      {horizontal.isExServiceman ? '✓' : ''}
                    </div>
                    <span style={{ color: horizontal.isExServiceman ? '#FFFFFF' : '#E2E8F0', fontWeight: horizontal.isExServiceman ? 900 : 600, fontSize: '12px' }}>
                      {isTamilUI ? 'முன்னாள் ராணுவத்தினர் (Ex-Servicemen)' : 'Ex-Servicemen'}
                    </span>
                  </button>
                </div>
              </div>

              {/* NORMALIZATION SHIFT SELECTOR */}
              <div
                className="codedex-card"
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  backgroundColor: '#1E293B',
                  border: '2px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                }}
              >
                <label style={{ fontSize: '12px', fontWeight: 900, color: '#94A3B8', marginBottom: '8px', display: 'block', textTransform: 'uppercase' }}>
                  {isTamilUI ? 'தேர்வு ஷிப்ட் & வினாத்தாள் தரம்' : 'Shift Difficulty Normalization'}
                </label>
                <select
                  value={shiftId}
                  onChange={(e) => setShiftId(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    backgroundColor: '#0F172A',
                    border: '2px solid #000000',
                    boxShadow: '2.5px 2.5px 0px #000000',
                    color: '#ffffff',
                    fontSize: '12px',
                    fontWeight: 700,
                    outline: 'none',
                  }}
                >
                  {shifts.map((s) => (
                    <option key={s.id} value={s.id} style={{ backgroundColor: '#0f172a' }}>
                      {s.nameEn} ({s.adjustmentFactor >= 0 ? `+${s.adjustmentFactor}` : s.adjustmentFactor} marks)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* RIGHT COLUMN: FORECAST DASHBOARD */}
            {prediction && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {/* VERDICT CARD */}
                <div
                  className="codedex-card-raised"
                  style={{
                    padding: '20px',
                    borderRadius: '14px',
                    backgroundColor:
                      prediction.qualifyingZone === 'SAFE_ZONE'
                        ? '#064E3B'
                        : prediction.qualifyingZone === 'COMPETITIVE_ZONE'
                        ? '#0E7490'
                        : prediction.qualifyingZone === 'BORDERLINE'
                        ? '#78350F'
                        : '#7F1D1D',
                    border: '3px solid #000000',
                    boxShadow: '6px 6px 0px #000000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div
                      style={{
                        width: '54px',
                        height: '54px',
                        borderRadius: '12px',
                        backgroundColor:
                          prediction.qualifyingZone === 'SAFE_ZONE'
                            ? '#10B981'
                            : prediction.qualifyingZone === 'COMPETITIVE_ZONE'
                            ? '#06B6D4'
                            : prediction.qualifyingZone === 'BORDERLINE'
                            ? '#F59E0B'
                            : '#DC2626',
                        color: '#000000',
                        border: '2px solid #000000',
                        boxShadow: '3px 3px 0px #000000',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {prediction.qualifyingZone === 'SAFE_ZONE' ? (
                        <CheckCircle2 size={32} strokeWidth={2.5} />
                      ) : (
                        <AlertTriangle size={32} strokeWidth={2.5} />
                      )}
                    </div>

                    <div>
                      <div
                        className="font-headline"
                        style={{
                          fontSize: '18px',
                          fontWeight: 900,
                          color: '#FFFFFF',
                          textShadow: '1px 1px 0px #000',
                        }}
                      >
                        {prediction.qualifyingZone === 'SAFE_ZONE'
                          ? isTamilUI
                            ? 'பாதுகாப்பான மண்டலம் (SAFE ZONE)'
                            : 'SAFE ZONE — HIGH MAINS PROBABILITY'
                          : prediction.qualifyingZone === 'COMPETITIVE_ZONE'
                          ? isTamilUI
                            ? 'போட்டி மண்டலம் (COMPETITIVE ZONE)'
                            : 'COMPETITIVE QUALIFYING BAND'
                          : prediction.qualifyingZone === 'BORDERLINE'
                          ? isTamilUI
                            ? 'எல்லைக் கோடு (BORDERLINE ZONE)'
                            : 'BORDERLINE MARGIN (+/- 3.5 MARKS)'
                          : isTamilUI
                          ? 'ஆபத்தான மண்டலம் (AT RISK)'
                          : 'BELOW PROJECTED CUTOFF'}
                      </div>
                      <div style={{ fontSize: '12px', color: '#E2E8F0', marginTop: '4px', fontWeight: 600 }}>
                        {isTamilUI ? prediction.strategicAdviceTa : prediction.strategicAdviceEn}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div
                      className="font-headline"
                      style={{
                        fontSize: '32px',
                        fontWeight: 900,
                        color: '#FFC759',
                        textShadow: '2px 2px 0px #000',
                      }}
                    >
                      {prediction.qualifyingProbabilityPercent}%
                    </div>
                    <div style={{ fontSize: '11px', color: '#CBD5E1', fontWeight: 800 }}>
                      {isTamilUI ? 'தேர்ச்சி நிகழ்தகவு' : 'Qualifying Chance'}
                    </div>
                  </div>
                </div>

                {/* 4-METRIC GRID (Responsive 3D Cards) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div
                    className="codedex-card"
                    style={{
                      padding: '14px',
                      borderRadius: '12px',
                      backgroundColor: '#1E293B',
                      border: '2px solid #000000',
                      borderTop: '5px solid #38BDF8',
                      boxShadow: '4px 4px 0px #000000',
                    }}
                  >
                    <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800 }}>
                      {isTamilUI ? 'கணிக்கப்பட்ட மாநில ரேங்க்' : 'Projected State Rank'}
                    </div>
                    <div style={{ fontSize: '22px', fontWeight: 900, color: '#38BDF8', marginTop: '3px' }}>
                      #{prediction.projectedStateRank}
                    </div>
                    <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 600 }}>
                      in {prediction.totalSimulatedAspirants.toLocaleString()} candidates
                    </div>
                  </div>

                  <div
                    className="codedex-card"
                    style={{
                      padding: '14px',
                      borderRadius: '12px',
                      backgroundColor: '#1E293B',
                      border: '2px solid #000000',
                      borderTop: '5px solid #A78BFA',
                      boxShadow: '4px 4px 0px #000000',
                    }}
                  >
                    <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800 }}>
                      {isTamilUI ? 'சமன்செய்த மதிப்பெண்' : 'Normalized Score'}
                    </div>
                    <div style={{ fontSize: '22px', fontWeight: 900, color: '#A78BFA', marginTop: '3px' }}>
                      {prediction.normalizedScore}
                    </div>
                    <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 600 }}>
                      Raw: {prediction.rawScore} marks
                    </div>
                  </div>

                  <div
                    className="codedex-card"
                    style={{
                      padding: '14px',
                      borderRadius: '12px',
                      backgroundColor: '#1E293B',
                      border: '2px solid #000000',
                      borderTop: '5px solid #FFC759',
                      boxShadow: '4px 4px 0px #000000',
                    }}
                  >
                    <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800 }}>
                      {isTamilUI ? 'இலக்கு கட்-ஆஃப்' : 'Effective Cutoff Target'}
                    </div>
                    <div style={{ fontSize: '22px', fontWeight: 900, color: '#FFC759', marginTop: '3px' }}>
                      {prediction.effectiveCutoffTarget}
                    </div>
                    <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 600 }}>
                      {prediction.communalCategory} ({prediction.categoryQuotaPercentage}%)
                    </div>
                  </div>

                  <div
                    className="codedex-card"
                    style={{
                      padding: '14px',
                      borderRadius: '12px',
                      backgroundColor: '#1E293B',
                      border: '2px solid #000000',
                      borderTop: prediction.marginOverCutoff >= 0 ? '5px solid #10B981' : '5px solid #E11D48',
                      boxShadow: '4px 4px 0px #000000',
                    }}
                  >
                    <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 800 }}>
                      {isTamilUI ? 'கட்-ஆஃப் இடைவெளி (Margin)' : 'Cutoff Margin'}
                    </div>
                    <div
                      style={{
                        fontSize: '22px',
                        fontWeight: 900,
                        color: prediction.marginOverCutoff >= 0 ? '#10B981' : '#E11D48',
                        marginTop: '3px',
                      }}
                    >
                      {prediction.marginOverCutoff >= 0 ? `+${prediction.marginOverCutoff}` : prediction.marginOverCutoff}
                    </div>
                    <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 600 }}>
                      {prediction.marginOverCutoff >= 0 ? 'Ahead of cutoff' : 'Behind cutoff'}
                    </div>
                  </div>
                </div>

                {/* POST-TIER PROBABILITY MATRIX */}
                <div>
                  <h4
                    className="font-headline"
                    style={{ fontSize: '14px', fontWeight: 900, color: '#ffffff', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <Building2 size={16} color="#38BDF8" />
                    <span>
                      {isTamilUI ? 'பதவி ஒதுக்கீட்டு சாத்தியக்கூறுகள் (Post-Tier Allocation)' : 'Post Allocation Probability Forecast'}
                    </span>
                  </h4>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                    {prediction.postEligibilityChances.map((post, idx) => {
                      let badgeColor = '#000000';
                      let badgeBg = '#94A3B8';

                      if (post.likelihood === 'HIGH') {
                        badgeBg = '#10B981';
                      } else if (post.likelihood === 'MODERATE') {
                        badgeBg = '#FFC759';
                      } else if (post.likelihood === 'STRETCH') {
                        badgeBg = '#E11D48';
                        badgeColor = '#FFFFFF';
                      }

                      return (
                        <div
                          key={idx}
                          className="codedex-card"
                          style={{
                            padding: '12px 14px',
                            borderRadius: '12px',
                            backgroundColor: '#1E293B',
                            border: '2px solid #000000',
                            boxShadow: '3px 3px 0px #000000',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <div>
                            <div style={{ fontSize: '13px', fontWeight: 900, color: '#ffffff' }}>
                              {isTamilUI ? post.postNameTa : post.postNameEn}
                            </div>
                            <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 600 }}>
                              Req: {post.requiredCutoff} marks • {post.department}
                            </div>
                          </div>

                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: 900,
                              color: badgeColor,
                              backgroundColor: badgeBg,
                              padding: '3px 8px',
                              borderRadius: '6px',
                              border: '1.5px solid #000000',
                              boxShadow: '2px 2px 0px #000000',
                            }}
                          >
                            {post.likelihood}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* HORIZONTAL ADVANTAGE SUMMARY */}
                {prediction.horizontalAdvantageMarks > 0 && (
                  <div
                    className="codedex-card"
                    style={{
                      padding: '14px 16px',
                      borderRadius: '12px',
                      backgroundColor: '#0F2942',
                      border: '2px solid #000000',
                      boxShadow: '3px 3px 0px #000000',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <Sparkles size={20} color="#FFC759" />
                    <div style={{ fontSize: '12px', color: '#BAE6FD', lineHeight: 1.5 }}>
                      <strong style={{ color: '#FFC759' }}>{isTamilUI ? 'கிடைமட்ட இடஒதுக்கீடு நன்மை:' : 'Horizontal Quota Advantage:'}</strong>{' '}
                      {isTamilUI
                        ? `உங்கள் PSTM / மகளிர் இடஒதுக்கீடு மூலம் கட்-ஆஃப் இலக்கில் +${prediction.horizontalAdvantageMarks} மதிப்பெண்கள் வரை தளர்வு கிடைத்துள்ளது.`
                        : `Your active PSTM / Women quota grants an effective +${prediction.horizontalAdvantageMarks} marks cutoff cushion.`}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
