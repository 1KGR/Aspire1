/**
 * Stage 7C: Aspire1 Beta Academic Council & Moderator Review Surface
 * 
 * Minimal internal moderation dashboard for:
 * - Pending reports (WRONG_ACADEMIC_INFO, SPAM, HARASSMENT, OFF_TOPIC)
 * - Academic verification review queue (COMMUNITY -> VERIFIED or REJECT)
 * - Active room presence audit (Zero fake counts)
 * - Moderation decisions audit trail
 * 
 * PRIVACY RULES:
 * - Strictly NO exposure of private AI chats
 * - Strictly NO exposure of private user mistake notebooks
 * - Strictly NO exposure of private academy documents
 * - Strictly NO exposure of private readiness states
 */

import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Users,
  RefreshCw,
  X,
  FileCheck,
} from 'lucide-react';
import { StudyCircleService } from '../../services/studyCircleService';
import { ModerationQueueItem, ModerationDecisionRecord } from '../../types/studyCircle';

interface ModeratorDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  isTamil?: boolean;
}

export const ModeratorDashboardModal: React.FC<ModeratorDashboardModalProps> = ({
  isOpen,
  onClose,
  isTamil = false,
}) => {
  const [activeTab, setActiveTab] = useState<'queue' | 'stats' | 'decisions'>('queue');
  const [queueFilter, setQueueFilter] = useState<string>('ALL');
  const [queueItems, setQueueItems] = useState<ModerationQueueItem[]>([]);
  const [decisions, setDecisions] = useState<ModerationDecisionRecord[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [actionReason, setActionReason] = useState<Record<string, string>>({});
  const [processingId, setProcessingId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen, queueFilter]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const filter = queueFilter !== 'ALL' ? { reason: queueFilter } : undefined;
      const [queueData, statsData] = await Promise.all([
        StudyCircleService.getModerationQueue(filter),
        StudyCircleService.getModerationStats(),
      ]);
      setQueueItems(queueData);
      if (statsData) {
        setStats(statsData.stats);
        setDecisions(statsData.recentDecisions || []);
      }
    } catch {
      // offline or unauthenticated
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = async (
    targetType: 'POST' | 'REPLY' | 'REPORT',
    targetId: string,
    action: 'VERIFY' | 'REJECT' | 'REMOVE'
  ) => {
    const reason = actionReason[targetId]?.trim() || (
      action === 'VERIFY'
        ? 'Verified against official TNPSC syllabus standards'
        : action === 'REJECT'
        ? 'Verification declined: insufficient syllabus evidence'
        : 'Removed for academic inaccuracy or spam'
    );

    setProcessingId(targetId);
    try {
      const res = await StudyCircleService.moderateContent({
        targetType,
        targetId,
        action,
        reason,
      });

      if (res.success) {
        // Remove item from queue immediately
        setQueueItems(prev => prev.filter(i => i.targetId !== targetId && i.id !== targetId));
        // Refresh stats
        const updatedStats = await StudyCircleService.getModerationStats();
        if (updatedStats) {
          setStats(updatedStats.stats);
          setDecisions(updatedStats.recentDecisions || []);
        }
      }
    } finally {
      setProcessingId(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Academic Council Moderation Dashboard"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1000,
        backgroundColor: 'rgba(5, 5, 8, 0.88)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-[20px] bg-[#0E1424] border-[3px] border-black shadow-[8px_8px_0px_#000] overflow-hidden text-[#F8FAFC]"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '920px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '20px',
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          color: '#F8FAFC',
          boxShadow: '8px 8px 0px #000000, 0 24px 60px rgba(0, 0, 0, 0.85)',
          overflow: 'hidden',
        }}
      >
        
        {/* HEADER */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b-[2.5px] border-black bg-[#151C33]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFC759] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center text-black">
              <ShieldCheck size={20} strokeWidth={2.5} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-lg font-extrabold text-white">
                  {isTamil ? 'கல்வி ஆலோசனைக் குழு மதிப்பாய்வு' : 'Academic Council Review & Moderation'}
                </h2>
                <span className="codedex-pill text-[10px] font-black px-2 py-0.5 bg-[#FFC759] text-black uppercase tracking-wider">
                  Internal Beta
                </span>
              </div>
              <p className="text-xs text-slate-400 font-semibold">
                {isTamil
                  ? 'பாடத்திட்ட உண்மைத்தன்மை சரிபார்ப்பு • சுழற்சி அல்லாத கல்வி முறை'
                  : 'Syllabus truth verification & academic trust queue • Zero popularity ranking'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadData}
              disabled={isLoading}
              className="codedex-btn codedex-btn-dark w-9 h-9 p-0 rounded-xl"
              title="Refresh Queue"
            >
              <RefreshCw size={15} className={isLoading ? 'animate-spin' : ''} />
            </button>
            <button
              onClick={onClose}
              className="codedex-btn codedex-btn-dark w-9 h-9 p-0 rounded-xl"
              title="Close"
              aria-label="Close moderation modal"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* METRICS STRIP */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#0B101E] border-b-[2.5px] border-black">
          <div className="p-3 rounded-xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000]">
            <div className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Pending Review</div>
            <div className="text-xl font-black text-[#FFC759] mt-0.5">{stats?.pendingReviewsCount ?? 0}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000]">
            <div className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Flagged Reports</div>
            <div className="text-xl font-black text-[#F87171] mt-0.5">{stats?.flaggedReportsCount ?? 0}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000]">
            <div className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Verified Syllabus Posts</div>
            <div className="text-xl font-black text-[#3BCA6D] mt-0.5">{stats?.verifiedPostsCount ?? 0}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000]">
            <div className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Active Study Rooms</div>
            <div className="text-xl font-black text-[#8FDCE7] mt-0.5">{stats?.activeRoomsCount ?? 0}</div>
          </div>
        </div>

        {/* TAB CONTROLS */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b-[2.5px] border-black bg-[#151C33]">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('queue')}
              className={`codedex-btn px-3 py-1.5 text-xs ${
                activeTab === 'queue' ? 'codedex-btn-gold' : 'codedex-btn-dark'
              }`}
            >
              <FileCheck size={14} />
              <span>Review Queue ({queueItems.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('decisions')}
              className={`codedex-btn px-3 py-1.5 text-xs ${
                activeTab === 'decisions' ? 'codedex-btn-gold' : 'codedex-btn-dark'
              }`}
            >
              <Clock size={14} />
              <span>Audit Log ({decisions.length})</span>
            </button>
          </div>

          {activeTab === 'queue' && (
            <div className="flex items-center gap-1.5 overflow-x-auto text-[11px] pb-0.5">
              {['ALL', 'PENDING_REVIEW', 'WRONG_ACADEMIC_INFO', 'SPAM'].map(f => (
                <button
                  key={f}
                  onClick={() => setQueueFilter(f)}
                  className={`codedex-btn px-2.5 py-1 text-[11px] whitespace-nowrap ${
                    queueFilter === f ? 'codedex-btn-cyan' : 'codedex-btn-dark'
                  }`}
                >
                  {f.replace('_', ' ')}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* MAIN BODY */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          
          {/* TAB 1: QUEUE */}
          {activeTab === 'queue' && (
            <div className="space-y-4">
              {queueItems.length === 0 ? (
                <div className="py-16 text-center bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] rounded-2xl space-y-2">
                  <CheckCircle2 size={32} className="mx-auto text-[#3BCA6D]" />
                  <h4 className="text-sm font-extrabold text-white">Queue is clear</h4>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    All student contributions have verified syllabus provenance or no pending flags exist.
                  </p>
                </div>
              ) : (
                queueItems.map(item => {
                  const isProcessing = processingId === item.targetId;
                  const post = item.post;

                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] space-y-3"
                    >
                      {/* ITEM HEADER */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className={`codedex-pill text-[10px] font-black px-2 py-0.5 uppercase tracking-wider ${
                            item.reason === 'WRONG_ACADEMIC_INFO'
                              ? 'bg-[#EF4444] text-white'
                              : item.reason === 'PENDING_REVIEW'
                              ? 'bg-[#FFC759] text-black'
                              : 'bg-[#8FDCE7] text-black'
                          }`}>
                            {item.reason.replace('_', ' ')}
                          </span>
                          <span className="text-xs text-slate-400">
                            Target: <span className="font-bold text-slate-200">{item.targetType}</span> ({item.targetId})
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400 font-semibold">
                          {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      {/* TARGET CONTENT PREVIEW */}
                      {post ? (
                        <div className="p-3 rounded-xl bg-[#0B101E] border-2 border-black space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-extrabold text-white">{post.title}</span>
                            <span className="text-[11px] text-slate-400">
                              by {post.authorName} ({post.authorExam})
                            </span>
                          </div>
                          <p className="text-xs text-slate-300 whitespace-pre-line leading-relaxed">
                            {post.content}
                          </p>
                          {post.whyItHelps && (
                            <div className="text-[11px] text-[#FFC759] font-semibold">
                              Why it helps: {post.whyItHelps}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="p-3 rounded-xl bg-[#0B101E] border-2 border-black text-xs text-slate-400">
                          Details: {item.details || 'Awaiting syllabus review'}
                        </div>
                      )}

                      {/* REASON / NOTES INPUT */}
                      <div>
                        <input
                          type="text"
                          value={actionReason[item.targetId] || ''}
                          onChange={e => setActionReason(prev => ({ ...prev, [item.targetId]: e.target.value }))}
                          placeholder="Optional audit reason or syllabus verification note..."
                          className="w-full px-3 py-2 rounded-xl bg-[#0B101E] border-2 border-black text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#FFC759]"
                        />
                      </div>

                      {/* ACTION BUTTONS */}
                      <div className="pt-2 border-t-2 border-black flex flex-wrap items-center justify-end gap-2">
                        <button
                          onClick={() => handleAction(item.targetType, item.targetId, 'VERIFY')}
                          disabled={isProcessing}
                          className="codedex-btn codedex-btn-green px-3 py-1.5 text-xs"
                        >
                          <CheckCircle2 size={13} />
                          <span>Verify for Syllabus</span>
                        </button>
                        <button
                          onClick={() => handleAction(item.targetType, item.targetId, 'REJECT')}
                          disabled={isProcessing}
                          className="codedex-btn codedex-btn-dark px-3 py-1.5 text-xs"
                        >
                          <XCircle size={13} />
                          <span>Decline Verification</span>
                        </button>
                        <button
                          onClick={() => handleAction(item.targetType, item.targetId, 'REMOVE')}
                          disabled={isProcessing}
                          className="codedex-btn px-3 py-1.5 text-xs bg-[#EF4444] text-white"
                        >
                          <AlertTriangle size={13} />
                          <span>Remove Content</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 2: AUDIT LOG */}
          {activeTab === 'decisions' && (
            <div className="space-y-3">
              {decisions.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-400 font-semibold">
                  No moderation actions recorded yet.
                </div>
              ) : (
                decisions.map(d => (
                  <div
                    key={d.id}
                    className="p-3.5 rounded-xl bg-[#151C33] border-2 border-black shadow-[4px_4px_0px_#000] flex items-start justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`codedex-pill font-black px-2 py-0.5 text-[10px] ${
                          d.action === 'VERIFY'
                            ? 'bg-[#3BCA6D] text-black'
                            : d.action === 'REJECT'
                            ? 'bg-[#1E293B] text-slate-200'
                            : 'bg-[#EF4444] text-white'
                        }`}>
                          {d.action}
                        </span>
                        <span className="font-bold text-white">
                          Target {d.targetType}: {d.targetId}
                        </span>
                      </div>
                      <p className="text-slate-300">Reason: {d.reason}</p>
                      <p className="text-[11px] text-slate-400">
                        Moderator: <span className="text-slate-200 font-bold">{d.moderatorName}</span> ({d.moderatorId})
                      </p>
                    </div>
                    <span className="text-[11px] text-slate-400 whitespace-nowrap font-semibold">
                      {new Date(d.timestamp).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="p-3.5 border-t-[2.5px] border-black bg-[#0B101E] flex items-center justify-between text-xs text-slate-400 font-semibold">
          <span className="flex items-center gap-1.5">
            <Users size={13} className="text-[#FFC759]" />
            <span>Pure Academic Verification • Real Aspirant Data Only</span>
          </span>
          <button
            onClick={onClose}
            className="codedex-btn codedex-btn-dark px-4 py-1.5 text-xs"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
