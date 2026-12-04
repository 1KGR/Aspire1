import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UILanguage, LearningLanguage } from '../../types';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ArrowRight, ArrowLeft, Check, Eye, Sliders, Sparkles } from 'lucide-react';
import { PersistenceService } from '../../services/persistenceService';

export const LanguageSetupScreen: React.FC = () => {
  const {
    uiLanguage,
    setUiLanguage,
    learningLanguage,
    setLearningLanguage,
    nextScreen,
    prevScreen,
    currentUser,
    setCurrentUser,
  } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [teachingLanguage, setTeachingLanguage] = useState<LearningLanguage>(
    currentUser?.teachingLanguage || learningLanguage || 'ta'
  );

  const [questionLanguage, setQuestionLanguage] = useState<LearningLanguage>(
    currentUser?.questionLanguage || learningLanguage || 'ta'
  );
  const [explanationLanguage, setExplanationLanguage] = useState<LearningLanguage>(
    currentUser?.explanationLanguage || learningLanguage || 'ta'
  );
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);

  const handleSaveAndContinue = async () => {
    if (currentUser) {
      const updated = {
        ...currentUser,
        uiLanguage,
        learningLanguage,
        teachingLanguage,
        questionLanguage,
        explanationLanguage,
      };
      setCurrentUser(updated);
      try {
        await PersistenceService.saveUserProfile(updated);
      } catch (err) {
        console.warn('[LanguageSetup] Save error:', err);
      }
    }
    nextScreen();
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
            justifyContent: 'center',
          }}
          aria-label="Previous step"
        >
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: 'var(--font-caption)', color: 'var(--text-muted)', fontWeight: 600 }} aria-label="Step 8 of 12" data-step="Step 8 of 12">
          {isTamil ? 'பகுதி 2 · படிப்பு முறை • மொழி விருப்பங்கள்' : 'PHASE 2 · YOUR RHYTHM & METHOD • Language Preferences'}
        </span>
        <div style={{ width: '44px' }} />
      </div>

      {/* Header */}
      <div style={{ marginBottom: 'var(--space-md)' }}>
        <h1 className="screen-title">{isTamil ? 'மொழி விருப்பங்கள்' : 'Language Preferences'}</h1>
        <p className="screen-subtitle" style={{ marginBottom: '14px' }}>
          {isTamil
            ? 'Aspire1-ல் இடைமுகம், கற்பித்தல் மற்றும் வினாக்களுக்கான மொழிகளை உங்கள் விருப்பப்படி தனித்தனியாக தேர்வு செய்யலாம்.'
            : 'Aspire1 keeps interface, teaching, and question languages independent so you can study in Tamil while navigating in English, or vice versa.'}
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
            Tamil Nadu competitive exams demand bilingual mastery. Your AI Coach explains concepts in natural Tamil while maintaining official English terminology.
          </div>
        </div>
      </div>

      {/* Control 1: UI Navigation Language */}
      <div style={{ marginBottom: 'var(--space-md)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <label style={{ fontSize: 'var(--font-caption)', fontWeight: 700, color: 'var(--text-primary)' }}>
            1. Navigation & App Interface Language
          </label>
          <Badge variant="neutral" size="sm">Buttons & Menus</Badge>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {(
            [
              { id: 'en', label: 'English', sub: 'Standard UI buttons & labels' },
              { id: 'ta', label: 'தமிழ்', sub: 'தமிழ் இடைமுகம் & மெனு' },
            ] as { id: UILanguage; label: string; sub: string }[]
          ).map((item) => {
            const isSel = uiLanguage === item.id;
            return (
              <Card
                key={item.id}
                active={isSel}
                clickable
                onClick={() => setUiLanguage(item.id)}
                padding="md"
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: '40px' }}>
                  <div>
                    <div style={{ fontSize: 'var(--font-card-title)', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)' }}>
                      {item.sub}
                    </div>
                  </div>
                  {isSel && <Check size={16} color="var(--accent-gold-bright)" />}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Control 2: Primary Study & Question Medium */}
      <div style={{ marginBottom: 'var(--space-md)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <label style={{ fontSize: 'var(--font-caption)', fontWeight: 700, color: 'var(--text-primary)' }}>
            2. Primary Study Medium
          </label>
          <Badge variant="gold" size="sm">PYQs & Explanations</Badge>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {(
            [
              { id: 'ta', label: 'தமிழ் வழி (Tamil)', sub: 'வினாக்கள், பாடங்கள் & விளக்கம்' },
              { id: 'en', label: 'English Medium', sub: 'Questions & Concept Notes' },
            ] as { id: LearningLanguage; label: string; sub: string }[]
          ).map((item) => {
            const isSel = learningLanguage === item.id;
            return (
              <Card
                key={item.id}
                active={isSel}
                clickable
                onClick={() => {
                  setLearningLanguage(item.id);
                  setTeachingLanguage(item.id);
                  setQuestionLanguage(item.id);
                  setExplanationLanguage(item.id);
                }}
                padding="md"
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: '40px' }}>
                  <div>
                    <div style={{ fontSize: 'var(--font-card-title)', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)' }}>
                      {item.sub}
                    </div>
                  </div>
                  {isSel && <Check size={16} color="var(--accent-gold-bright)" />}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Advanced Granular Customization Toggle */}
      <div style={{ marginBottom: 'var(--space-md)' }}>
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--accent-gold)',
            fontSize: 'var(--font-caption)',
            fontWeight: 650,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 0',
          }}
        >
          <Sliders size={14} />
          <span>{showAdvanced ? 'Hide Advanced Language Split' : 'Customize Teaching vs Question Language independently'}</span>
        </button>

        {showAdvanced && (
          <div
            style={{
              marginTop: '10px',
              padding: '14px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {/* Teaching Language */}
            <div>
              <div style={{ fontSize: 'var(--font-micro)', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                AI TEACHING & CONCEPT EXPLANATIONS
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {(['ta', 'en'] as LearningLanguage[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setTeachingLanguage(l)}
                    style={{
                      flex: 1,
                      padding: '8px',
                      borderRadius: 'var(--radius-xs)',
                      background: teachingLanguage === l ? 'var(--accent-gold-subtle)' : 'var(--bg-elevated)',
                      border: teachingLanguage === l ? '1px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                      color: teachingLanguage === l ? 'var(--accent-gold-bright)' : 'var(--text-secondary)',
                      fontSize: 'var(--font-caption)',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {l === 'ta' ? 'தமிழ் (Tamil)' : 'English'}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Language */}
            <div>
              <div style={{ fontSize: 'var(--font-micro)', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                PRACTICE QUESTIONS & PYQS
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {(['ta', 'en'] as LearningLanguage[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setQuestionLanguage(l)}
                    style={{
                      flex: 1,
                      padding: '8px',
                      borderRadius: 'var(--radius-xs)',
                      background: questionLanguage === l ? 'var(--accent-gold-subtle)' : 'var(--bg-elevated)',
                      border: questionLanguage === l ? '1px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                      color: questionLanguage === l ? 'var(--accent-gold-bright)' : 'var(--text-secondary)',
                      fontSize: 'var(--font-caption)',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {l === 'ta' ? 'தமிழ் (Tamil)' : 'English'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Live Preview Demonstration Card */}
      <div
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--accent-gold-border)',
          borderRadius: 'var(--radius-md)',
          padding: 'var(--space-md)',
          marginBottom: 'var(--space-lg)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <Eye size={16} color="var(--accent-gold)" />
          <span style={{ fontSize: 'var(--font-micro)', color: 'var(--accent-gold-bright)', fontWeight: 700, textTransform: 'uppercase' }}>
            Preview Selected Preference
          </span>
        </div>

        <div style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)', padding: '10px 14px', marginBottom: '8px' }}>
          <div style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)', marginBottom: '4px' }}>
            UI Button Label (Language: {uiLanguage.toUpperCase()}):
          </div>
          <div style={{ display: 'inline-block', padding: '4px 10px', background: 'var(--accent-gold-subtle)', borderRadius: 'var(--radius-xs)', fontSize: 'var(--font-caption)', color: 'var(--accent-gold-bright)', fontWeight: 650 }}>
            {uiLanguage === 'en' ? 'Start 15-Minute Practice' : '15 நிமிட பயிற்சியைத் தொடங்கு'}
          </div>
        </div>

        <div style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)', padding: '10px 14px' }}>
          <div style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)', marginBottom: '4px' }}>
            Practice Question (Language: {questionLanguage.toUpperCase()}):
          </div>
          <div
            style={{ fontSize: 'var(--font-caption)', color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: 1.75 }}
            className={questionLanguage === 'ta' ? 'font-tamil' : ''}
          >
            {questionLanguage === 'ta'
              ? '“இந்திய அரசியலமைப்பின் 32-வது உறுப்பு எந்த அடிப்படை உரிமையைப் பாதுகாக்கிறது?”'
              : '“Which fundamental right does Article 32 of the Constitution guarantee?”'}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ marginTop: 'auto', paddingTop: 'var(--space-md)' }}>
        <Button
          variant="primary"
          fullWidth
          size="lg"
          onClick={handleSaveAndContinue}
          rightIcon={<ArrowRight size={18} />}
        >
          Confirm Language Selection
        </Button>
      </div>
    </div>
  );
};
