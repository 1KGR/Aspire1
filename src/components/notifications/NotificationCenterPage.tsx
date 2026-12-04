import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  AlertCircle,
  Clock,
  ExternalLink,
  ShieldCheck,
  Filter,
  Check,
} from 'lucide-react';
import { NotificationRecord, NotificationPriority } from '../../types/examWatch';
import { BetaAnalyticsService } from '../../services/betaAnalyticsService';

export const NotificationCenterPage: React.FC = () => {
  const {
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markNotificationActionTaken,
    setScreen,
    goBack,
    selectExamForDetails,
    uiLanguage,
    learningLanguage,
  } = useApp();

  const [activeFilter, setActiveFilter] = useState<'ALL' | 'UNREAD' | 'ACTION_REQUIRED'>('ALL');
  const [submittedTrust, setSubmittedTrust] = useState<Record<string, boolean>>({});

  const isTamil = learningLanguage === 'ta';

  const filteredNotifications = notifications.filter((n) => {
    if (activeFilter === 'UNREAD') return !n.readAt;
    if (activeFilter === 'ACTION_REQUIRED') return !n.actionTakenAt;
    return true;
  });

  // Group notifications into TODAY vs EARLIER
  const todayList = filteredNotifications.filter(
    (n) => n.priority === 'CRITICAL' || n.priority === 'IMPORTANT'
  );
  const earlierList = filteredNotifications.filter(
    (n) => n.priority === 'ROUTINE' || (n.priority !== 'CRITICAL' && n.priority !== 'IMPORTANT')
  );

  const handleActionClick = async (notif: NotificationRecord) => {
    await markNotificationActionTaken(notif.id);

    // Route to appropriate screen based on actionType
    if (notif.actionType === 'PREPARE_APPLICATION' || notif.actionType === 'COMPLETE_APPLICATION') {
      selectExamForDetails(notif.examId);
      setScreen('exam-details');
    } else if (notif.actionType === 'REVIEW_PREPARATION_PLAN') {
      setScreen('today');
    } else if (notif.actionType === 'DOWNLOAD_HALL_TICKET') {
      selectExamForDetails(notif.examId);
      setScreen('exam-details');
    } else {
      selectExamForDetails(notif.examId);
      setScreen('exam-details');
    }
  };

  const handleTrustFeedback = async (notifId: string, clarity: 'YES' | 'UNCLEAR' | 'IRRELEVANT') => {
    setSubmittedTrust(prev => ({ ...prev, [notifId]: true }));
    await BetaAnalyticsService.submitTrustFeedback(notifId, clarity, 'YES');
  };

  const renderNotificationCard = (n: NotificationRecord) => {
    const isCritical = n.priority === 'CRITICAL';
    const isImportant = n.priority === 'IMPORTANT';
    const hasActionTaken = !!n.actionTakenAt;

    return (
      <div
        key={n.id}
        className="codedex-card"
        style={{
          background: '#0E1424',
          border: isCritical
            ? '2.5px solid #FF5757'
            : isImportant
            ? '2.5px solid #FFC759'
            : '2px solid #000000',
          borderLeft: isCritical
            ? '6px solid #FF5757'
            : isImportant
            ? '6px solid #FFC759'
            : '2px solid #000000',
          borderRadius: '16px',
          padding: '18px 20px',
          opacity: n.readAt ? 0.75 : 1,
          marginBottom: '14px',
          position: 'relative',
        }}
      >
        {/* Top Header line */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span
              className="codedex-pill"
              style={{
                background: isCritical ? '#FF5757' : isImportant ? '#FFC759' : '#151C33',
                color: isCritical ? '#FFFFFF' : isImportant ? '#000000' : '#8FDCE7',
                fontSize: '10px',
                fontWeight: 900,
                padding: '2px 8px',
              }}
            >
              {n.priority}
            </span>

            {n.isExperienceAttempt && (
              <span
                className="codedex-pill"
                style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  color: '#FFC759',
                  background: '#151C33',
                  padding: '2px 8px',
                }}
              >
                Experience Attempt
              </span>
            )}
          </div>

          {!n.readAt && (
            <button
              onClick={() => markNotificationRead(n.id)}
              className="codedex-btn"
              style={{
                background: '#151C33',
                border: '1.5px solid #000000',
                boxShadow: '1.5px 1.5px 0px #000000',
                color: '#94A3B8',
                fontSize: '11px',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 8px',
                borderRadius: '6px',
              }}
              title="Mark read"
            >
              <Check size={12} />
              <span>Mark Read</span>
            </button>
          )}
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: '16px',
            fontWeight: 800,
            color: '#F8FAFC',
            margin: '0 0 6px 0',
            lineHeight: 1.35,
          }}
        >
          {isTamil ? n.titleTa : n.titleEn}
        </h3>

        {/* Message */}
        <p
          style={{
            fontSize: '13px',
            color: '#94A3B8',
            margin: '0 0 12px 0',
            lineHeight: 1.5,
          }}
        >
          {isTamil ? n.bodyTa : n.bodyEn}
        </p>

        {/* Verified Provenance Bar */}
        <div
          style={{
            fontSize: '11px',
            color: '#94A3B8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#151C33',
            border: '1.5px solid #000000',
            borderRadius: '8px',
            padding: '6px 10px',
            marginBottom: '14px',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
            <ShieldCheck size={14} color="#FFC759" />
            <span style={{ color: '#E2E8F0' }}>{n.sourceRef}</span>
          </span>
          <span style={{ fontWeight: 600 }}>Verified: 18 Sep 2026</span>
        </div>

        {/* Action Button */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          {hasActionTaken ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: '#3BCA6D',
                fontSize: '13px',
                fontWeight: 800,
              }}
            >
              <CheckCircle2 size={16} />
              <span>{uiLanguage === 'ta' ? 'பணி முடிக்கப்பட்டது' : 'Action Completed'}</span>
            </div>
          ) : (
            <button
              onClick={() => handleActionClick(n)}
              className="codedex-btn"
              style={{
                background: isCritical ? '#FF5757' : '#3BCA6D',
                color: isCritical ? '#FFFFFF' : '#000000',
                border: '2px solid #000000',
                boxShadow: '2.5px 2.5px 0px #000000',
                fontWeight: 900,
                fontSize: '12px',
                padding: '8px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              {isTamil ? n.actionCtaTa : n.actionCtaEn}
            </button>
          )}

          <button
            onClick={() => {
              selectExamForDetails(n.examId);
              setScreen('exam-details');
            }}
            className="codedex-btn"
            style={{
              background: '#151C33',
              border: '1.5px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              color: '#FFC759',
              fontSize: '11px',
              fontWeight: 800,
              cursor: 'pointer',
              padding: '6px 12px',
              borderRadius: '8px',
            }}
          >
            Exam Details &rarr;
          </button>
        </div>

        {/* Beta Aspirant Trust & Clarity Feedback */}
        <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
          {submittedTrust[n.id] ? (
            <span style={{ fontSize: '11px', color: '#3BCA6D', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 700 }}>
              <Check size={12} />
              <span>{uiLanguage === 'ta' ? 'கருத்து பதிவானது' : 'Trust feedback recorded'}</span>
            </span>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <span style={{ fontSize: '11px', color: '#94A3B8' }}>
                {uiLanguage === 'ta' ? 'இந்த அறிவிப்பு பயனுள்ளதா?' : 'Was this alert clear & useful?'}
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                {(['YES', 'UNCLEAR', 'IRRELEVANT'] as const).map((ans) => (
                  <button
                    key={ans}
                    onClick={() => handleTrustFeedback(n.id, ans)}
                    className="codedex-btn"
                    style={{
                      background: '#151C33',
                      border: '1.5px solid #000000',
                      boxShadow: '1.5px 1.5px 0px #000000',
                      borderRadius: '6px',
                      color: '#E2E8F0',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '3px 10px',
                      cursor: 'pointer',
                    }}
                  >
                    {ans === 'YES' ? (uiLanguage === 'ta' ? 'ஆம்' : 'Yes') : ans === 'UNCLEAR' ? (uiLanguage === 'ta' ? 'தெளிவில்லை' : 'Unclear') : (uiLanguage === 'ta' ? 'தேவையில்லை' : 'Irrelevant')}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="screen-content" style={{ paddingBottom: '96px', maxWidth: '800px', margin: '0 auto' }}>
      {/* Top Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
          paddingBottom: '16px',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            onClick={goBack}
            className="codedex-btn"
            style={{
              background: '#151C33',
              border: '2px solid #000000',
              boxShadow: '2.5px 2.5px 0px #000000',
              borderRadius: '10px',
              color: '#F8FAFC',
              cursor: 'pointer',
              padding: '8px 14px',
              minHeight: '44px',
              minWidth: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              fontSize: '13px',
              fontWeight: 800,
            }}
            aria-label="Go back"
          >
            <ArrowLeft size={16} />
            <span>Back</span>
          </button>
          <div>
            <h1
              style={{
                fontSize: '22px',
                fontWeight: 900,
                color: '#F8FAFC',
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                margin: 0,
              }}
            >
              {uiLanguage === 'ta' ? 'அறிவிப்பு மையம்' : 'Notification Center'}
            </h1>
            <span style={{ fontSize: '12px', color: '#94A3B8' }}>
              Verified official alerts for your target exams
            </span>
          </div>
        </div>

        {unreadNotificationCount > 0 && (
          <span
            className="codedex-pill"
            style={{
              background: '#FFC759',
              color: '#000000',
              fontSize: '11px',
              fontWeight: 900,
            }}
          >
            {unreadNotificationCount} unread
          </span>
        )}
      </div>

      {/* Filter Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '24px',
          background: '#0E1424',
          padding: '6px',
          borderRadius: '14px',
          border: '2px solid #000000',
          boxShadow: '3px 3px 0px #000000',
        }}
      >
        {(['ALL', 'UNREAD', 'ACTION_REQUIRED'] as const).map((filterKey) => (
          <button
            key={filterKey}
            onClick={() => setActiveFilter(filterKey)}
            className="codedex-btn"
            style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: '10px',
              border: activeFilter === filterKey ? '2px solid #000000' : '2px solid transparent',
              background: activeFilter === filterKey ? '#FFC759' : 'transparent',
              color: activeFilter === filterKey ? '#000000' : '#94A3B8',
              boxShadow: activeFilter === filterKey ? '2px 2px 0px #000000' : 'none',
              fontSize: '12px',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {filterKey === 'ALL'
              ? 'All'
              : filterKey === 'UNREAD'
              ? 'Unread'
              : 'Action Needed'}
          </button>
        ))}
      </div>

      {/* Content */}
      {filteredNotifications.length === 0 ? (
        <div
          className="codedex-card"
          style={{
            textAlign: 'center',
            margin: '32px 0',
            background: '#0E1424',
            border: '2.5px solid #000000',
            borderRadius: '20px',
            padding: '40px 20px',
          }}
        >
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: '#FFC759',
              border: '2px solid #000000',
              boxShadow: '2.5px 2.5px 0px #000000',
              color: '#000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px auto',
            }}
          >
            <Bell size={24} />
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#F8FAFC', marginBottom: '6px' }}>
            {uiLanguage === 'ta' ? 'எல்லாம் புதுப்பிக்கப்பட்டுள்ளது' : "You're all caught up."}
          </h2>
          <p style={{ fontSize: '13px', color: '#94A3B8', maxWidth: '340px', margin: '0 auto' }}>
            {uiLanguage === 'ta'
              ? 'நிலுவையில் உள்ள தேர்வு எச்சரிக்கைகள் எதுவும் இல்லை.'
              : 'No pending exam alerts or required actions right now.'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* TODAY Section */}
          {todayList.length > 0 && (
            <div>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#FFC759',
                  marginBottom: '10px',
                }}
              >
                Today • Priority Alerts
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {todayList.map(renderNotificationCard)}
              </div>
            </div>
          )}

          {/* EARLIER Section */}
          {earlierList.length > 0 && (
            <div>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#94A3B8',
                  marginBottom: '10px',
                }}
              >
                Earlier
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {earlierList.map(renderNotificationCard)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
