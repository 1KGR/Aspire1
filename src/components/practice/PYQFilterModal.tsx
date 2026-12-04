import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { VERIFIED_QUESTION_BANK } from '../../data/questionBank';

interface PYQFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PYQFilterModal: React.FC<PYQFilterModalProps> = ({ isOpen, onClose }) => {
  const { uiLanguage, startPracticeSession } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [selectedExam, setSelectedExam] = useState<string>('tnpsc_group2');
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('ALL');

  if (!isOpen) return null;

  // Filter matching questions
  const matchingQuestions = VERIFIED_QUESTION_BANK.filter(q => {
    if (q.sourceType !== 'OFFICIAL_PYQ') return false;
    if (selectedExam !== 'ALL' && q.examId !== selectedExam) return false;
    if (selectedYear !== 'ALL' && q.year !== selectedYear) return false;
    if (selectedDifficulty !== 'ALL' && q.difficulty !== selectedDifficulty) return false;
    return true;
  });

  const handleStart = () => {
    startPracticeSession({
      mode: 'PYQ',
      titleEn: `${selectedExam === 'tnpsc_group2' ? 'TNPSC Group II' : 'All Exams'} PYQ Practice`,
      titleTa: `${selectedExam === 'tnpsc_group2' ? 'டி.என்.பி.எஸ்.சி குரூப் 2' : 'அனைத்து தேர்வுகள்'} முந்தைய வினாக்கள் பயிற்சி`,
      questionCount: Math.max(1, matchingQuestions.length),
      filterExam: selectedExam === 'ALL' ? undefined : selectedExam,
      filterYear: selectedYear === 'ALL' ? undefined : selectedYear,
      filterDifficulty: selectedDifficulty === 'ALL' ? undefined : (selectedDifficulty as any),
    });
    onClose();
  };

  const exams = [
    { id: 'tnpsc_group2', labelEn: 'TNPSC Group II / IIA', labelTa: 'டி.என்.பி.எஸ்.சி குரூப் 2 / 2A' },
    { id: 'tnpsc_group1', labelEn: 'TNPSC Group I', labelTa: 'டி.என்.பி.எஸ்.சி குரூப் 1' },
    { id: 'tnpsc_group4', labelEn: 'TNPSC Group IV', labelTa: 'டி.என்.பி.எஸ்.சி குரூப் 4' },
    { id: 'ALL', labelEn: 'All Exams', labelTa: 'அனைத்து தேர்வுகள்' },
  ];

