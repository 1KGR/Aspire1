import React, { useEffect, useState } from 'react';
import { BetaAnalyticsService } from '../../services/betaAnalyticsService';
import { BetaAggregatedMetrics } from '../../types/beta';
import { Shield, RefreshCw, Download, RotateCcw, AlertTriangle, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface BetaModeratorDashboardProps {
  onBack: () => void;
}

export const BetaModeratorDashboard: React.FC<BetaModeratorDashboardProps> = ({ onBack }) => {
  const [metrics, setMetrics] = useState<BetaAggregatedMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [exportError, setExportError] = useState('');

  const loadData = async () => {
    setLoading(true);
    const data = await BetaAnalyticsService.fetchModeratorMetrics();
    setMetrics(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleExport = async () => {
    setExporting(true);
    setExportError('');
    try {
      const data = await BetaAnalyticsService.exportBetaData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `aspire1_beta_diagnostics_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setExportError('Failed to export beta diagnostics. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  const handleReset = async () => {
    setResetting(true);
    setExportError('');
    try {
      await BetaAnalyticsService.resetBetaData();
      setShowResetConfirm(false);
      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 3000);
      await loadData();
    } catch {
      setExportError('Failed to reset beta test diagnostics.');
    } finally {
      setResetting(false);
    }
  };

  const renderMetricValue = (val: number | null, suffix: string = '%') => {
    if (val === null || val === undefined) {
      return (
        <span className="text-slate-400 italic text-xs tracking-wider font-mono">
          INSUFFICIENT DATA
        </span>
      );
    }
    return <span className="text-[#FFC759] font-black text-lg font-mono">{val}{suffix}</span>;
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] pb-24 pt-6 px-4 max-w-5xl mx-auto page-enter-motion matiks-grid-bg relative">
      {/* Top Header */}
      <div className="codedex-card-raised bg-[#0E1424] border-[3px] border-black shadow-[6px_6px_0px_#000] rounded-2xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="codedex-btn codedex-btn-dark px-3 py-2 text-xs font-bold text-slate-200 hover:text-white flex items-center gap-1.5 border-2 border-black shadow-[2px_2px_0px_#000] shrink-0"
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Shield size={18} className="text-[#FFC759] shrink-0" />
              <h1 className="font-headline text-lg sm:text-xl font-black text-white m-0 tracking-tight truncate">
                Aspire1 Beta Moderator &amp; Diagnostic Console
              </h1>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              Restricted Developer / Moderator Inspection View
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={loadData}
            disabled={loading}
            className="codedex-btn codedex-btn-dark px-3 py-2 text-xs font-bold text-slate-200 hover:text-white flex items-center gap-1.5 border-2 border-black shadow-[2px_2px_0px_#000]"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleExport}
            disabled={exporting}
            className="codedex-btn codedex-btn-gold px-3.5 py-2 text-xs font-black text-black flex items-center gap-1.5 border-2 border-black shadow-[3px_3px_0px_#000]"
          >
            <Download size={14} />
            <span>{exporting ? 'Exporting...' : 'Export Diagnostics'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowResetConfirm((prev) => !prev)}
            disabled={resetting}
            className="codedex-btn px-3 py-2 text-xs font-black bg-[#3B0D12] text-rose-200 hover:bg-[#52141B] flex items-center gap-1.5 border-2 border-black shadow-[2px_2px_0px_#000]"
          >
            <RotateCcw size={14} />
            <span>Reset Test Data</span>
          </button>
        </div>
      </div>

      {exportError && (
        <div
          role="status"
          className="codedex-card bg-[#2A0B10] border-2 border-rose-500 shadow-[4px_4px_0px_#000] rounded-xl p-3 mb-4 flex items-center gap-2 text-xs font-bold text-rose-200"
        >
          <AlertTriangle size={15} className="text-rose-400 shrink-0" />
          <span>{exportError}</span>
        </div>
      )}

      {showResetConfirm && (
        <div
          role="alertdialog"
          aria-label="Confirm Beta Data Reset"
          className="codedex-card bg-[#2A0B10] border-[2.5px] border-rose-500 shadow-[5px_5px_0px_#000] rounded-2xl p-4 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="text-xs text-rose-100 leading-relaxed">
            <strong className="font-headline font-black text-rose-300 block mb-0.5">
              Reset test events and diagnostic feedback?
            </strong>
            Real user credentials will NOT be affected.
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowResetConfirm(false)}
              className="codedex-btn codedex-btn-dark px-3 py-1.5 text-xs font-bold text-slate-200 border-2 border-black shadow-[2px_2px_0px_#000]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={resetting}
              className="codedex-btn px-3.5 py-1.5 text-xs font-black bg-rose-500 text-white border-2 border-black shadow-[2px_2px_0px_#000]"
            >
              {resetting ? 'Resetting...' : 'Confirm Reset'}
            </button>
          </div>
        </div>
      )}

      {resetSuccess && (
        <div
          role="status"
          className="codedex-card bg-[#0D2E1C] border-2 border-[#3BCA6D] shadow-[4px_4px_0px_#000] rounded-xl p-3 mb-4 flex items-center gap-2 text-xs font-bold text-emerald-300"
        >
          <CheckCircle2 size={16} className="shrink-0" />
          <span>Beta test participant data cleared successfully.</span>
        </div>
      )}

      {/* Privacy Guarantee Box */}
      <div className="codedex-card bg-[#151C33] border-[2.5px] border-black shadow-[4px_4px_0px_#000] rounded-2xl px-4 py-3 mb-6 flex items-center gap-3 text-xs text-slate-200">
        <Shield size={16} className="text-[#FFC759] shrink-0" />
        <span>
          <strong className="text-white">Zero PII Policy:</strong> No passwords, OTPs, uploaded academy PDFs, microphone recordings, or private profile records are ever recorded in beta diagnostics.
        </span>
      </div>

      {/* High-level Counts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
        <div className="codedex-card bg-[#0E1424] border-[2.5px] border-black shadow-[4px_4px_0px_#000] rounded-2xl p-4">
          <div className="text-[11px] font-mono uppercase text-slate-400 font-bold mb-1">Active Beta Participants</div>
          <div className="text-2xl font-black text-[#FFC759] font-mono">{metrics ? metrics.totalParticipants : '—'}</div>
        </div>
        <div className="codedex-card bg-[#0E1424] border-[2.5px] border-black shadow-[4px_4px_0px_#000] rounded-2xl p-4">
          <div className="text-[11px] font-mono uppercase text-slate-400 font-bold mb-1">Total Active Sessions</div>
          <div className="text-2xl font-black text-white font-mono">{metrics ? metrics.totalSessions : '—'}</div>
        </div>
        <div className="codedex-card bg-[#0E1424] border-[2.5px] border-black shadow-[4px_4px_0px_#000] rounded-2xl p-4">
          <div className="text-[11px] font-mono uppercase text-slate-400 font-bold mb-1">Avg Time to First Study</div>
          <div className="text-2xl font-black text-[#3BCA6D] font-mono">
            {metrics?.funnels?.timeToFirstStudyActionMinutes !== null && metrics?.funnels?.timeToFirstStudyActionMinutes !== undefined
              ? `${metrics.funnels.timeToFirstStudyActionMinutes}m`
              : '—'}
          </div>
        </div>
        <div className="codedex-card bg-[#0E1424] border-[2.5px] border-black shadow-[4px_4px_0px_#000] rounded-2xl p-4">
          <div className="text-[11px] font-mono uppercase text-slate-400 font-bold mb-1">Total Captured Errors</div>
          <div className={`text-2xl font-black font-mono ${metrics?.errorSummary?.totalErrors ? 'text-rose-400' : 'text-[#3BCA6D]'}`}>
            {metrics ? metrics.errorSummary.totalErrors : '—'}
          </div>
        </div>
      </div>

      {/* Funnel Metrics Grid */}
      <div className="codedex-card-raised bg-[#0E1424] border-[3px] border-black shadow-[6px_6px_0px_#000] rounded-2xl p-5 mb-6">
        <h2 className="font-headline text-xs font-black text-[#FFC759] uppercase tracking-wider m-0 mb-4">
          Key Conversion Funnels
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {[
            {
              title: 'Onboarding Completion',
              rate: metrics?.funnels?.onboardingCompletion?.ratePct ?? null,
              sub: `Started: ${metrics?.funnels?.onboardingCompletion?.started ?? 0} | Completed: ${metrics?.funnels?.onboardingCompletion?.completed ?? 0}`,
            },
            {
              title: 'First Lesson Completion',
              rate: metrics?.funnels?.firstLessonCompletion?.ratePct ?? null,
              sub: `Started: ${metrics?.funnels?.firstLessonCompletion?.started ?? 0} | Completed: ${metrics?.funnels?.firstLessonCompletion?.completed ?? 0}`,
            },
            {
              title: 'First Practice Completion',
              rate: metrics?.funnels?.firstPracticeCompletion?.ratePct ?? null,
              sub: `Started: ${metrics?.funnels?.firstPracticeCompletion?.started ?? 0} | Completed: ${metrics?.funnels?.firstPracticeCompletion?.completed ?? 0}`,
            },
            {
              title: 'First Retest Completion',
              rate: metrics?.funnels?.firstRetestCompletion?.ratePct ?? null,
              sub: `Started: ${metrics?.funnels?.firstRetestCompletion?.started ?? 0} | Completed: ${metrics?.funnels?.firstRetestCompletion?.completed ?? 0}`,
            },
            {
              title: 'Daily Plan Completion',
              rate: metrics?.funnels?.dailyPlanCompletion?.ratePct ?? null,
              sub: `Plan Viewed: ${metrics?.funnels?.dailyPlanCompletion?.viewed ?? 0} | Finished: ${metrics?.funnels?.dailyPlanCompletion?.completed ?? 0}`,
            },
            {
              title: 'Notification Action Rate',
              rate: metrics?.funnels?.notificationActionRate?.ratePct ?? null,
              sub: `Viewed: ${metrics?.funnels?.notificationActionRate?.viewed ?? 0} | Actioned: ${metrics?.funnels?.notificationActionRate?.actioned ?? 0}`,
            },
            {
              title: 'Return Next Day (Day 1)',
              rate: metrics?.funnels?.returnNextDay?.ratePct ?? null,
              sub: `Eligible (>24h): ${metrics?.funnels?.returnNextDay?.eligible ?? 0} | Returned: ${metrics?.funnels?.returnNextDay?.returned ?? 0}`,
            },
            {
              title: 'Return Day 3 (72h)',
              rate: metrics?.retention?.d3?.ratePct ?? null,
              sub: `Eligible (>72h): ${metrics?.retention?.d3?.eligible ?? 0} | Returned: ${metrics?.retention?.d3?.returned ?? 0}`,
            },
            {
              title: 'Return After 7 Days (Day 7)',
              rate: metrics?.funnels?.returnAfter7Days?.ratePct ?? null,
              sub: `Eligible (>7d): ${metrics?.funnels?.returnAfter7Days?.eligible ?? 0} | Returned: ${metrics?.funnels?.returnAfter7Days?.returned ?? 0}`,
            },
            {
              title: 'Return Day 14 (14d)',
              rate: metrics?.retention?.d14?.ratePct ?? null,
              sub: `Eligible (>14d): ${metrics?.retention?.d14?.eligible ?? 0} | Returned: ${metrics?.retention?.d14?.returned ?? 0}`,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-3.5 rounded-xl bg-[#0B101E] border-2 border-black shadow-[2px_2px_0px_#000]"
            >
              <div className="text-xs font-bold text-slate-200 mb-1.5">{item.title}</div>
              <div>{renderMetricValue(item.rate)}</div>
              <div className="text-[11px] text-slate-400 font-mono mt-1">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Qualitative Feedback & Trust Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="codedex-card bg-[#0E1424] border-[2.5px] border-black shadow-[4px_4px_0px_#000] rounded-2xl p-4">
          <h3 className="font-headline text-xs font-black text-[#FFC759] uppercase tracking-wider m-0 mb-3">
            Feedback Categories
          </h3>
          <div className="flex flex-col gap-2">
            {metrics?.feedbackCounts && Object.entries(metrics.feedbackCounts).map(([cat, cnt]) => (
              <div key={cat} className="flex justify-between items-center text-xs bg-[#0B101E] px-3 py-1.5 rounded-lg border border-black">
                <span className="text-slate-200">{cat}</span>
                <span className={`font-black font-mono ${cnt > 0 ? 'text-[#FFC759]' : 'text-slate-500'}`}>{cnt}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="codedex-card bg-[#0E1424] border-[2.5px] border-black shadow-[4px_4px_0px_#000] rounded-2xl p-4">
          <h3 className="font-headline text-xs font-black text-[#FFC759] uppercase tracking-wider m-0 mb-3">
            Official Information Trust
          </h3>
          <div className="flex flex-col gap-2.5 text-xs">
            <div className="flex justify-between items-center bg-[#0B101E] px-3 py-1.5 rounded-lg border border-black">
              <span className="text-slate-200">Total Trust Checks</span>
              <span className="font-black font-mono text-white">{metrics?.trustSummary?.totalResponses ?? 0}</span>
            </div>
            <div className="flex justify-between items-center bg-[#0B101E] px-3 py-1.5 rounded-lg border border-black">
              <span className="text-slate-200">Understood Reason</span>
              <span>{renderMetricValue(metrics?.trustSummary?.understoodRatePct ?? null)}</span>
            </div>
            <div className="flex justify-between items-center bg-[#0B101E] px-3 py-1.5 rounded-lg border border-black">
              <span className="text-slate-200">Trusted Information</span>
              <span>{renderMetricValue(metrics?.trustSummary?.trustedRatePct ?? null)}</span>
            </div>
          </div>
        </div>

        <div className="codedex-card bg-[#0E1424] border-[2.5px] border-black shadow-[4px_4px_0px_#000] rounded-2xl p-4">
          <h3 className="font-headline text-xs font-black text-[#FFC759] uppercase tracking-wider m-0 mb-3">
            Language Architecture
          </h3>
          <div className="flex flex-col gap-2.5 text-xs">
            <div className="flex justify-between items-center bg-[#0B101E] px-3 py-1.5 rounded-lg border border-black">
              <span className="text-slate-200">Submissions</span>
              <span className="font-black font-mono text-white">{metrics?.languageSummary?.totalSubmissions ?? 0}</span>
            </div>
            <div className="flex justify-between items-center bg-[#0B101E] px-3 py-1.5 rounded-lg border border-black">
              <span className="text-slate-200">Tamil Naturalness</span>
              <span>{renderMetricValue(metrics?.languageSummary?.tamilNaturalnessRatio ?? null)}</span>
            </div>
            <div className="flex justify-between items-center bg-[#0B101E] px-3 py-1.5 rounded-lg border border-black">
              <span className="text-slate-200">Terminology Clarity</span>
              <span>{renderMetricValue(metrics?.languageSummary?.terminologyClarityRatio ?? null)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
