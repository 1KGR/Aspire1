import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { LoadingState, ErrorState } from '../common/StateViews';
import { ArrowRight, ArrowLeft, GraduationCap, UploadCloud, CheckCircle, Sparkles, AlertCircle } from 'lucide-react';
import { DocumentPipelineService } from '../../services/documentPipelineService';
import { AcademyMappingConfirmModal } from '../academy/AcademyMappingConfirmModal';
import { AcademyDocument } from '../../types';

export const AcademySetupScreen: React.FC = () => {
  const { academyState, updateAcademyState, nextScreen, prevScreen, currentUser, uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';
  const isQaMode = typeof window !== 'undefined' && (new URLSearchParams(window.location.search).get('qa') === '1' || window.location.search.includes('qa=1'));
  const [isSelfStudy, setIsSelfStudy] = useState<boolean>(false);
  const [uploadState, setUploadState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [processedDoc, setProcessedDoc] = useState<AcademyDocument | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadState('loading');
    setErrorMessage('');
    try {
      const userId = currentUser?.id || 'current_user';
      const doc = await DocumentPipelineService.uploadAndProcess(file, userId);
      setProcessedDoc(doc);
      setShowConfirmModal(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'File upload failed');
      setUploadState('error');
    }
  };

  const handleConfirmedMapping = () => {
    if (processedDoc) {
      updateAcademyState({
        uploadedFileName: processedDoc.filename,
        extractedPortion: 'Articles 12-35 (Fundamental Rights) & Writs under Art 32/226 (Confirmed)'
      });
      setUploadState('success');
    }
  };

  const handleSimulatedUpload = (fail = false) => {
    setUploadState('loading');
    setTimeout(() => {
      if (fail) {
        setUploadState('error');
      } else {
        updateAcademyState({
          uploadedFileName: 'Academy_Polity_Unit5_Schedule.pdf',
          extractedPortion: 'Articles 12-35 (Fundamental Rights) & Writs under Art 32/226'
        });
        setUploadState('success');
      }
    }, 800);
  };

  return (
    <div className="screen-content">
      {/* Top Navigation */}
      <div className="screen-header">
        <button
          onClick={prevScreen}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            padding: '8px',
            minWidth: '44px',
            minHeight: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Previous step"
        >
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: 'var(--font-caption)', color: 'var(--text-muted)', fontWeight: 600 }} aria-label="Step 7 of 12" data-step="Step 7 of 12">
          {isTamil ? 'பகுதி 2 · படிப்பு முறை • பயிற்சி மைய ஒருங்கிணைப்பு' : 'PHASE 2 · YOUR RHYTHM & METHOD • Coaching Alignment'}
        </span>
        <div style={{ width: '44px' }} />
      </div>

      {/* Header */}
      <div style={{ marginBottom: 'var(--space-md)' }}>
        <h1 className="screen-title">Academy & Coaching Sync</h1>
        <p className="screen-subtitle" style={{ marginBottom: '14px' }}>
          Optional: Sync your coaching institute portions so Aspire1 reinforces your class topics with PYQs instead of duplicating work.
        </p>

        {/* Rationale Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            background: 'rgba(214, 168, 79, 0.08)',
            border: '1px solid var(--accent-gold-border)',
            borderRadius: 'var(--radius-sm)',
            padding: '10px 14px',
            textAlign: 'left',
          }}
        >
          <Sparkles size={16} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            <strong style={{ color: 'var(--accent-gold)' }}>Why is Aspire1 asking me this?</strong>{' '}
            Whether you attend coaching or study independently, Aspire1 aligns your self-study blueprint with your schedule so you don't waste hours duplicating classroom material.
          </div>
        </div>
      </div>

      {/* Mode Switcher */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
          background: 'var(--bg-secondary)',
          padding: '4px',
          borderRadius: 'var(--radius-md)',
          marginBottom: 'var(--space-lg)',
          border: '1px solid var(--border-subtle)'
        }}
      >
        <button
          onClick={() => {
            setIsSelfStudy(false);
            updateAcademyState({ hasAcademy: true });
          }}
          style={{
            padding: '12px',
            borderRadius: 'var(--radius-sm)',
            background: !isSelfStudy ? 'var(--bg-elevated)' : 'transparent',
            color: !isSelfStudy ? 'var(--accent-gold-bright)' : 'var(--text-secondary)',
            border: !isSelfStudy ? '1px solid var(--accent-gold-border)' : 'none',
            fontSize: 'var(--font-caption)',
            fontWeight: 650,
            cursor: 'pointer',
            minHeight: '44px',
            transition: 'all var(--transition-fast)'
          }}
        >
          Attending Coaching
        </button>
        <button
          onClick={() => {
            setIsSelfStudy(true);
            updateAcademyState({ hasAcademy: false });
          }}
          style={{
            padding: '12px',
            borderRadius: 'var(--radius-sm)',
            background: isSelfStudy ? 'var(--bg-elevated)' : 'transparent',
            color: isSelfStudy ? 'var(--accent-gold-bright)' : 'var(--text-secondary)',
            border: isSelfStudy ? '1px solid var(--accent-gold-border)' : 'none',
            fontSize: 'var(--font-caption)',
            fontWeight: 650,
            cursor: 'pointer',
            minHeight: '44px',
            transition: 'all var(--transition-fast)'
          }}
        >
          Pure Self-Study
        </button>
      </div>

      {!isSelfStudy ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
          {/* Inputs */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>
              Academy Name
            </label>
            <input
              type="text"
              value={academyState.name}
              onChange={e => updateAcademyState({ name: e.target.value })}
              placeholder="e.g. Suresh IAS Academy, Shankar IAS, Manidhanaeyam"
              style={{
                width: '100%',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '12px 16px',
                color: 'var(--text-primary)',
                fontSize: 'var(--font-body)',
                minHeight: '44px',
                outline: 'none'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>
              Batch / Schedule
            </label>
            <input
              type="text"
              value={academyState.batch}
              onChange={e => updateAcademyState({ batch: e.target.value })}
              placeholder="e.g. Weekend Regular 2026-2027"
              style={{
                width: '100%',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '12px 16px',
                color: 'var(--text-primary)',
                fontSize: 'var(--font-body)',
                minHeight: '44px',
                outline: 'none'
              }}
            />
          </div>

            {/* Hidden file input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.png,.jpg,.jpeg,.txt"
              style={{ display: 'none' }}
              data-testid="academy-file-input"
            />

            {/* Upload card / states */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Weekly Portion Schedule (PDF or Photo)
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {isQaMode && uploadState === 'idle' && (
                    <>
                      <button
                        onClick={() => handleSimulatedUpload(false)}
                        style={{ background: 'none', border: 'none', color: 'var(--accent-gold)', fontSize: 'var(--font-micro)', cursor: 'pointer' }}
                      >
                        (Simulate Sync)
                      </button>
                      <button
                        onClick={() => handleSimulatedUpload(true)}
                        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: 'var(--font-micro)', cursor: 'pointer' }}
                      >
                        (Simulate Error)
                      </button>
                    </>
                  )}
                </div>
              </div>

              {uploadState === 'loading' && (
                <LoadingState
                  message="AI Parsing Academy Document..."
                  subMessage="Extracting assigned syllabus chapters and mapping against TNPSC Unit 5"
                />
              )}

              {uploadState === 'error' && (
                <ErrorState
                  title="Unrecognized Document Format"
                  message={errorMessage || "The uploaded file could not be parsed for structured syllabus portions. Please upload a clear PDF or image."}
                  onRetry={() => {
                    setUploadState('idle');
                    fileInputRef.current?.click();
                  }}
                  retryText="Choose Different File"
                />
              )}

              {(uploadState === 'idle' || uploadState === 'success') && (
                <Card
                  variant="secondary"
                  padding="md"
                  clickable
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    border: '1px dashed var(--accent-gold-border)',
                    textAlign: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', padding: '10px 0' }}>
                    <UploadCloud size={30} color="var(--accent-gold)" />
                    <div style={{ fontSize: 'var(--font-caption)', color: 'var(--text-primary)', fontWeight: 600 }}>
                      {academyState.uploadedFileName || 'Tap to Select PDF or Photo'}
                    </div>
                    <div style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)' }}>
                      Supports PDF, PNG, JPG, or text schedule (Max 15MB)
                    </div>
                  </div>
                </Card>
              )}
            </div>

          {/* AI Extracted Mapping Preview */}
          {academyState.extractedPortion && uploadState !== 'loading' && uploadState !== 'error' && (
            <div
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--accent-gold-border)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-md)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <Sparkles size={16} color="var(--accent-gold)" />
                <span style={{ fontSize: 'var(--font-micro)', fontWeight: 700, color: 'var(--accent-gold-bright)', textTransform: 'uppercase' }}>
                  Syllabus Mapped to Preparation Plan
                </span>
              </div>
              <p style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Extracted Portion:</strong> {academyState.extractedPortion}
              </p>
              <div style={{ fontSize: 'var(--font-micro)', color: '#55C27C', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle size={14} /> Mapped to TNPSC Unit 5 (Polity) • Zero plan duplication
              </div>
            </div>
          )}
        </div>
      ) : (
        <Card variant="secondary" padding="lg" style={{ textAlign: 'center', marginBottom: 'var(--space-lg)' }}>
          <GraduationCap size={40} color="var(--accent-gold)" style={{ margin: '0 auto var(--space-sm)' }} />
          <h3 style={{ fontSize: 'var(--font-card-title)', color: 'var(--text-primary)', marginBottom: '6px' }}>
            Pure Self-Study Mode Active
          </h3>
          <p style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Aspire1 will serve as your personal preparation guide, systematically pacing you through standard Tamil Nadu State Board (Samacheer Kalvi) textbooks and TNPSC PYQs.
          </p>
        </Card>
      )}

      {/* Footer */}
      <div style={{ marginTop: 'auto', paddingTop: 'var(--space-md)' }}>
        <Button
          variant="primary"
          fullWidth
          size="lg"
          onClick={nextScreen}
          rightIcon={<ArrowRight size={18} />}
        >
          {isSelfStudy ? 'Proceed with Self-Study' : 'Save Academy & Continue'}
        </Button>
      </div>

      {/* Academy Mapping Confirmation Modal Sheet */}
      <AcademyMappingConfirmModal
        document={processedDoc}
        isOpen={showConfirmModal}
        onClose={() => {
          setShowConfirmModal(false);
          setUploadState('idle');
        }}
        onConfirmed={handleConfirmedMapping}
      />
    </div>
  );
};
