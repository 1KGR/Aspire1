import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EXAMS_DATABASE } from '../../data/examData';
import { ExamProcessGuideModal } from './ExamProcessGuideModal';
import { BeginnerExplanationSheet } from './BeginnerExplanationSheet';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Compass,
  CheckCircle2,
  ExternalLink,
  FileText,
  HelpCircle,
  ShieldCheck,
  Scale,
  FileCheck2,
  Sparkles,
  AlertCircle,
  Check,
  ChevronRight,
  Info
} from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';

export const ExamDetailsPage: React.FC = () => {
  const { selectedExamDetailId, setScreen, goBack, learningLanguage, openMockHallTicket, openPrintableOmr, openOtrEligibility, openKeyChallenge, openCounselingAdvisor, openCvChecklist, openOmrSimulator, openAdminMachinery } = useApp();

  const [showProcessGuide, setShowProcessGuide] = useState<boolean>(false);
  const [showBeginnerSheet, setShowBeginnerSheet] = useState<boolean>(false);

  const exam = EXAMS_DATABASE[selectedExamDetailId] || EXAMS_DATABASE['tnpsc_g2'];

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] pb-28 pt-6 px-4 max-w-3xl mx-auto page-enter-motion relative">
      {/* 1. Top Header Navigation */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={() => {
            arcadeAudio.play('click');
            goBack ? goBack() : setScreen('exam-calendar');
          }}
          className="codedex-btn codedex-btn-dark px-3.5 py-2 text-xs font-bold text-slate-200 hover:text-white flex items-center gap-1.5"
          aria-label="Go back"
        >
          <ArrowLeft size={15} />
          <span>Back</span>
        </button>

        <button
          onClick={() => {
            arcadeAudio.play('click');
            setShowBeginnerSheet(true);
          }}
          className="codedex-btn codedex-btn-dark px-3.5 py-2 text-xs text-[#FFC759] font-bold flex items-center gap-1.5"
        >
          <HelpCircle size={15} className="text-[#FFC759]" />
          <span>Beginner FAQ</span>
        </button>
      </div>

      {/* 2. Hero Section: Codédex Raised Card */}
      <div className="codedex-card-raised p-5 sm:p-7 rounded-2xl mb-5 space-y-3">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className="codedex-pill bg-[#FFC759] text-black text-[11px] font-mono font-black">
            {exam.category} • {exam.code}
          </span>
          <span className={`codedex-pill text-[10px] font-mono font-black ${
            exam.relationship === 'TARGET_ATTEMPT'
              ? 'bg-[#8FDCE7] text-black'
              : exam.relationship === 'EXPERIENCE_ATTEMPT'
              ? 'bg-[#3BCA6D] text-black'
              : 'bg-[#A78BFA] text-white'
          }`}>
            {exam.relationship === 'TARGET_ATTEMPT'
              ? 'Target Attempt'
              : exam.relationship === 'EXPERIENCE_ATTEMPT'
              ? 'Experience Attempt'
              : 'Watchlist'}
          </span>
        </div>

        <h1 className="font-headline text-2xl sm:text-3xl font-black text-white tracking-tight">
          {exam.name}
        </h1>

        <div className="text-xs text-slate-400 font-medium font-tamil">
          {exam.nameTa}
        </div>

        {/* Next Milestone Countdown Chip */}
        {exam.nextMilestone.daysRemaining !== undefined && (
          <div className="codedex-card p-3 rounded-xl border-2 border-black inline-flex items-center gap-2.5 bg-[#0E1424] shadow-[3px_3px_0px_#000] mt-2">
            <Clock size={16} className="text-[#FFC759]" />
            <span className="text-xs text-slate-300 font-medium">
              {exam.nextMilestone.title}:{' '}
              <strong className="font-mono text-white text-sm font-black">
                {exam.nextMilestone.daysRemaining} Days
              </strong>
            </span>
            <span className="codedex-pill bg-[#3BCA6D] text-black text-[10px] font-mono font-black">
              {exam.nextMilestone.status}
            </span>
          </div>
        )}
      </div>

      {/* 3. Current Status (Only ONE Stage Visually Dominant) */}
      <div className={`codedex-card p-5 sm:p-6 rounded-2xl mb-5 shadow-[5px_5px_0px_#000] ${
        exam.nextAction.isUrgent
          ? 'bg-[#1F1420] border-2 border-[#FF5757] ring-1 ring-[#FF5757]'
          : 'bg-[#141B2D] border-2 border-[#FFC759] ring-1 ring-[#FFC759]'
      }`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`font-headline text-xs uppercase font-black tracking-wider ${
            exam.nextAction.isUrgent ? 'text-[#FF5757]' : 'text-[#FFC759]'
          }`}>
            Current Active Stage
          </span>
          <span className={`codedex-pill text-[10px] font-mono font-black ${
            exam.nextAction.isUrgent
              ? 'bg-[#FF5757] text-white'
              : 'bg-[#FFC759] text-black'
          }`}>
            {exam.currentStage.replace(/_/g, ' ')}
          </span>
        </div>

        <h2 className="font-headline text-lg sm:text-xl font-black text-white mb-1.5">
          {exam.currentStageLabel}
        </h2>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
          {exam.currentStageDescription}
        </p>
      </div>

      {/* 4. Next Recommended Action */}
      <div className="codedex-card-raised p-5 sm:p-6 rounded-2xl mb-5 space-y-3">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-headline text-sm font-black text-white uppercase tracking-wider">
            Next Recommended Action
          </h3>
          <span className="codedex-pill bg-[#FFC759] text-black text-[10px] font-mono font-black">
            Action Priority
          </span>
        </div>

        <h4 className="font-headline text-base font-black text-white">
          {exam.nextAction.title}
        </h4>
        <p className="text-xs text-slate-300 leading-relaxed">
          {exam.nextAction.subtitle}
        </p>

        <button
          className={`codedex-btn w-full justify-center text-sm font-black h-12 shadow-[4px_4px_0px_#000] mt-2 ${
            exam.nextAction.isUrgent
              ? 'codedex-btn-dark text-[#FF5757] border-2 border-[#FF5757]'
              : 'codedex-btn-gold text-black'
          }`}
          onClick={() => {
            arcadeAudio.play('buttonPress');
            setScreen('home');
          }}
        >
          <span>{exam.nextAction.ctaText}</span>
        </button>
      </div>

      {/* 5. Official Gazette Verification */}
      <div className="codedex-card p-4 sm:p-5 rounded-2xl mb-5 bg-[#0E1424] border-2 border-black shadow-[4px_4px_0px_#000]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#3BCA6D]" />
            <span className="font-headline text-xs font-black text-white uppercase tracking-wider">
              Official Gazette Verification
            </span>
          </div>
          <span className="codedex-pill bg-[#3BCA6D] text-black text-[10px] font-mono font-black">
            VERIFIED
          </span>
        </div>

        <div className="text-xs text-slate-300 space-y-1.5 mb-3 leading-relaxed">
          <p><strong>Source Document:</strong> TNPSC Gazette Notification No. 08/2026</p>
          <p><strong>Organization:</strong> Tamil Nadu Public Service Commission (TNPSC)</p>
          <p><strong>Publication Date:</strong> 15 July 2026 • <strong>Last Verified:</strong> 18 Sep 2026</p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t-2 border-black/40 text-xs">
          <span className="text-slate-400">
            Application Window: <strong className="text-white">Closed on 16 Aug 2026</strong>
          </span>
          <a
            href="https://www.tnpsc.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="codedex-btn codedex-btn-dark px-3 py-1.5 text-xs text-[#8FDCE7] font-bold flex items-center gap-1.5"
          >
            <span>View Source</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* 6. Lifecycle Event Timeline */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-headline text-sm font-black text-white uppercase tracking-wider">
              Lifecycle Event Timeline
            </h3>
            <span className="text-[11px] text-slate-400 font-medium">
              Source-Verified Chronology
            </span>
          </div>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setShowProcessGuide(true);
            }}
            className="codedex-btn codedex-btn-dark px-2.5 py-1 text-xs text-[#FFC759] font-bold flex items-center gap-1"
          >
            <span>12-Stage Guide</span>
            <ChevronRight size={13} />
          </button>
        </div>

        <div className="space-y-3">
          {exam.events.map((ev, index) => {
            return (
              <div
                key={ev.id}
                className={`codedex-card p-3.5 rounded-xl border-2 transition-all ${
                  ev.isCurrentStage
                    ? 'bg-[#1C2640] border-[#FFC759] shadow-[4px_4px_0px_#000]'
                    : 'bg-[#0E1424] border-black shadow-[3px_3px_0px_#000]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-black border border-black ${
                        ev.isPassed
                          ? 'bg-[#3BCA6D] text-black'
                          : ev.isCurrentStage
                          ? 'bg-[#FFC759] text-black'
                          : 'bg-[#1E2742] text-slate-400'
                      }`}
                    >
                      {ev.isPassed ? '✓' : index + 1}
                    </span>
                    <span className="font-mono text-xs font-bold text-white">
                      {ev.date}
                    </span>
                  </div>

                  <span
                    className={`codedex-pill text-[10px] font-mono font-black ${
                      ev.status === 'OFFICIAL'
                        ? 'bg-[#FFC759] text-black'
                        : 'bg-[#1E2742] text-slate-300'
                    }`}
                  >
                    {ev.status}
                  </span>
                </div>

                <div className={`text-xs font-bold text-white mb-1 ${learningLanguage === 'ta' ? 'font-tamil' : ''}`}>
                  {learningLanguage === 'ta' ? ev.titleTa : ev.title}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1.5 border-t border-black/30">
                  <span>Source: {ev.source}</span>
                  <span>Verified: {ev.lastVerified}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 7. Application Document Checklist */}
      <div className="codedex-card rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-headline text-sm font-black text-white">
            Application Document Checklist
          </h3>
          <span className="codedex-pill bg-[#151C33] text-slate-300 font-label text-[10px] uppercase font-black">
            Get Ready
          </span>
        </div>

        <div className="space-y-2 mb-3">
          {exam.documentChecklist.map((doc, i) => (
            <div
              key={i}
              className="flex items-start gap-2.5 pb-2 border-b-2 border-black/40 last:border-0"
            >
              <CheckCircle2
                size={16}
                className={`mt-0.5 flex-shrink-0 ${doc.required ? 'text-[#3BCA6D]' : 'text-slate-500'}`}
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-white">
                  {doc.name}
                </div>
                <div className="text-[11px] text-slate-400">
                  {doc.note}
                </div>
              </div>
              <span className={`codedex-pill font-label text-[9px] font-black ${
                doc.required ? 'bg-[#3BCA6D] text-black' : 'bg-[#151C33] text-slate-300'
              }`}>
                {doc.required ? 'Required' : 'Optional'}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 pt-2 border-t-2 border-black/40">
          <Info size={13} className="text-[#FFC759] flex-shrink-0" />
          <span>Check the official gazette for final document specifications.</span>
        </div>
      </div>

      {/* 8. Exam Overview: Scheme & Eligibility */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        <div className="codedex-card rounded-xl p-4">
          <span className="font-label text-[10px] font-black uppercase text-[#FFC759] block mb-1">
            Preliminary Scheme
          </span>
          <p className="text-xs text-white leading-relaxed mb-2 font-medium">
            {exam.examPattern.prelimsPattern}
          </p>
          <div className="text-[11px] text-slate-400">
            Marking: <strong className="text-slate-200">{exam.examPattern.negativeMarking}</strong>
          </div>
        </div>

        <div className="codedex-card rounded-xl p-4">
          <span className="font-label text-[10px] font-black uppercase text-[#FFC759] block mb-1">
            Basic Eligibility
          </span>
          <p className="text-xs text-white leading-relaxed mb-1 font-medium">
            <strong>Education:</strong> {exam.eligibility.educationalQualification}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed font-medium">
            <strong>Age Range:</strong> {exam.eligibility.ageLimit}
          </p>
        </div>
      </div>

      {/* 9. Preparation Integration */}
      <div className="codedex-card-raised matiks-grid-bg rounded-2xl p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-headline text-sm font-black text-white">
            Your Preparation Readiness
          </h3>
          <span className="codedex-pill bg-[#FFC759] text-black font-mono text-xs font-black">
            {exam.preparationIntegration.syllabusCoverage}% Covered
          </span>
        </div>

        {/* Progress Track */}
        <div className="w-full bg-[#0B101E] rounded-full h-3 mb-4 overflow-hidden border-2 border-black">
          <div
            className="bg-[#FFC759] h-full transition-all duration-700"
            style={{ width: `${exam.preparationIntegration.syllabusCoverage}%` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t-2 border-black/40">
          <div className="bg-[#0B101E] p-3 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]">
            <span className="text-[11px] text-slate-400 block mb-0.5">PYQ Mastery</span>
            <span className="font-mono text-xs font-black text-white">
              {exam.preparationIntegration.pyqCoverage}% Solved
            </span>
          </div>
          <div className="bg-[#0B101E] p-3 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]">
            <span className="text-[11px] text-slate-400 block mb-0.5">Mock Accuracy</span>
            <span className="font-mono text-xs font-black text-[#3BCA6D]">
              {exam.preparationIntegration.accuracy}% Correct
            </span>
          </div>
        </div>
      </div>

      {/* 10. Official Portal Link & Actions */}
      <div className="space-y-3">
        {/* Government Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('buttonPress');
              openMockHallTicket();
            }}
            className="codedex-btn codedex-btn-crimson p-3 rounded-xl flex items-center gap-2.5 cursor-pointer text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-black/25 border-2 border-black flex items-center justify-center flex-shrink-0 text-white">
              <FileText size={16} />
            </div>
            <div>
              <div className="text-xs font-black text-white">Mock Hall Ticket</div>
              <div className="text-[10px] text-rose-100/80">Official Admit Card &amp; Venue</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('buttonPress');
              openPrintableOmr();
            }}
            className="codedex-btn codedex-btn-dark p-3 rounded-xl flex items-center gap-2.5 cursor-pointer text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-[#FFC759] border-2 border-black flex items-center justify-center flex-shrink-0 text-black">
              <ShieldCheck size={16} />
            </div>
            <div>
              <div className="text-xs font-black text-[#FFC759]">200-Q OMR Sheet</div>
              <div className="text-[10px] text-slate-300">Printable A4 Vector Bubbles</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('buttonPress');
              openOtrEligibility();
            }}
            className="codedex-btn p-3 rounded-xl flex items-center gap-2.5 cursor-pointer text-left bg-[#151C33] border-2 border-black shadow-[3px_3px_0px_#000]"
          >
            <div className="w-8 h-8 rounded-lg bg-[#8FDCE7] border-2 border-black flex items-center justify-center flex-shrink-0 text-black font-black">
              ✓
            </div>
            <div>
              <div className="text-xs font-black text-[#8FDCE7]">OTR &amp; PSTM Check</div>
              <div className="text-[10px] text-slate-300">Statutory Eligibility Engine</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('buttonPress');
              openKeyChallenge();
            }}
            className="codedex-btn p-3 rounded-xl flex items-center gap-2.5 cursor-pointer text-left bg-[#151C33] border-2 border-black shadow-[3px_3px_0px_#000]"
          >
            <div className="w-8 h-8 rounded-lg bg-[#F59E0B] border-2 border-black flex items-center justify-center flex-shrink-0 text-black font-black">
              <Scale size={16} />
            </div>
            <div>
              <div className="text-xs font-black text-[#F59E0B]">Answer Key Objection</div>
              <div className="text-[10px] text-slate-300">Official Representation Drafter</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('buttonPress');
              openCounselingAdvisor();
            }}
            className="codedex-btn p-3 rounded-xl flex items-center gap-2.5 cursor-pointer text-left bg-[#151C33] border-2 border-black shadow-[3px_3px_0px_#000]"
          >
            <div className="w-8 h-8 rounded-lg bg-cyan-400 border-2 border-black flex items-center justify-center flex-shrink-0 text-black font-black">
              <Compass size={16} />
            </div>
            <div>
              <div className="text-xs font-black text-cyan-300">Department Counseling</div>
              <div className="text-[10px] text-slate-300">Post Preference & Promotion Advisor</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('buttonPress');
              openCvChecklist();
            }}
            className="codedex-btn p-3 rounded-xl flex items-center gap-2.5 cursor-pointer text-left bg-[#151C33] border-2 border-black shadow-[3px_3px_0px_#000]"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-400 border-2 border-black flex items-center justify-center flex-shrink-0 text-black font-black">
              <FileCheck2 size={16} />
            </div>
            <div>
              <div className="text-xs font-black text-emerald-300">CV Dossier Checklist</div>
              <div className="text-[10px] text-slate-300">Statutory Document Validator</div>
            </div>
          </button>

          <button
            id="btn-exam-omr-simulator"
            type="button"
            onClick={() => {
              arcadeAudio.play('buttonPress');
              openOmrSimulator();
            }}
            className="codedex-btn p-3 rounded-xl flex items-center gap-2.5 cursor-pointer text-left bg-[#151C33] border-2 border-black shadow-[3px_3px_0px_#000]"
          >
            <div className="w-8 h-8 rounded-lg bg-rose-500 border-2 border-black flex items-center justify-center flex-shrink-0 text-white font-black">
              !
            </div>
            <div>
              <div className="text-xs font-black text-rose-300">OMR Penalty Simulator</div>
              <div className="text-[10px] text-slate-300">Clauses 15 &amp; 17 Deduction Prevention</div>
            </div>
          </button>

          <button
            id="btn-exam-admin-machinery"
            type="button"
            onClick={() => {
              arcadeAudio.play('buttonPress');
              openAdminMachinery();
            }}
            className="codedex-btn p-3 rounded-xl flex items-center gap-2.5 cursor-pointer text-left bg-[#151C33] border-2 border-black shadow-[3px_3px_0px_#000]"
          >
            <div className="w-8 h-8 rounded-lg bg-[#06B6D4] border-2 border-black flex items-center justify-center flex-shrink-0 text-black font-black">
              🏛️
            </div>
            <div>
              <div className="text-xs font-black text-cyan-300">TN Revenue &amp; VAO Manual</div>
              <div className="text-[10px] text-slate-300">Hierarchy &amp; Village Land Records</div>
            </div>
          </button>
        </div>

        <a
          href={exam.officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-3d-dark w-full justify-center text-xs font-bold h-12 shadow-md flex items-center gap-2"
        >
          <span>Visit Official Commission Portal</span>
          <ExternalLink size={15} />
        </a>

        <button
          className="btn-3d-gold w-full justify-center text-xs font-black h-12 shadow-lg"
          onClick={() => {
            arcadeAudio.play('buttonPress');
            setScreen('home');
          }}
        >
          Return to Today&apos;s Study Plan
        </button>
      </div>

      {/* Modals */}
      {showProcessGuide && (
        <ExamProcessGuideModal onClose={() => setShowProcessGuide(false)} />
      )}
      {showBeginnerSheet && (
        <BeginnerExplanationSheet
          onClose={() => setShowBeginnerSheet(false)}
          onOpenProcessGuide={() => setShowProcessGuide(true)}
        />
      )}
    </div>
  );
};

