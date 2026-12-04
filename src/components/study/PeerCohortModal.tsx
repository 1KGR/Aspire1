import React, { useState } from 'react';
import {
  Users,
  Award,
  X,
  Send,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  MapPin,
  TrendingUp,
  FileText,
  Star,
  Sparkles,
  Search,
  MessageSquare,
  ShieldCheck,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { PeerCohortService } from '../../services/peerCohortService';
import {
  StudyCircle,
  TamilNaduDistrict,
  MainsQuestionPrompt,
  PeerAnswerSubmission,
} from '../../types/peerCohort';

interface PeerCohortModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  asPage?: boolean;
}

export const PeerCohortModal: React.FC<PeerCohortModalProps> = ({
  isOpen: propIsOpen,
  onClose: propOnClose,
  asPage = false,
}) => {
  const { isPeerCohortOpen, closePeerCohort, uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';
  const isOpen = propIsOpen !== undefined ? propIsOpen : isPeerCohortOpen;
  const onClose = propOnClose || closePeerCohort;

  const [activeTab, setActiveTab] = useState<'circles' | 'reviews' | 'submit'>('circles');
  const [selectedDistrict, setSelectedDistrict] = useState<TamilNaduDistrict>('All Tamil Nadu');
  const [circles, setCircles] = useState<StudyCircle[]>(() => PeerCohortService.getStudyCircles());
  const [activeCircleId, setActiveCircleId] = useState<string>(() =>
    PeerCohortService.getUserActiveCircleId()
  );

  const questions = PeerCohortService.getMainsQuestions();
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(questions[0]?.id || 'mains_q1');
  const selectedQuestion: MainsQuestionPrompt =
    PeerCohortService.getQuestionById(selectedQuestionId) || questions[0];

  const [submissions, setSubmissions] = useState<PeerAnswerSubmission[]>(() =>
    PeerCohortService.getSubmissions()
  );

  // New Answer Submission State
  const [newAnswerText, setNewAnswerText] = useState<string>('');
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);

  // Peer Review Form State (for reviewing another's answer)
  const [reviewingSubmissionId, setReviewingSubmissionId] = useState<string | null>(null);
  const rubricCriteria = PeerCohortService.getRubricCriteria();
  const [rubricScores, setRubricScores] = useState<Record<string, number>>({
    intro_context: 2,
    content_depth: 4.5,
    tn_policy_cases: 2.5,
    structure_subheadings: 2,
    critical_analysis: 1.5,
    conclusion_admin_solution: 1,
  });
  const [reviewStrengthEn, setReviewStrengthEn] = useState<string>('');
  const [reviewImprovementEn, setReviewImprovementEn] = useState<string>('');
  const [reviewSubmittedSuccess, setReviewSubmittedSuccess] = useState<boolean>(false);

  if (!isOpen && !asPage) return null;

  const activeCircle = circles.find((c) => c.id === activeCircleId) || circles[0];
  const questionSubmissions = submissions.filter((s) => s.questionId === selectedQuestionId);

  const handleJoinCircle = (circleId: string) => {
    arcadeAudio.play('correct');
    setActiveCircleId(circleId);
    PeerCohortService.setUserActiveCircleId(circleId);
  };

  const handleFilterDistrict = (dist: TamilNaduDistrict) => {
    arcadeAudio.play('pop');
    setSelectedDistrict(dist);
    setCircles(PeerCohortService.getStudyCircles(dist));
  };

  const handleScoreChange = (criteriaId: string, val: number) => {
    arcadeAudio.play('click');
    setRubricScores((prev) => ({
      ...prev,
      [criteriaId]: val,
    }));
  };

  const totalEvaluatedScore = Object.values(rubricScores).reduce((a, b) => a + b, 0);

  const handleSubmitPeerReview = (subId: string) => {
    arcadeAudio.play('correct');
    const scoreItems = Object.entries(rubricScores).map(([criteriaId, assignedMarks]) => ({
      criteriaId,
      assignedMarks,
    }));

    const updated = PeerCohortService.submitReview(subId, {
      scores: scoreItems,
      strengthsEn: reviewStrengthEn || 'Excellent conceptual depth and citation of landmark cases.',
      strengthsTa: reviewStrengthEn || 'சிறப்பான சட்டக் கட்டமைப்பு மற்றும் முக்கிய தீர்ப்புகளின் மேற்கோள்.',
      improvementEn: reviewImprovementEn || 'Include statistical figures and departmental schemes.',
      improvementTa: reviewImprovementEn || 'புள்ளிவிவரங்கள் மற்றும் துறை சார்ந்த திட்டங்களைச் சேர்க்கலாம்.',
    });

    if (updated) {
      setSubmissions(PeerCohortService.getSubmissions());
      setReviewSubmittedSuccess(true);
      setTimeout(() => {
        setReviewSubmittedSuccess(false);
        setReviewingSubmissionId(null);
      }, 1500);
    }
  };

  const handleSubmitNewAnswer = () => {
    if (!newAnswerText.trim()) return;
    arcadeAudio.play('correct');
    PeerCohortService.submitAnswer(selectedQuestionId, newAnswerText, activeCircle.district);
    setSubmissions(PeerCohortService.getSubmissions());
    setSubmittedSuccess(true);
    setNewAnswerText('');
    setTimeout(() => {
      setSubmittedSuccess(false);
      setActiveTab('reviews');
    }, 1800);
  };

  const wordCount = newAnswerText.trim().split(/\s+/).filter(Boolean).length;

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
        backgroundColor: 'rgba(5, 10, 20, 0.94)',
        backdropFilter: 'blur(16px)',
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
          maxWidth: asPage ? '100%' : '1240px',
          height: asPage ? 'auto' : '92vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          backgroundColor: asPage ? 'transparent' : '#0A0F1D',
          border: asPage ? 'none' : '3px solid #000000',
          boxShadow: asPage ? 'none' : '10px 10px 0px #000000',
          borderRadius: asPage ? '0px' : '16px',
          display: 'flex',
          flexDirection: 'column',
          overflow: asPage ? 'visible' : 'hidden',
        }}
      >
        {/* Modal Header */}
        <header
          style={{
            padding: '16px 24px',
            background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
            borderBottom: '3px solid #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                background: '#2563EB',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                flexShrink: 0,
              }}
            >
              <Users size={22} strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 900,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    background: '#1E3A8A',
                    color: '#93C5FD',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    border: '1.5px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                  }}
                >
                  Stage 21 • Peer Cohort Hub
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    backgroundColor: '#064E3B',
                    color: '#6EE7B7',
                    fontWeight: 900,
                    padding: '2px 8px',
                    borderRadius: '6px',
                    border: '1.5px solid #000000',
                    boxShadow: '2px 2px 0px #000000',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <ShieldCheck size={13} /> TNPSC 6-Point Rubric
                </span>
              </div>
              <h2 className="font-headline" style={{ margin: '4px 0 0 0', fontSize: '18px', fontWeight: 900, color: '#f8fafc' }}>
                {isTamil
                  ? 'மாவட்ட கூட்டுப் படிப்பு வட்டம் & முதன்மைத் தேர்வு மதிப்பீடு'
                  : 'District Study Circles & Mains Peer Review Exchange'}
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Active Circle Pill */}
            <div
              className="codedex-card"
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                backgroundColor: '#1E293B',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <MapPin size={14} color="#f59e0b" />
              <span style={{ fontSize: '12px', color: '#f8fafc', fontWeight: 800 }}>
                {isTamil ? activeCircle.nameTa : activeCircle.nameEn}
              </span>
              <span
                style={{
                  fontSize: '10px',
                  backgroundColor: '#10b981',
                  color: '#ffffff',
                  fontWeight: 900,
                  padding: '2px 6px',
                  borderRadius: '6px',
                  border: '1px solid #000000',
                }}
              >
                {activeCircle.activeTodayCount} Online
              </span>
            </div>

            {asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-gold font-headline"
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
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
                <span>{isTamil ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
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
                  padding: '8px',
                  borderRadius: '8px',
                  backgroundColor: '#1E293B',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  color: '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                title="Close (Esc)"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </header>

        {/* Tab Navigation */}
        <div
          style={{
            display: 'flex',
            gap: '10px',
            padding: '8px 20px',
            backgroundColor: '#0F172A',
            borderBottom: '3px solid #000000',
            overflowX: 'auto',
          }}
        >
          <button
            onClick={() => {
              arcadeAudio.play('pop');
              setActiveTab('circles');
            }}
            className="codedex-btn font-headline"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 900,
              cursor: 'pointer',
              border: '2px solid #000000',
              backgroundColor: activeTab === 'circles' ? '#2563EB' : '#1E293B',
              boxShadow: activeTab === 'circles' ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
              color: activeTab === 'circles' ? '#ffffff' : '#94a3b8',
              whiteSpace: 'nowrap',
            }}
          >
            <Users size={15} />
            <span>{isTamil ? 'மாவட்டப் படிப்பு வட்டங்கள்' : 'District Study Circles & Radar'}</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('pop');
              setActiveTab('reviews');
            }}
            className="codedex-btn font-headline"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 900,
              cursor: 'pointer',
              border: '2px solid #000000',
              backgroundColor: activeTab === 'reviews' ? '#F59E0B' : '#1E293B',
              boxShadow: activeTab === 'reviews' ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
              color: activeTab === 'reviews' ? '#000000' : '#94a3b8',
              whiteSpace: 'nowrap',
            }}
          >
            <FileText size={15} />
            <span>{isTamil ? 'விடைத்தாள் மதிப்பீட்டு அரங்கம்' : 'Mains Answer Peer Review Exchange'}</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('pop');
              setActiveTab('submit');
            }}
            className="codedex-btn font-headline"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 900,
              cursor: 'pointer',
              border: '2px solid #000000',
              backgroundColor: activeTab === 'submit' ? '#10B981' : '#1E293B',
              boxShadow: activeTab === 'submit' ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
              color: activeTab === 'submit' ? '#000000' : '#94a3b8',
              whiteSpace: 'nowrap',
            }}
          >
            <Send size={15} />
            <span>{isTamil ? 'உங்கள் விடையை சமர்ப்பிக்கவும்' : 'Submit Answer for Peer Review'}</span>
          </button>
        </div>

        {/* Main Content Workspace */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          {/* ============================================================== */}
          {/* TAB 1: DISTRICT STUDY CIRCLES & LIVE PEER RADAR                */}
          {/* ============================================================== */}
          {activeTab === 'circles' && (
            <div style={{ padding: '24px 32px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
              {/* District Filter Chips */}
              <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '14px', marginBottom: '18px' }}>
                {(
                  [
                    'All Tamil Nadu',
                    'Chennai',
                    'Madurai',
                    'Coimbatore',
                    'Tiruchirappalli',
                    'Salem',
                    'Tirunelveli',
                  ] as TamilNaduDistrict[]
                ).map((dist) => (
                  <button
                    key={dist}
                    onClick={() => handleFilterDistrict(dist)}
                    className="codedex-btn"
                    style={{
                      padding: '6px 14px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: 900,
                      cursor: 'pointer',
                      border: '2px solid #000000',
                      boxShadow: selectedDistrict === dist ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                      backgroundColor: selectedDistrict === dist ? '#2563EB' : '#1E293B',
                      color: selectedDistrict === dist ? '#ffffff' : '#94A3B8',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {dist}
                  </button>
                ))}
              </div>

              {/* Circles Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                  gap: '18px',
                  marginBottom: '28px',
                }}
              >
                {circles.map((circle) => {
                  const isCurrent = circle.id === activeCircleId;
                  return (
                    <div
                      key={circle.id}
                      className={isCurrent ? 'codedex-card-raised' : 'codedex-card'}
                      style={{
                        borderRadius: '14px',
                        backgroundColor: '#1E293B',
                        border: '2.5px solid #000000',
                        borderTop: isCurrent ? '6px solid #F59E0B' : '2.5px solid #000000',
                        boxShadow: isCurrent ? '6px 6px 0px #000000' : '4px 4px 0px #000000',
                        padding: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        transform: isCurrent ? 'translate(-2px, -2px)' : 'none',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 900,
                              backgroundColor: '#0F172A',
                              color: '#FEF08A',
                              padding: '3px 8px',
                              borderRadius: '6px',
                              border: '1.5px solid #000000',
                            }}
                          >
                            State Rank #{circle.rankInState}
                          </span>
                          <span style={{ fontSize: '11px', color: '#34D399', fontWeight: 800 }}>
                            {circle.activeTodayCount} Aspirants Active Now
                          </span>
                        </div>

                        <h3 className="font-headline" style={{ margin: '0 0 6px 0', fontSize: '16px', fontWeight: 900, color: '#f8fafc' }}>
                          {isTamil ? circle.nameTa : circle.nameEn}
                        </h3>

                        <p style={{ margin: '0 0 14px 0', fontSize: '12px', color: '#94a3b8' }}>
                          Target: <strong style={{ color: '#FEF08A' }}>{circle.targetExam}</strong>
                        </p>

                        {/* Weekly Target Progress */}
                        <div
                          className="codedex-card"
                          style={{
                            padding: '12px',
                            borderRadius: '10px',
                            backgroundColor: '#0F172A',
                            border: '1.5px solid #000000',
                            marginBottom: '14px',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cbd5e1', marginBottom: '6px' }}>
                            <span style={{ fontWeight: 700 }}>Weekly Milestone</span>
                            <span style={{ fontWeight: 900, color: '#fbbf24' }}>{circle.progressPercent}%</span>
                          </div>
                          <div
                            style={{
                              height: '8px',
                              borderRadius: '4px',
                              backgroundColor: '#1E293B',
                              border: '1px solid #000000',
                              overflow: 'hidden',
                              marginBottom: '6px',
                            }}
                          >
                            <div
                              style={{
                                height: '100%',
                                width: `${circle.progressPercent}%`,
                                background: 'linear-gradient(90deg, #f59e0b 0%, #10b981 100%)',
                              }}
                            />
                          </div>
                          <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600 }}>
                            {isTamil ? circle.weeklyTargetTa : circle.weeklyTarget}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '2px solid #000000' }}>
                        <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 700 }}>
                          {circle.memberCount} Verified Aspirants
                        </span>

                        <button
                          onClick={() => handleJoinCircle(circle.id)}
                          className="codedex-btn"
                          style={{
                            padding: '8px 16px',
                            borderRadius: '8px',
                            fontSize: '12px',
                            fontWeight: 900,
                            cursor: 'pointer',
                            border: '2px solid #000000',
                            boxShadow: '3px 3px 0px #000000',
                            backgroundColor: isCurrent ? '#10b981' : '#2563EB',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          {isCurrent ? (
                            <>
                              <CheckCircle2 size={14} /> Active Circle
                            </>
                          ) : (
                            <>
                              Join Circle <ChevronRight size={14} />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Circle Live Activity Stream */}
              <div
                className="codedex-card-raised"
                style={{
                  padding: '20px 24px',
                  borderRadius: '14px',
                  backgroundColor: '#1E293B',
                  border: '2px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                  <TrendingUp size={18} color="#f59e0b" />
                  <h4 className="font-headline" style={{ margin: 0, fontSize: '15px', fontWeight: 900, color: '#f8fafc' }}>
                    {isTamil ? 'நேரலை படிப்பு வட்ட நடவடிக்கைகள்' : 'Live Peer Activity Stream'}
                  </h4>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {activeCircle.activities.map((act) => (
                    <div
                      key={act.id}
                      className="codedex-card"
                      style={{
                        padding: '10px 14px',
                        borderRadius: '8px',
                        backgroundColor: '#0F172A',
                        border: '1.5px solid #000000',
                        boxShadow: '2px 2px 0px #000000',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div
                          style={{
                            width: '10px',
                            height: '10px',
                            borderRadius: '50%',
                            backgroundColor: '#10b981',
                            border: '1px solid #000000',
                          }}
                        />
                        <span style={{ fontSize: '13px', color: '#f8fafc', fontWeight: 700 }}>
                          <strong>{act.memberName}</strong>: {isTamil ? act.titleTa : act.titleEn}
                        </span>
                        {act.badge && (
                          <span
                            style={{
                              fontSize: '10px',
                              backgroundColor: '#78350F',
                              color: '#fbbf24',
                              padding: '2px 6px',
                              borderRadius: '4px',
                              fontWeight: 900,
                              border: '1px solid #000000',
                            }}
                          >
                            {act.badge}
                          </span>
                        )}
                      </div>
                      <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600 }}>{act.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2: MAINS ANSWER PEER REVIEW EXCHANGE                       */}
          {/* ============================================================== */}
          {activeTab === 'reviews' && (
            <div style={{ padding: '24px 32px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
              {/* Question Picker */}
              <div style={{ marginBottom: '20px' }}>
                <span style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  SELECT MAINS QUESTION PROMPT
                </span>
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px', overflowX: 'auto', paddingBottom: '6px' }}>
                  {questions.map((q) => (
                    <button
                      key={q.id}
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setSelectedQuestionId(q.id);
                        setReviewingSubmissionId(null);
                      }}
                      className="codedex-btn font-headline"
                      style={{
                        padding: '8px 16px',
                        borderRadius: '10px',
                        border: '2px solid #000000',
                        boxShadow: selectedQuestionId === q.id ? '3px 3px 0px #000000' : '2px 2px 0px #000000',
                        backgroundColor: selectedQuestionId === q.id ? '#F59E0B' : '#1E293B',
                        color: selectedQuestionId === q.id ? '#000000' : '#94A3B8',
                        fontSize: '13px',
                        fontWeight: 900,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {q.unit} • {q.marks} Marks
                    </button>
                  ))}
                </div>
              </div>

              {/* Question Overview Card */}
              <div
                className="codedex-card-raised"
                style={{
                  padding: '20px',
                  borderRadius: '14px',
                  backgroundColor: '#1E293B',
                  border: '3px solid #000000',
                  boxShadow: '5px 5px 0px #000000',
                  marginBottom: '24px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{ fontSize: '11px', backgroundColor: '#2563EB', color: '#fff', padding: '3px 8px', borderRadius: '6px', fontWeight: 900, border: '1.5px solid #000000' }}>
                      {selectedQuestion.paper}
                    </span>
                    <span style={{ fontSize: '11px', backgroundColor: '#0F172A', color: '#FEF08A', padding: '3px 8px', borderRadius: '6px', fontWeight: 800, border: '1.5px solid #000000' }}>
                      {selectedQuestion.wordLimit} Words Limit
                    </span>
                  </div>
                  <span style={{ fontSize: '12px', color: '#94A3B8', fontWeight: 700 }}>
                    {questionSubmissions.length} Peer Submissions Available
                  </span>
                </div>

                <h3 className="font-headline" style={{ fontSize: '16px', fontWeight: 900, color: '#f8fafc', lineHeight: '1.5', margin: '0 0 8px 0' }}>
                  {selectedQuestion.questionEn}
                </h3>
                <h4 style={{ fontSize: '15px', fontWeight: 700, color: '#FEF08A', lineHeight: '1.5', margin: '0 0 14px 0', fontFamily: 'Noto Sans Tamil, sans-serif' }}>
                  {selectedQuestion.questionTa}
                </h4>

                {/* Mandatory Citations Pill List */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', color: '#f59e0b', fontWeight: 900 }}>Mandatory Citations:</span>
                  {selectedQuestion.mandatoryCitations.map((cite, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '11px',
                        backgroundColor: '#78350F',
                        border: '1.5px solid #000000',
                        color: '#FEF08A',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        fontWeight: 700,
                      }}
                    >
                      {cite}
                    </span>
                  ))}
                </div>
              </div>

              {/* Submissions List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {questionSubmissions.map((sub) => {
                  const isReviewingThis = reviewingSubmissionId === sub.id;

                  return (
                    <div
                      key={sub.id}
                      className="codedex-card"
                      style={{
                        padding: '22px',
                        borderRadius: '14px',
                        backgroundColor: '#1E293B',
                        border: '2px solid #000000',
                        boxShadow: '4px 4px 0px #000000',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ fontSize: '14px', fontWeight: 900, color: '#f8fafc' }}>
                            {sub.authorAlias}
                          </span>
                          <span style={{ fontSize: '12px', color: '#94a3b8' }}>• {sub.wordCount} words</span>
                          <span style={{ fontSize: '12px', color: '#94a3b8' }}>• {sub.submittedAt}</span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          {sub.status === 'MODEL_ANSWER' && (
                            <span
                              style={{
                                fontSize: '11px',
                                fontWeight: 900,
                                backgroundColor: '#064E3B',
                                border: '1.5px solid #000000',
                                color: '#6EE7B7',
                                padding: '3px 8px',
                                borderRadius: '6px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                              }}
                            >
                              <Star size={12} fill="#34d399" /> Model Answer
                            </span>
                          )}

                          {sub.averageScore && (
                            <span
                              style={{
                                fontSize: '13px',
                                fontWeight: 900,
                                backgroundColor: '#78350F',
                                border: '1.5px solid #000000',
                                color: '#FEF08A',
                                padding: '3px 10px',
                                borderRadius: '6px',
                              }}
                            >
                              {sub.averageScore} / {selectedQuestion.marks} Marks
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Answer Content */}
                      <div
                        className="codedex-card"
                        style={{
                          padding: '16px',
                          borderRadius: '10px',
                          backgroundColor: '#0F172A',
                          border: '1.5px solid #000000',
                          fontSize: '13px',
                          lineHeight: '1.7',
                          color: '#e2e8f0',
                          whiteSpace: 'pre-line',
                          marginBottom: '16px',
                          fontFamily: 'system-ui, -apple-system, sans-serif',
                        }}
                      >
                        {sub.submissionText}
                      </div>

                      {/* AI Diagnostic Summary */}
                      {sub.aiDiagnosticFeedback && (
                        <div
                          className="codedex-card"
                          style={{
                            padding: '12px 16px',
                            borderRadius: '10px',
                            backgroundColor: '#0F172A',
                            border: '1.5px solid #000000',
                            boxShadow: '2px 2px 0px #000000',
                            marginBottom: '16px',
                          }}
                        >
                          <div style={{ fontSize: '11px', fontWeight: 900, color: '#60a5fa', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Sparkles size={13} /> AI CITATION & QUALITY DIAGNOSTIC
                          </div>
                          <div style={{ fontSize: '12px', color: '#cbd5e1' }}>
                            {sub.aiDiagnosticFeedback.strengths.map((s, i) => (
                              <div key={i} style={{ color: '#34d399', marginBottom: '2px', fontWeight: 600 }}>
                                ✓ {s}
                              </div>
                            ))}
                            {sub.aiDiagnosticFeedback.missingKeywords.map((m, i) => (
                              <div key={i} style={{ color: '#fbbf24', marginTop: '2px', fontWeight: 600 }}>
                                ⚠ {m}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Existing Reviews */}
                      {sub.reviews.length > 0 && (
                        <div style={{ marginBottom: '16px' }}>
                          <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 900, textTransform: 'uppercase' }}>
                            PEER REVIEWS ({sub.reviews.length})
                          </span>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                            {sub.reviews.map((rev) => (
                              <div
                                key={rev.id}
                                className="codedex-card"
                                style={{
                                  padding: '10px 14px',
                                  borderRadius: '8px',
                                  backgroundColor: '#0F172A',
                                  border: '1.5px solid #000000',
                                  boxShadow: '2px 2px 0px #000000',
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                }}
                              >
                                <div>
                                  <div style={{ fontSize: '12px', color: '#f8fafc', fontWeight: 800 }}>
                                    {rev.reviewerName} ({rev.reviewerDistrict}) •{' '}
                                    <strong style={{ color: '#fbbf24' }}>{rev.totalScore} Marks</strong>
                                  </div>
                                  <div style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '2px' }}>
                                    {isTamil ? rev.strengthsTa : rev.strengthsEn}
                                  </div>
                                </div>
                                <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600 }}>{rev.timestamp}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Review Action CTA / Toggle Form */}
                      {!isReviewingThis ? (
                        <button
                          onClick={() => {
                            arcadeAudio.play('buttonPress');
                            setReviewingSubmissionId(sub.id);
                          }}
                          className="codedex-btn"
                          style={{
                            padding: '8px 16px',
                            borderRadius: '8px',
                            backgroundColor: '#F59E0B',
                            border: '2px solid #000000',
                            boxShadow: '3px 3px 0px #000000',
                            color: '#000000',
                            fontSize: '12px',
                            fontWeight: 900,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          <Star size={14} /> Review & Grade this Answer (TNPSC Rubric)
                        </button>
                      ) : (
                        /* Interactive 6-Point Rubric Reviewer Form */
                        <div
                          className="codedex-card-raised"
                          style={{
                            padding: '18px',
                            borderRadius: '12px',
                            backgroundColor: '#0F172A',
                            border: '3px solid #000000',
                            boxShadow: '5px 5px 0px #000000',
                            marginTop: '12px',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                            <h4 className="font-headline" style={{ margin: 0, fontSize: '14px', fontWeight: 900, color: '#fbbf24' }}>
                              EVALUATION USING OFFICIAL TNPSC 6-POINT RUBRIC
                            </h4>
                            <span style={{ fontSize: '14px', fontWeight: 900, color: '#34d399' }}>
                              Total: {totalEvaluatedScore.toFixed(1)} / {selectedQuestion.marks} Marks
                            </span>
                          </div>

                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px', marginBottom: '16px' }}>
                            {rubricCriteria.map((c) => (
                              <div
                                key={c.id}
                                className="codedex-card"
                                style={{
                                  padding: '10px 12px',
                                  borderRadius: '8px',
                                  backgroundColor: '#1E293B',
                                  border: '1.5px solid #000000',
                                  boxShadow: '2px 2px 0px #000000',
                                }}
                              >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                  <span style={{ fontSize: '12px', fontWeight: 800, color: '#f8fafc' }}>
                                    {isTamil ? c.labelTa : c.labelEn}
                                  </span>
                                  <span style={{ fontSize: '12px', fontWeight: 900, color: '#fbbf24' }}>
                                    {(rubricScores[c.id] || 0).toFixed(1)} / {c.maxMarks} M
                                  </span>
                                </div>
                                <p style={{ fontSize: '11px', color: '#94a3b8', margin: '0 0 8px 0', lineHeight: 1.4 }}>
                                  {isTamil ? c.descriptionTa : c.descriptionEn}
                                </p>
                                <input
                                  type="range"
                                  min={0}
                                  max={c.maxMarks}
                                  step={0.5}
                                  value={rubricScores[c.id] || 0}
                                  onChange={(e) => handleScoreChange(c.id, parseFloat(e.target.value))}
                                  style={{ width: '100%', accentColor: '#f59e0b' }}
                                />
                              </div>
                            ))}
                          </div>

                          {/* Strengths & Improvement Input */}
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                            <div>
                              <label style={{ fontSize: '11px', fontWeight: 800, color: '#34d399', display: 'block', marginBottom: '4px' }}>
                                Key Strengths / Well-Argued Points:
                              </label>
                              <input
                                type="text"
                                value={reviewStrengthEn}
                                onChange={(e) => setReviewStrengthEn(e.target.value)}
                                placeholder="e.g. Excellent case citations and structured sub-headings..."
                                className="codedex-card"
                                style={{
                                  width: '100%',
                                  padding: '8px 12px',
                                  borderRadius: '6px',
                                  backgroundColor: '#1E293B',
                                  border: '2px solid #000000',
                                  color: '#f8fafc',
                                  fontSize: '12px',
                                  fontWeight: 600,
                                }}
                              />
                            </div>
                            <div>
                              <label style={{ fontSize: '11px', fontWeight: 800, color: '#f87171', display: 'block', marginBottom: '4px' }}>
                                Critical Improvements / Missing Facts:
                              </label>
                              <input
                                type="text"
                                value={reviewImprovementEn}
                                onChange={(e) => setReviewImprovementEn(e.target.value)}
                                placeholder="e.g. Needs forward-looking administrative solution in conclusion..."
                                className="codedex-card"
                                style={{
                                  width: '100%',
                                  padding: '8px 12px',
                                  borderRadius: '6px',
                                  backgroundColor: '#1E293B',
                                  border: '2px solid #000000',
                                  color: '#f8fafc',
                                  fontSize: '12px',
                                  fontWeight: 600,
                                }}
                              />
                            </div>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                            <button
                              onClick={() => setReviewingSubmissionId(null)}
                              className="codedex-btn"
                              style={{
                                padding: '8px 14px',
                                borderRadius: '8px',
                                backgroundColor: '#1E293B',
                                border: '2px solid #000000',
                                boxShadow: '2px 2px 0px #000000',
                                color: '#94a3b8',
                                fontSize: '12px',
                                fontWeight: 800,
                                cursor: 'pointer',
                              }}
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleSubmitPeerReview(sub.id)}
                              className="codedex-btn"
                              style={{
                                padding: '8px 20px',
                                borderRadius: '8px',
                                backgroundColor: '#10b981',
                                border: '2px solid #000000',
                                boxShadow: '3px 3px 0px #000000',
                                color: '#000000',
                                fontSize: '12px',
                                fontWeight: 900,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                              }}
                            >
                              {reviewSubmittedSuccess ? (
                                <>
                                  <CheckCircle2 size={14} /> Review Recorded!
                                </>
                              ) : (
                                <>
                                  <Send size={14} /> Submit Peer Review
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 3: SUBMIT YOUR ANSWER FOR PEER REVIEW                     */}
          {/* ============================================================== */}
          {activeTab === 'submit' && (
            <div style={{ padding: '24px 32px', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
              {/* Question Selection Card */}
              <div
                className="codedex-card-raised"
                style={{
                  padding: '20px',
                  borderRadius: '14px',
                  backgroundColor: '#1E293B',
                  border: '3px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                  marginBottom: '20px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    CURRENT ANSWER PROMPT • {selectedQuestion.paper} ({selectedQuestion.marks} Marks)
                  </span>
                  <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                    Target Word Limit: <strong style={{ color: '#FEF08A' }}>{selectedQuestion.wordLimit} Words</strong>
                  </span>
                </div>
                <h3 className="font-headline" style={{ fontSize: '16px', fontWeight: 900, color: '#f8fafc', margin: '0 0 6px 0', lineHeight: '1.5' }}>
                  {selectedQuestion.questionEn}
                </h3>
                <h4 style={{ fontSize: '15px', fontWeight: 700, color: '#FEF08A', margin: 0, fontFamily: 'Noto Sans Tamil, sans-serif' }}>
                  {selectedQuestion.questionTa}
                </h4>
              </div>

              {/* Text Writing Area */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 800, color: '#cbd5e1' }}>
                    Type or Paste Your Mains Answer:
                  </label>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 900,
                      color: wordCount > selectedQuestion.wordLimit ? '#f87171' : '#34d399',
                    }}
                  >
                    {wordCount} / {selectedQuestion.wordLimit} Words
                  </span>
                </div>

                <textarea
                  value={newAnswerText}
                  onChange={(e) => setNewAnswerText(e.target.value)}
                  placeholder="Structure your answer with:
1. Introduction & Contextual Grounding
2. Statutory Provisions / Empirical Facts
3. Landmark Case Law / Tamil Nadu Schemes
4. Critical Appraisal
5. Conclusion with Forward-Looking Administrative Solution..."
                  rows={14}
                  className="codedex-card"
                  style={{
                    width: '100%',
                    padding: '16px',
                    borderRadius: '12px',
                    backgroundColor: '#0F172A',
                    border: '2px solid #000000',
                    boxShadow: '4px 4px 0px #000000',
                    color: '#f8fafc',
                    fontSize: '14px',
                    lineHeight: '1.7',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              {/* Submission Notice & Submit Button */}
              <div
                className="codedex-card"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  backgroundColor: '#1E293B',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={18} color="#60a5fa" />
                  <span style={{ fontSize: '12px', color: '#cbd5e1', fontWeight: 600 }}>
                    Submitted anonymously as <strong>Aspirant #{Math.floor(1000 + Math.random() * 9000)}</strong> to prevent evaluation bias.
                  </span>
                </div>

                <button
                  disabled={!newAnswerText.trim() || submittedSuccess}
                  onClick={handleSubmitNewAnswer}
                  className="codedex-btn"
                  style={{
                    padding: '12px 24px',
                    borderRadius: '10px',
                    backgroundColor: submittedSuccess ? '#10b981' : '#2563EB',
                    border: '2px solid #000000',
                    boxShadow: '4px 4px 0px #000000',
                    color: '#ffffff',
                    fontSize: '13px',
                    fontWeight: 900,
                    cursor: !newAnswerText.trim() ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    opacity: !newAnswerText.trim() ? 0.5 : 1,
                  }}
                >
                  {submittedSuccess ? (
                    <>
                      <CheckCircle2 size={16} /> Submitted for Peer Review!
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Submit Answer for Review
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
