import React, { useState } from 'react';
import { X } from 'lucide-react';
import { AcademyDocument } from '../../types';
import { useApp } from '../../context/AppContext';
import { DocumentPipelineService } from '../../services/documentPipelineService';

interface AcademyMappingConfirmModalProps {
  document: AcademyDocument | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmed?: () => void;
}

export const AcademyMappingConfirmModal: React.FC<AcademyMappingConfirmModalProps> = ({
  document,
  isOpen,
  onClose,
  onConfirmed,
}) => {
  const { uiLanguage, addXp } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [selectedTopics, setSelectedTopics] = useState<string[]>(() => {
    return document?.mappedTopics?.filter(t => t.confirmed).map(t => t.topicId) || [];
  });
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen || !document) return null;

  const toggleTopic = (topicId: string) => {
    setSelectedTopics(prev =>
      prev.includes(topicId) ? prev.filter(id => id !== topicId) : [...prev, topicId]
    );
  };

  const handleConfirm = async () => {
    setIsSaving(true);
    try {
      await DocumentPipelineService.confirmMappedTopics(document, selectedTopics);
      addXp(40);
      if (onConfirmed) onConfirmed();
      onClose();
    } catch (e) {
      console.error('Error confirming topics:', e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(11, 11, 13, 0.88)',
        backdropFilter: 'blur(10px)',
        zIndex: 130,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isTamil ? 'கண்டறியப்பட்ட பாடப்பகுதிகளை உறுதி செய்க' : 'Confirm Extracted Topics'}
        style={{
          width: '100%',
          maxWidth: '520px',
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderRadius: '20px',
          padding: '28px 24px',
          color: '#F8FAFC',
          boxShadow: '8px 8px 0px #000000, 0 24px 60px rgba(0, 0, 0, 0.85)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
          <div>
            <span
              className="codedex-pill"
              style={{
                fontSize: '10px',
                background: '#FFC759',
                color: '#000000',
                display: 'inline-flex',
                marginBottom: '8px',
              }}
            >
              {isTamil ? 'பாடத்திட்ட பொருத்தம்' : 'AI SYLLABUS EXTRACTION'}
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 900, margin: 0, fontFamily: 'var(--font-family-headline)' }}>
              {isTamil ? 'கண்டறியப்பட்ட பாடப்பகுதிகளை உறுதி செய்க' : 'Confirm Extracted Topics'}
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
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ fontSize: '13px', color: '#CBD5E1', lineHeight: 1.5, margin: '0 0 20px 0' }}>
          {isTamil
            ? `உங்கள் "${document.filename}" கோப்பிலிருந்து இந்த தலைப்புகள் பிரித்தெடுக்கப்பட்டன. உங்கள் தயாரிப்பு இயந்திரத்தில் சேர்க்கப்பட வேண்டியவற்றைத் தேர்வு செய்க.`
            : `We parsed "${document.filename}". Review the mapped topics below before syncing with your daily preparation engine.`}
        </p>

        {/* Topics List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px', maxHeight: '42vh', overflowY: 'auto', padding: '2px' }}>
          {document.mappedTopics?.map(topic => {
            const isChecked = selectedTopics.includes(topic.topicId);
            return (
              <div
                key={topic.topicId}
                role="button"
                tabIndex={0}
                onClick={() => toggleTopic(topic.topicId)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleTopic(topic.topicId);
                  }
                }}
                className="codedex-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 14px',
                  backgroundColor: isChecked ? '#151C33' : '#0B101E',
                  borderColor: isChecked ? '#FFC759' : '#000000',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => {}}
                  style={{
                    width: '18px',
                    height: '18px',
                    accentColor: '#FFC759',
                    cursor: 'pointer',
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 800, color: '#FFFFFF' }}>
                    {isTamil ? topic.topicNameTa : topic.topicNameEn}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px', fontWeight: 600 }}>
                    {Math.round(topic.confidence * 100)}% {isTamil ? 'பொருத்தம்' : 'confidence match'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            onClick={onClose}
            className="codedex-btn codedex-btn-dark"
            style={{
              flex: 1,
              height: '46px',
              fontSize: '13px',
            }}
          >
            {isTamil ? 'ரத்து' : 'Cancel'}
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSaving || selectedTopics.length === 0}
            className="codedex-btn codedex-btn-gold"
            style={{
              flex: 2,
              height: '46px',
              fontSize: '13px',
            }}
          >
            {isSaving
              ? (isTamil ? 'இணைக்கிறது...' : 'Syncing...')
              : (isTamil ? `இணைக்க (${selectedTopics.length})` : `Confirm & Sync (${selectedTopics.length})`)}
          </button>
        </div>
      </div>
    </div>
  );
};
