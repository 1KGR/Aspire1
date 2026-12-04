import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BetaAnalyticsService } from '../../services/betaAnalyticsService';
import { BetaFeedbackCategory } from '../../types/beta';
import { X, CheckCircle, MessageSquare, Globe, PhoneCall } from 'lucide-react';

interface CallbackRequestEntry {
  id: string;
  name: string;
  phone: string;
  slot: string;
  topic: string;
  comment: string;
  createdAt: string;
}

const CALLBACK_STORAGE_KEY = 'aspire1_callback_requests';

interface BetaFeedbackModalProps {
  currentRoute: string;
  onClose: () => void;
}

export const BetaFeedbackModal: React.FC<BetaFeedbackModalProps> = ({ currentRoute, onClose }) => {
  const { uiLanguage, learningLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'general' | 'language' | 'callback'>('callback');
  const [category, setCategory] = useState<BetaFeedbackCategory>('Confusing');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedType, setSubmittedType] = useState<'feedback' | 'callback'>('feedback');

  // Callback request state
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackSlot, setCallbackSlot] = useState<'Morning (9–12)' | 'Afternoon (12–4)' | 'Evening (4–8)'>('Evening (4–8)');
  const [callbackTopic, setCallbackTopic] = useState('Study Plan & Guidance');
  const [callbackComment, setCallbackComment] = useState('');
  const [callbackError, setCallbackError] = useState('');
  const [recentCallbacks, setRecentCallbacks] = useState<CallbackRequestEntry[]>(() => {
    try {
      const raw = localStorage.getItem(CALLBACK_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CallbackRequestEntry[]) : [];
    } catch {
      return [];
    }
  });

  // Language feedback state
  const [naturalness, setNaturalness] = useState<'NATURAL' | 'AVERAGE' | 'AWKWARD'>('NATURAL');
  const [terminologyClarity, setTerminologyClarity] = useState<'CLEAR' | 'CONFUSING'>('CLEAR');
  const [readability, setReadability] = useState<'GOOD' | 'STRAINED'>('GOOD');
  const [switchingExperience, setSwitchingExperience] = useState<'SEAMLESS' | 'CONFUSING'>('SEAMLESS');

  const categories: BetaFeedbackCategory[] = [
    'Confusing',
    'Incorrect',
    'Difficult',
    'Helpful',
    'Trust concern',
    'UI problem',
    'Suggestion'
  ];

  const handleSubmitGeneral = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await BetaAnalyticsService.submitFeedback(category, currentRoute, comment);
    setSubmitting(false);
    setSubmittedType('feedback');
    setSubmitted(true);
    setTimeout(() => onClose(), 1500);
  };

  const handleSubmitLanguage = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await BetaAnalyticsService.submitLanguageFeedback({
      uiLanguage,
      contentLanguage: learningLanguage,
      naturalness,
      terminologyClarity,
      readability,
      switchingExperience,
      comment: comment || undefined,
    });
    setSubmitting(false);
    setSubmittedType('feedback');
    setSubmitted(true);
    setTimeout(() => onClose(), 1500);
  };

  const handleSubmitCallback = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = callbackPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      setCallbackError(isTamil ? 'சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்.' : 'Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    setCallbackError('');
    setSubmitting(true);
    const entry: CallbackRequestEntry = {
      id: `CB-${Date.now().toString(36).toUpperCase()}`,
      name: callbackName.trim() || 'Aspirant',
      phone: callbackPhone.trim(),
      slot: callbackSlot,
      topic: callbackTopic,
      comment: callbackComment.trim(),
      createdAt: new Date().toISOString(),
    };
    try {
      await fetch('/api/callback-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...entry, route: currentRoute }),
      });
    } catch {
      // Offline / local fallback still saves to localStorage
    }
    try {
      const updated = [entry, ...recentCallbacks].slice(0, 5);
      setRecentCallbacks(updated);
      localStorage.setItem(CALLBACK_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    setSubmitting(false);
    setSubmittedType('callback');
    setSubmitted(true);
    setTimeout(() => onClose(), 1800);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(8px)',
        zIndex: 250,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isTamil ? 'பீட்டா பயனர் கருத்து' : 'Beta Aspirant Feedback'}
        style={{
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderRadius: '20px',
          padding: '24px',
          maxWidth: '500px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '8px 8px 0px #000000, 0 24px 60px rgba(0, 0, 0, 0.85)',
          color: '#F8FAFC',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              className="codedex-pill"
              style={{ background: '#FFC759', color: '#000000', padding: '4px 10px', fontSize: '12px' }}
            >
              🧪 BETA
            </span>
            <h3 style={{ fontSize: '17px', fontWeight: 900, margin: 0, fontFamily: 'var(--font-family-headline)' }}>
              {isTamil ? 'பீட்டா பயனர் கருத்து' : 'Beta Aspirant Feedback'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="codedex-btn codedex-btn-dark"
            style={{
              width: '36px',
              height: '36px',
              padding: 0,
              borderRadius: '10px',
            }}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '32px 16px' }}>
            <CheckCircle size={44} color="#3BCA6D" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ fontSize: '16px', fontWeight: 900, color: '#FFFFFF', margin: '0 0 6px 0' }}>
              {submittedType === 'callback'
                ? (isTamil ? 'அழைப்பு கோரிக்கை பதிவானது!' : 'Callback Request Confirmed!')
                : (isTamil ? 'நன்றி! உங்கள் கருத்து பதிவானது.' : 'Thank you! Feedback recorded.')}
            </h4>
            <p style={{ fontSize: '13px', color: '#94A3B8', margin: 0 }}>
              {submittedType === 'callback'
                ? (isTamil ? 'நீங்கள் தேர்ந்தெடுத்த நேரத்தில் எங்கள் வழிகாட்டி குழு உங்களை தொடர்பு கொள்ளும்.' : 'Our mentor & support team will reach out during your selected slot.')
                : (isTamil ? 'உங்கள் கருத்து அஸ்பையர்1 தயாரிப்பை மேம்படுத்த உதவும்.' : 'Your feedback directly refines the Aspire1 learning journey.')}
            </p>
          </div>
        ) : (
          <>
            {/* Tab switch */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', borderBottom: '2px solid #000000', paddingBottom: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setActiveTab('callback')}
                className={`codedex-btn ${activeTab === 'callback' ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  fontSize: '11.5px',
                  minWidth: '130px',
                }}
              >
                <PhoneCall size={13} />
                <span>{isTamil ? 'அழைப்பு & கருத்து' : 'Callback & Comment'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('general')}
                className={`codedex-btn ${activeTab === 'general' ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  fontSize: '11.5px',
                  minWidth: '120px',
                }}
              >
                <MessageSquare size={13} />
                <span>{isTamil ? 'பொதுவான கருத்து' : 'Experience'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('language')}
                className={`codedex-btn ${activeTab === 'language' ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  fontSize: '11.5px',
                  minWidth: '110px',
                }}
              >
                <Globe size={13} />
                <span>{isTamil ? 'மொழி' : 'Language'}</span>
              </button>
            </div>

            {activeTab === 'callback' ? (
              <form onSubmit={handleSubmitCallback}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#CBD5E1', marginBottom: '5px' }}>
                      {isTamil ? 'உங்கள் பெயர்' : 'Your Name'}
                    </label>
                    <input
                      type="text"
                      value={callbackName}
                      onChange={e => setCallbackName(e.target.value.slice(0, 60))}
                      placeholder={isTamil ? 'எ.கா. கார்த்திக்' : 'e.g. Karthik'}
                      style={{
                        width: '100%',
                        backgroundColor: '#0B101E',
                        border: '2px solid #000000',
                        borderRadius: '10px',
                        color: '#FFFFFF',
                        fontSize: '12.5px',
                        padding: '9px 10px',
                        boxSizing: 'border-box',
                        outline: 'none',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#CBD5E1', marginBottom: '5px' }}>
                      {isTamil ? 'தொலைபேசி / WhatsApp *' : 'Phone / WhatsApp *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={callbackPhone}
                      onChange={e => {
                        setCallbackPhone(e.target.value.slice(0, 16));
                        if (callbackError) setCallbackError('');
                      }}
                      placeholder="+91 98765 43210"
                      style={{
                        width: '100%',
                        backgroundColor: '#0B101E',
                        border: '2px solid #000000',
                        borderRadius: '10px',
                        color: '#FFFFFF',
                        fontSize: '12.5px',
                        padding: '9px 10px',
                        boxSizing: 'border-box',
                        outline: 'none',
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#CBD5E1', marginBottom: '6px' }}>
                    {isTamil ? 'விருப்பமான நேரம்' : 'Preferred Callback Slot'}
                  </label>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {(['Morning (9–12)', 'Afternoon (12–4)', 'Evening (4–8)'] as const).map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setCallbackSlot(slot)}
                        className={`codedex-btn ${callbackSlot === slot ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                        style={{ flex: 1, padding: '6px 8px', fontSize: '11px', borderRadius: '9999px' }}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#CBD5E1', marginBottom: '5px' }}>
                    {isTamil ? 'தலைப்பு' : 'Topic'}
                  </label>
                  <select
                    value={callbackTopic}
                    onChange={e => setCallbackTopic(e.target.value)}
                    style={{
                      width: '100%',
                      backgroundColor: '#0B101E',
                      border: '2px solid #000000',
                      borderRadius: '10px',
                      color: '#FFFFFF',
                      fontSize: '12.5px',
                      padding: '9px 10px',
                      boxSizing: 'border-box',
                      outline: 'none',
                    }}
                  >
                    <option value="Study Plan & Guidance">{isTamil ? 'படிப்பு திட்டம் & வழிகாட்டுதல்' : 'Study Plan & Guidance'}</option>
                    <option value="TNPSC / TNUSRB Counselling">{isTamil ? 'TNPSC / TNUSRB தேர்வு ஆலோசனை' : 'TNPSC / TNUSRB Counselling'}</option>
                    <option value="Mock Test / Syllabus Doubt">{isTamil ? 'மாதிரித் தேர்வு / பாடத்திட்ட சந்தேகம்' : 'Mock Test / Syllabus Doubt'}</option>
                    <option value="Technical Support">{isTamil ? 'தொழில்நுட்ப உதவி' : 'Technical Support'}</option>
                  </select>
                </div>

                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#CBD5E1', marginBottom: '5px' }}>
                    {isTamil ? 'கருத்து / கேள்வி' : 'Comment / Question'}
                  </label>
                  <textarea
                    value={callbackComment}
                    onChange={e => setCallbackComment(e.target.value.slice(0, 400))}
                    placeholder={isTamil ? 'உங்கள் சந்தேகம் அல்லது கருத்தை இங்கே எழுதுங்கள்...' : 'Add your comment, exam goal, or callback note...'}
                    rows={3}
                    style={{
                      width: '100%',
                      backgroundColor: '#0B101E',
                      border: '2.5px solid #000000',
                      boxShadow: '3px 3px 0px #000000',
                      borderRadius: '12px',
                      color: '#FFFFFF',
                      fontSize: '12.5px',
                      padding: '10px',
                      boxSizing: 'border-box',
                      resize: 'none',
                      fontFamily: 'inherit',
                      outline: 'none',
                    }}
                  />
                  <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', textAlign: 'right', marginTop: '4px', fontWeight: 700 }}>
                    {callbackComment.length}/400
                  </span>
                </div>

                {callbackError && (
                  <div style={{ fontSize: '11.5px', color: '#FF6B6B', fontWeight: 700, marginBottom: '10px' }}>
                    {callbackError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="codedex-btn codedex-btn-gold"
                  style={{ width: '100%', padding: '12px', fontSize: '13px' }}
                >
                  {submitting
                    ? (isTamil ? 'பதிவாகிறது...' : 'Submitting...')
                    : (isTamil ? '📞 அழைப்பு கோரிக்கையை அனுப்புக' : '📞 Request Callback & Save Comment')}
                </button>

                {recentCallbacks.length > 0 && (
                  <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ fontSize: '11px', fontWeight: 800, color: '#94A3B8', marginBottom: '6px' }}>
                      {isTamil ? 'சமீபத்திய கோரிக்கைகள்' : 'Recent Callback Requests'}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {recentCallbacks.slice(0, 2).map(cb => (
                        <div
                          key={cb.id}
                          style={{
                            padding: '8px 10px',
                            borderRadius: '8px',
                            backgroundColor: '#0B101E',
                            border: '1px solid rgba(255,255,255,0.08)',
                            fontSize: '11px',
                            color: '#CBD5E1',
                          }}
                        >
                          <div style={{ fontWeight: 800, color: '#FFC759' }}>
                            {cb.id} • {cb.topic} ({cb.slot})
                          </div>
                          {cb.comment && <div style={{ marginTop: '2px', color: '#94A3B8' }}>{cb.comment}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </form>
            ) : activeTab === 'general' ? (
              <form onSubmit={handleSubmitGeneral}>
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#CBD5E1', marginBottom: '8px' }}>
                    {isTamil ? 'கருத்து வகை' : 'Feedback Category'}
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {categories.map(cat => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`codedex-btn ${category === cat ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '9999px',
                          fontSize: '11px',
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '18px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#CBD5E1', marginBottom: '6px' }}>
                    {isTamil ? 'விவரம் (விருப்பத்தேர்வு)' : 'Details (Optional)'}
                  </label>
                  <textarea
                    value={comment}
                    onChange={e => setComment(e.target.value.slice(0, 300))}
                    placeholder={isTamil ? 'உங்கள் அனுபவம் அல்லது பிரச்சனையை பகிருங்கள்...' : 'Share your thought, difficulty, or question...'}
                    rows={3}
                    style={{
                      width: '100%',
                      backgroundColor: '#0B101E',
                      border: '2.5px solid #000000',
                      boxShadow: '3px 3px 0px #000000',
                      borderRadius: '12px',
                      color: '#FFFFFF',
                      fontSize: '12.5px',
                      padding: '10px',
                      boxSizing: 'border-box',
                      resize: 'none',
                      fontFamily: 'inherit',
                      outline: 'none',
                    }}
                  />
                  <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', textAlign: 'right', marginTop: '4px', fontWeight: 700 }}>
                    {comment.length}/300
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="codedex-btn codedex-btn-gold"
                  style={{
                    width: '100%',
                    padding: '12px',
                    fontSize: '13px',
                  }}
                >
                  {submitting ? (isTamil ? 'பதிவாகிறது...' : 'Submitting...') : (isTamil ? 'கருத்தை அனுப்புக' : 'Submit Feedback')}
                </button>
              </form>
            ) : (
              <form onSubmit={handleSubmitLanguage}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#CBD5E1', marginBottom: '6px' }}>
                      Tamil Naturalness (தமிழ் இயல்புத்தன்மை)
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {(['NATURAL', 'AVERAGE', 'AWKWARD'] as const).map(opt => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setNaturalness(opt)}
                          className={`codedex-btn ${naturalness === opt ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                          style={{
                            flex: 1,
                            padding: '8px 6px',
                            fontSize: '11px',
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#CBD5E1', marginBottom: '6px' }}>
                      Terminology Clarity (கலைச்சொல் தெளிவு)
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {(['CLEAR', 'CONFUSING'] as const).map(opt => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setTerminologyClarity(opt)}
                          className={`codedex-btn ${terminologyClarity === opt ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                          style={{
                            flex: 1,
                            padding: '8px 6px',
                            fontSize: '11px',
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#CBD5E1', marginBottom: '6px' }}>
                      EN/TA Switching (மொழி மாற்றம்)
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {(['SEAMLESS', 'CONFUSING'] as const).map(opt => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSwitchingExperience(opt)}
                          className={`codedex-btn ${switchingExperience === opt ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                          style={{
                            flex: 1,
                            padding: '8px 6px',
                            fontSize: '11px',
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="codedex-btn codedex-btn-gold"
                  style={{
                    width: '100%',
                    padding: '12px',
                    fontSize: '13px',
                  }}
                >
                  {submitting ? (isTamil ? 'பதிவாகிறது...' : 'Submitting...') : (isTamil ? 'மொழி கருத்தை அனுப்புக' : 'Submit Language Feedback')}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};