  const years = ['ALL', '2024', '2022', '2021', '2019'];
  const difficulties = [
    { id: 'ALL', labelEn: 'All Levels', labelTa: 'அனைத்தும்' },
    { id: 'EASY', labelEn: 'Easy', labelTa: 'எளிது' },
    { id: 'MEDIUM', labelEn: 'Medium', labelTa: 'நடுத்தரம்' },
    { id: 'HARD', labelEn: 'Hard', labelTa: 'கடினம்' },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(11, 11, 13, 0.85)',
        backdropFilter: 'blur(10px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isTamil ? 'முந்தைய ஆண்டு வினாக்கள் வடிகட்டி' : 'Filter Previous Year Questions'}
        style={{
          width: '100%',
          maxWidth: '560px',
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          borderTop: '3px solid #FFC759',
          borderLeft: '3px solid #000000',
          borderRight: '3px solid #000000',
          borderTopLeftRadius: '22px',
          borderTopRightRadius: '22px',
          boxShadow: '0 -8px 36px rgba(0, 0, 0, 0.85), 6px 0px 0px #000000',
          padding: '24px 20px 32px 20px',
          maxHeight: '90vh',
          overflowY: 'auto',
          color: '#F8FAFC',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Handle Bar */}
        <div
          style={{
            width: '44px',
            height: '5px',
            backgroundColor: '#FFC759',
            border: '1.5px solid #000000',
            borderRadius: '9999px',
            margin: '0 auto 16px auto',
          }}
        />

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '20px' }}>
          <div>
            <span
              className="codedex-pill"
              style={{
                fontSize: '10px',
                background: '#FFC759',
                color: '#000000',
                marginBottom: '8px',
                display: 'inline-flex',
              }}
            >
              {isTamil ? 'அதிகாரப்பூர்வ வினாக்கள்' : 'OFFICIAL ARCHIVE'}
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 900, color: '#FFFFFF', margin: 0, fontFamily: 'var(--font-family-headline)' }}>
              {isTamil ? 'முந்தைய ஆண்டு வினாக்கள் வடிகட்டி' : 'Filter Previous Year Questions'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="codedex-btn codedex-btn-dark"
            style={{
              width: '40px',
              height: '40px',
              minWidth: '40px',
              minHeight: '40px',
              padding: 0,
              borderRadius: '10px',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Close Filter"
          >
            <X size={18} />
          </button>
        </div>

        {/* Section 1: Target Exam */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '13px', fontWeight: 700, color: '#CBD5E1', display: 'block', marginBottom: '8px' }}>
            {isTamil ? 'தேர்வு தேர்வு செய்க' : 'Select Examination'}
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            {exams.map(exam => {
              const active = selectedExam === exam.id;
              return (
                <button
                  key={exam.id}
                  onClick={() => setSelectedExam(exam.id)}
                  className={`codedex-btn ${active ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                  style={{
                    padding: '10px 12px',
                    fontSize: '12px',
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                  }}
                >
                  {isTamil ? exam.labelTa : exam.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 2: Year Filter */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '13px', fontWeight: 700, color: '#CBD5E1', display: 'block', marginBottom: '8px' }}>
            {isTamil ? 'ஆண்டு' : 'Exam Year'}
          </label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {years.map(yr => {
              const active = selectedYear === yr;
              return (
                <button
                  key={yr}
                  onClick={() => setSelectedYear(yr)}
                  className={`codedex-btn ${active ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '9999px',
                    fontSize: '12px',
                  }}
                >
                  {yr === 'ALL' ? (isTamil ? 'அனைத்து ஆண்டுகளும்' : 'All Years') : yr}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 3: Difficulty Filter */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '13px', fontWeight: 700, color: '#CBD5E1', display: 'block', marginBottom: '8px' }}>
            {isTamil ? 'கடினத்தன்மை நிலை' : 'Difficulty Level'}
          </label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {difficulties.map(diff => {
              const active = selectedDifficulty === diff.id;
              return (
                <button
                  key={diff.id}
                  onClick={() => setSelectedDifficulty(diff.id)}
                  className={`codedex-btn ${active ? 'codedex-btn-cyan' : 'codedex-btn-dark'}`}
                  style={{
                    flex: 1,
                    padding: '8px 10px',
                    fontSize: '12px',
                  }}
                >
                  {isTamil ? diff.labelTa : diff.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Verification Guarantee Badge */}
        <div
          style={{
            backgroundColor: 'var(--codedex-surface-raised, #151C33)',
            border: '2px solid #000000',
            boxShadow: '4px 4px 0px #000000',
            borderRadius: '14px',
            padding: '12px 14px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <span style={{ fontSize: '18px' }}>📜</span>
          <span style={{ fontSize: '12px', color: '#CBD5E1', lineHeight: 1.4, fontWeight: 600 }}>
            {isTamil
              ? 'அனைத்து வினாக்களும் அதிகாரப்பூர்வ தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணைய வினாத்தாள்களிலிருந்து பெறப்பட்டு சரிபார்க்கப்பட்டவை.'
              : 'All questions in this bank carry authentic question paper citations verified against official TNPSC archives.'}
          </span>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleStart}
          className="codedex-btn codedex-btn-gold"
          style={{
            width: '100%',
            height: '50px',
            fontSize: '15px',
          }}
        >
          <span>{isTamil ? 'பயிற்சியைத் தொடங்கு' : 'Start Practice'}</span>
          <span
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.16)',
              border: '1.5px solid #000000',
              padding: '2px 8px',
              borderRadius: '9999px',
              fontSize: '12px',
              fontWeight: 900,
            }}
          >
            {matchingQuestions.length} {isTamil ? 'வினாக்கள்' : 'Questions'}
          </span>
        </button>
      </div>
    </div>
  );
};
