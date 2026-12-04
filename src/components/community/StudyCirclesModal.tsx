import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  TopicCircle,
  StudyRoom,
  StudyRoomMember,
  CommunityPost,
  CommunityReply,
  CommunityReportReason,
  TopicCircleSummary,
  StudyRoomSprintState,
} from '../../types/studyCircle';
import { StudyCircleService } from '../../services/studyCircleService';
import { BetaAnalyticsService } from '../../services/betaAnalyticsService';
import { RoomRealtimeClient, formatPresenceLabel } from '../../services/roomRealtimeClient';
import { ModeratorDashboardModal } from './ModeratorDashboardModal';
import {
  Users,
  Sparkles,
  BookOpen,
  Clock,
  CheckCircle2,
  X,
  Plus,
  Send,
  Bookmark,
  BookmarkCheck,
  Flag,
  Trash2,
  MessageSquare,
  Play,
  Pause,
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  AlertCircle,
  Check,
  Target,
  ArrowLeft,
  FileCheck,
} from 'lucide-react';

interface StudyCirclesModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCircleId?: string;
  defaultTopicId?: string;
  fromBookId?: string;
  fromBookTitle?: string;
  onBackToBook?: (bookId: string) => void;
  asPage?: boolean;
}

export const StudyCirclesModal: React.FC<StudyCirclesModalProps> = ({
  isOpen,
  onClose,
  defaultCircleId,
  defaultTopicId,
  fromBookId,
  fromBookTitle,
  onBackToBook,
  asPage = false,
}) => {
  const {
    uiLanguage,
    currentUser,
    openAiTeacher,
    startPracticeSession,
    addQuickCard,
    setScreen,
  } = useApp();

  const isTamil = uiLanguage === 'ta';

  // Navigation State inside Circles
  const [activeTab, setActiveTab] = useState<'topic-circles' | 'study-rooms' | 'active-room'>('topic-circles');
  const [circles, setCircles] = useState<TopicCircle[]>([]);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    defaultTopicId || 'topic_polity_fundamental_rights'
  );

  // Data State
  const [topicSummary, setTopicSummary] = useState<TopicCircleSummary | null>(null);
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [postTypeFilter, setPostTypeFilter] = useState<string>('ALL');
  const [studyRooms, setStudyRooms] = useState<StudyRoom[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Active Study Room Session State
  const [activeRoom, setActiveRoom] = useState<StudyRoom | null>(null);
  const [activeSprint, setActiveSprint] = useState<StudyRoomSprintState | null>(null);
  const [roomTimerSeconds, setRoomTimerSeconds] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isSessionComplete, setIsSessionComplete] = useState(false);
  const [roomChatMessages, setRoomChatMessages] = useState<Array<{ sender: string; text: string; time: string }>>([]);
  const [roomChatInput, setRoomChatInput] = useState('');

  // Modals & Dialogs
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [newRoomTitle, setNewRoomTitle] = useState('');
  const [newRoomObjective, setNewRoomObjective] = useState('');
  const [newRoomDuration, setNewRoomDuration] = useState<number>(25);

  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPostType, setNewPostType] = useState<string>('MNEMONIC');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostWhy, setNewPostWhy] = useState('');

  // Reporting State
  const [reportingPost, setReportingPost] = useState<CommunityPost | null>(null);
  const [reportReason, setReportReason] = useState<CommunityReportReason>('WRONG_ACADEMIC_INFO');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  // Inline Reply State
  const [expandedDiscussionPostId, setExpandedDiscussionPostId] = useState<string | null>(null);
  const [replyInput, setReplyInput] = useState<{ [postId: string]: string }>({});

  // Saved Posts Local State
  const [savedPostIds, setSavedPostIds] = useState<string[]>([]);
  const [kudosMap, setKudosMap] = useState<Record<string, number>>({});

  // Stage 7C: Moderator & Realtime State
  const [showModeratorDashboard, setShowModeratorDashboard] = useState(false);
  const [realtimeMode, setRealtimeMode] = useState<'REALTIME' | 'HEARTBEAT_FALLBACK'>('REALTIME');
  const realtimeClientRef = useRef<RoomRealtimeClient | null>(null);

  // Focus trap ref
  const modalRef = useRef<HTMLDivElement>(null);

  // Initialize
  useEffect(() => {
    if (isOpen || asPage) {
      const allCircles = StudyCircleService.getCircles();
      setCircles(allCircles);

      if (defaultTopicId) {
        setSelectedTopicId(defaultTopicId);
      } else if (defaultCircleId) {
        const found = allCircles.find(c => c.id === defaultCircleId);
        if (found) setSelectedTopicId(found.topicId);
      }

      setSavedPostIds(StudyCircleService.getSavedPostIds());
      loadTopicData(selectedTopicId);
      loadStudyRooms();
    }
  }, [isOpen, asPage, defaultTopicId, defaultCircleId]);

  // Load Topic Data & Summary
  const loadTopicData = async (topicId: string) => {
    setIsLoading(true);
    try {
      const [summary, fetchedPosts] = await Promise.all([
        StudyCircleService.fetchTopicSummary(topicId),
        StudyCircleService.fetchPosts({ topicId }),
      ]);
      setTopicSummary(summary);
      setPosts(fetchedPosts);
    } catch (err) {
      console.warn('[StudyCircles] Error loading topic data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadStudyRooms = async () => {
    try {
      const rooms = await StudyCircleService.fetchStudyRooms({ status: 'ACTIVE' });
      setStudyRooms(rooms);
    } catch (err) {
      console.warn('[StudyCircles] Error loading rooms:', err);
    }
  };

  // Keyboard navigation & Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showCreateRoom) setShowCreateRoom(false);
        else if (showCreatePost) setShowCreatePost(false);
        else if (reportingPost) setReportingPost(null);
        else if (!asPage) onClose();
      }
    };
    if (isOpen || asPage) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, asPage, showCreateRoom, showCreatePost, reportingPost, onClose]);

  // Study Room Timer Effect
  useEffect(() => {
    let interval: any;
    if (isTimerRunning && roomTimerSeconds > 0) {
      interval = setInterval(() => {
        setRoomTimerSeconds(prev => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            setIsSessionComplete(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, roomTimerSeconds]);

  // Stage 7C & Stage 9: Real-time study room presence & synchronized sprints via SSE
  useEffect(() => {
    if (activeRoom && activeTab === 'active-room') {
      const client = new RoomRealtimeClient(activeRoom.id, {
        onPresenceChanged: (count, members, sprint) => {
          setActiveRoom(prev => prev ? { ...prev, activeMemberCount: count, members, activeSprint: sprint || prev.activeSprint } : null);
          if (sprint) {
            setActiveSprint(sprint);
            if (sprint.status === 'RUNNING') {
              setRoomTimerSeconds(sprint.remainingSeconds);
              setIsTimerRunning(true);
            } else if (sprint.status === 'PAUSED') {
              setIsTimerRunning(false);
            }
          }
        },
        onMemberJoined: (member) => {
          setActiveRoom(prev => {
            if (!prev) return null;
            const existing = prev.members || [];
            if (existing.some(m => m.userId === member.userId)) return prev;
            const updated: StudyRoomMember[] = [
              ...existing,
              {
                id: `mem_${member.userId}`,
                roomId: prev.id,
                userId: member.userId,
                displayName: member.displayName,
                avatarUrl: member.avatarUrl,
                joinedAt: new Date().toISOString(),
                lastSeenAt: new Date().toISOString(),
                isActive: true,
              },
            ];
            return { ...prev, activeMemberCount: updated.length, members: updated };
          });
        },
        onMemberLeft: (member) => {
          setActiveRoom(prev => {
            if (!prev) return null;
            const updated = (prev.members || []).filter(m => m.userId !== member.userId);
            return { ...prev, activeMemberCount: Math.max(1, updated.length), members: updated };
          });
        },
        onMessage: (message) => {
          setRoomChatMessages(prev => [
            ...prev,
            {
              sender: message.senderName || message.userName || 'Peer',
              text: message.content,
              time: 'Just now',
            },
          ]);
        },
        onRoomCompleted: () => {
          setIsTimerRunning(false);
          setIsSessionComplete(true);
        },
        onSprintStarted: (sprint) => {
          setActiveSprint(sprint);
          setRoomTimerSeconds(sprint.remainingSeconds || sprint.durationMinutes * 60);
          setIsTimerRunning(true);
          setIsSessionComplete(false);
        },
        onSprintPaused: (sprint) => {
          setActiveSprint(sprint);
          setIsTimerRunning(false);
        },
        onSprintCompleted: (sprint) => {
          setActiveSprint(sprint);
          setIsTimerRunning(false);
          setIsSessionComplete(true);
          setRoomTimerSeconds(0);
        },
        onConnectionModeChange: (mode) => {
          setRealtimeMode(mode);
        },
      });

      realtimeClientRef.current = client;

      return () => {
        client.disconnect();
        realtimeClientRef.current = null;
      };
    }
  }, [activeRoom?.id, activeTab]);

  if (!isOpen && !asPage) return null;

  const currentCircle = circles.find(c => c.topicId === selectedTopicId) || circles[0];

  /* =========================================================
     HANDLERS
     ========================================================= */

  const handleSelectTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    loadTopicData(topicId);
  };

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomTitle.trim() || !newRoomObjective.trim()) return;

    const res = await StudyCircleService.createStudyRoom({
      title: newRoomTitle.trim(),
      examId: currentCircle?.examId || 'tnpsc_group2',
      subjectId: currentCircle?.subjectId || 'subject_indian_polity',
      topicId: selectedTopicId,
      topicTitleEn: currentCircle?.nameEn,
      topicTitleTa: currentCircle?.nameTa,
      studyObjective: newRoomObjective.trim(),
      durationMinutes: newRoomDuration,
      hostName: currentUser?.name || 'Aspirant',
    });

    if (res.success && res.room) {
      setShowCreateRoom(false);
      setNewRoomTitle('');
      setNewRoomObjective('');
      loadStudyRooms();
      // Join created room
      handleJoinRoom(res.room);
    }
  };

  const handleJoinRoom = async (room: StudyRoom) => {
    const res = await StudyCircleService.joinStudyRoom(
      room.id,
      currentUser?.name || 'Aspirant'
    );
    if (res.success && res.room) {
      setActiveRoom(res.room);
      setRoomTimerSeconds(res.room.durationMinutes * 60);
      setIsTimerRunning(true);
      setIsSessionComplete(false);
      setActiveTab('active-room');
      setRoomChatMessages([
        {
          sender: 'System',
          text: `Welcome to "${res.room.title}". Objective: ${res.room.studyObjective}`,
          time: 'Just now',
        },
      ]);
    }
  };

  const handleLeaveRoom = async () => {
    if (activeRoom) {
      if (realtimeClientRef.current) {
        realtimeClientRef.current.destroy();
        realtimeClientRef.current = null;
      }
      await StudyCircleService.leaveStudyRoom(activeRoom.id);
      setActiveRoom(null);
      setIsTimerRunning(false);
      setActiveTab('study-rooms');
      loadStudyRooms();
    }
  };

  const handleCompleteRoomSession = async () => {
    if (activeRoom) {
      await StudyCircleService.completeStudyRoom(activeRoom.id);
      setIsTimerRunning(false);
      setIsSessionComplete(true);
    }
  };

  const handleSendRoomChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomChatInput.trim() || !activeRoom) return;
    const text = roomChatInput.trim();
    setRoomChatInput('');

    // Optimistic UI display
    setRoomChatMessages(prev => [
      ...prev,
      {
        sender: currentUser?.name || 'You',
        text,
        time: 'Just now',
      },
    ]);

    // Send through realtime client which calls server and broadcasts
    if (realtimeClientRef.current) {
      await realtimeClientRef.current.sendRoomMessage(text, 'CHAT');
    } else {
      await StudyCircleService.sendRoomMessage(activeRoom.id, text, 'CHAT');
    }
  };

  const handleMarkUseful = async (postId: string) => {
    const res = await StudyCircleService.markPostUseful(postId);
    if (res.success) {
      setPosts(prev =>
        prev.map(p =>
          p.id === postId
            ? { ...p, usefulCount: res.usefulCount ?? ((p.usefulCount || 0) + 1), isUsefulMarked: res.isUsefulMarked }
            : p
        )
      );
    }
  };

  const handleRequestVerification = async (postId: string) => {
    const res = await StudyCircleService.requestPostVerification(postId);
    if (res.success) {
      setPosts(prev =>
        prev.map(p =>
          p.id === postId
            ? { ...p, provenance: 'PENDING_REVIEW' }
            : p
        )
      );
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    const res = await StudyCircleService.createPost({
      examId: currentCircle?.examId || 'tnpsc_group2',
      subjectId: currentCircle?.subjectId || 'subject_indian_polity',
      topicId: selectedTopicId,
      topicTitleEn: currentCircle?.nameEn,
      topicTitleTa: currentCircle?.nameTa,
      postType: newPostType,
      title: newPostTitle.trim(),
      content: newPostContent.trim(),
      whyItHelps: newPostWhy.trim() || undefined,
      authorExam: currentCircle?.examId === 'tnpsc_group2' ? 'TNPSC Group II' : 'TNPSC',
      authorName: currentUser?.name || 'Aspirant',
    });

    if (res.success && res.post) {
      setShowCreatePost(false);
      setNewPostTitle('');
      setNewPostContent('');
      setNewPostWhy('');
      loadTopicData(selectedTopicId);
    }
  };

  const handleDeletePost = async (postId: string) => {
    const ok = await StudyCircleService.deletePost(postId);
    if (ok) {
      setPosts(prev => prev.filter(p => p.id !== postId));
    }
  };

  const handleAddReply = async (postId: string) => {
    const content = replyInput[postId];
    if (!content || !content.trim()) return;

    const res = await StudyCircleService.createReply(postId, content.trim());
    if (res.success && res.reply) {
      setReplyInput(prev => ({ ...prev, [postId]: '' }));
      // Reload specific post or list
      loadTopicData(selectedTopicId);
    }
  };

  const handleSavePostAsCard = (post: CommunityPost) => {
    const isSaved = StudyCircleService.toggleSavePost(post.id);
    setSavedPostIds(StudyCircleService.getSavedPostIds());

    if (isSaved) {
      addQuickCard({
        id: `qc_comm_${post.id}`,
        topicId: post.topicId,
        subjectId: post.subjectId,
        concept: post.title,
        frontEn: post.title,
        frontTa: post.title,
        backEn: `${post.content}${post.whyItHelps ? `\n\nWhy it helps: ${post.whyItHelps}` : ''}`,
        backTa: `${post.content}${post.whyItHelps ? `\n\nஏன் உதவுகிறது: ${post.whyItHelps}` : ''}`,
        category: 'Community Knowledge',
        status: 'NEW',
      });
    }
  };

  const handleTeachMePost = (post: CommunityPost) => {
    BetaAnalyticsService.track('COMMUNITY_TEACH_ME_USED', 'circles', post.authorExam, {
      postId: post.id,
      topicId: post.topicId,
    });
    onClose();
    openAiTeacher({
      entryPoint: 'COMMUNITY_CIRCLE',
      exam: post.authorExam || 'TNPSC Group II',
      subjectId: post.subjectId,
      topicId: post.topicId,
      topic: post.topicTitleEn || post.title,
      questionText: `Peer Contribution (${post.postType}): "${post.title}"\n${post.content}`,
    });
  };

  const handlePracticePost = (post: CommunityPost) => {
    BetaAnalyticsService.track('COMMUNITY_PRACTICE_USED', 'circles', post.authorExam, {
      postId: post.id,
      topicId: post.topicId,
    });
    onClose();
    startPracticeSession({
      mode: 'TOPIC_PRACTICE',
      topicId: post.topicId,
      subject: post.subjectId,
      titleEn: post.topicTitleEn || 'Topic Practice',
      titleTa: post.topicTitleTa || 'பாடப் பயிற்சி',
      questionCount: 10,
    });
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportingPost) return;

    await StudyCircleService.submitReport({
      targetType: 'POST',
      targetId: reportingPost.id,
      reason: reportReason,
      details: reportDetails,
    });

    setReportSubmitted(true);
    setTimeout(() => {
      setReportingPost(null);
      setReportSubmitted(false);
      setReportDetails('');
    }, 1800);
  };

  // Format timer
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Filter posts
  const filteredPosts = posts.filter(p => {
    if (postTypeFilter === 'ALL') return true;
    if (postTypeFilter === 'MNEMONIC') return p.postType === 'MNEMONIC' || p.postType === 'EXAM_TRAP';
    return p.postType === postTypeFilter;
  });

  return (
    <div
      className={
        asPage
          ? "w-full max-w-[1360px] mx-auto px-4 pb-24 flex flex-col items-center"
          : "fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      }
      role={asPage ? 'region' : 'dialog'}
      aria-modal={asPage ? undefined : 'true'}
      aria-label="Aspire Circles"
      ref={modalRef}
      style={asPage ? undefined : {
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
        className={asPage ? 'relative w-full flex flex-col text-[#E4E7EB]' : 'relative w-full max-w-5xl flex flex-col rounded-2xl bg-[#0E1424] border-2 border-black text-[#E4E7EB] overflow-hidden animate-in fade-in zoom-in-95 duration-200'}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: asPage ? '100%' : '1060px',
          maxHeight: asPage ? 'none' : '92vh',
          minHeight: asPage ? 'calc(100vh - 120px)' : undefined,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: asPage ? '0px' : '20px',
          backgroundColor: asPage ? 'transparent' : '#0E1424',
          border: asPage ? 'none' : '2.5px solid #000000',
          color: '#E4E7EB',
          boxShadow: asPage ? 'none' : '8px 8px 0px #000000',
          overflow: asPage ? 'visible' : 'hidden',
        }}
      >
        
        {/* MODAL HEADER */}
        <div
          className="flex items-center justify-between px-4 sm:px-6 py-4 border-b-2 border-black bg-[#151C33]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFC759] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center text-black font-black">
              <Users size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="codedex-pill bg-[#8FDCE7] text-black font-mono font-black text-[10px]">
                  ⚡ ASPIRE1 STUDY CIRCLES
                </span>
                <span className="codedex-pill bg-[#151C33] text-[#FFC759] text-[10px] font-mono font-bold border-2 border-black shadow-[2px_2px_0px_#000]">
                  CO-LEARNING VAULT
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-headline font-black tracking-tight text-white mt-1">
                {isTamil ? 'அஸ்பயர்1 படிப்பு வட்டங்கள்' : 'ASPIRE1 Study Circles & Co-Learning'}
              </h2>
              <p className="text-xs text-slate-300 font-medium">
                {isTamil
                  ? 'கவனம் குவியும் கூட்டுக் கற்றல் · விளக்குதல் · நினைவுகூர்தல் · பயிற்சி'
                  : 'Active Circles · Study · Understand · Remember · Practice · Stay Accountable'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {asPage && (
              <button
                onClick={onClose}
                className="codedex-btn codedex-btn-gold px-3.5 py-1.5 rounded-xl border-2 border-black font-headline text-xs font-black flex items-center gap-1.5 shadow-[2.5px_2.5px_0px_#000] cursor-pointer"
              >
                <span>←</span>
                <span>{isTamil ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
              </button>
            )}

            {/* STAGE 7C: ACADEMIC COUNCIL & MODERATOR REVIEW TRIGGER */}
            <button
              onClick={() => setShowModeratorDashboard(true)}
              className="codedex-btn codedex-btn-dark px-3 py-1.5 text-xs font-headline font-bold"
              title="Academic Council & Moderator Review Queue"
              aria-label="Open Academic Review Queue"
            >
              <ShieldCheck size={14} className="text-[#FFC759]" />
              <span className="hidden sm:inline">{isTamil ? 'ஆய்வுப் பலகை' : 'Review Queue'}</span>
            </button>

            {fromBookTitle && (
              <button
                onClick={() => {
                  if (onBackToBook && fromBookId) {
                    onBackToBook(fromBookId);
                  } else {
                    onClose();
                  }
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-[#FFC759] bg-[#FFC759]/10 hover:bg-[#FFC759]/20 border-2 border-black shadow-[2px_2px_0px_#000] transition-colors"
                aria-label={`Back to My Book: ${fromBookTitle}`}
              >
                <ArrowLeft size={13} />
                <span>{isTamil ? `← நூலுக்குத் திரும்பு` : `← Back to My Book`}</span>
              </button>
            )}

            {!asPage && (
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-white bg-[#141B2D] border-2 border-black shadow-[2px_2px_0px_#000] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                aria-label="Close"
                title="Close"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* PRIMARY NAVIGATION TABS (If not in active room) */}
        {activeTab !== 'active-room' ? (
          <div className="flex items-center gap-2 px-4 sm:px-6 pt-3 pb-3 border-b-2 border-black bg-[#0E1424]">
            <button
              onClick={() => setActiveTab('topic-circles')}
              className={`codedex-btn text-xs px-4 py-2 ${
                activeTab === 'topic-circles'
                  ? 'codedex-btn-gold'
                  : 'codedex-btn-dark'
              }`}
            >
              <BookOpen size={14} />
              <span>{isTamil ? 'பாட வட்டங்கள் & குறிப்புகள்' : 'Topic Circles & Knowledge'}</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('study-rooms');
                loadStudyRooms();
              }}
              className={`codedex-btn text-xs px-4 py-2 ${
                activeTab === 'study-rooms'
                  ? 'codedex-btn-gold'
                  : 'codedex-btn-dark'
              }`}
            >
              <Clock size={14} />
              <span>{isTamil ? 'படிப்பு அறைகள்' : 'Study Rooms'}</span>
              {studyRooms.length > 0 && (
                <span className="codedex-pill bg-[#8FDCE7] text-black text-[10px] font-mono font-black py-0 px-1.5 ml-1">
                  {studyRooms.length}
                </span>
              )}
            </button>
          </div>
        ) : (
          /* ACTIVE ROOM SUB-NAV BANNER */
          <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 bg-[#1B2130] border-b border-[#283044]">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#4EBA73] animate-pulse" />
              <span className="text-xs font-bold text-[#E4E7EB]">
                {isTamil ? 'செயலில் உள்ள படிப்பு அறை' : 'Active Study Session'}: {activeRoom?.title}
              </span>
            </div>
            <button
              onClick={handleLeaveRoom}
              className="text-xs text-[#8A94A6] hover:text-[#F5F6F8] underline transition-colors"
            >
              {isTamil ? 'அறையை விட்டு வெளியேறு' : 'Leave Room'}
            </button>
          </div>
        )}

        {/* MODAL BODY */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* TAB 1: TOPIC CIRCLES & PEER KNOWLEDGE */}
          {activeTab === 'topic-circles' && (
            <div className="space-y-6">
              
              {/* TOPIC SELECTOR */}
              <div>
                <label className="block text-xs font-headline font-black text-slate-300 mb-2 uppercase tracking-wider">
                  {isTamil ? 'பாட வட்டத்தைத் தேர்ந்தெடுக்கவும்' : 'Select Topic Circle'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {circles.map(c => {
                    const isSelected = c.topicId === selectedTopicId;
                    return (
                      <button
                        key={c.id}
                        onClick={() => handleSelectTopic(c.topicId)}
                        className={`codedex-card p-3 rounded-xl text-left border-2 border-black transition-all ${
                          isSelected
                            ? 'bg-[#1C2640] border-black shadow-[4px_4px_0px_#000] -translate-x-0.5 -translate-y-0.5'
                            : 'bg-[#141B2D] border-black text-[#A0AABA] shadow-[2px_2px_0px_#000]'
                        }`}
                      >
                        <div className="codedex-pill text-[10px] font-mono font-black mb-1.5" style={{ backgroundColor: c.accent || '#8FDCE7', color: '#000000' }}>
                          {c.badge}
                        </div>
                        <h4 className="text-xs font-headline font-black text-white line-clamp-1">
                          {isTamil ? c.nameTa : c.nameEn}
                        </h4>
                        <p className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">
                          {isTamil ? c.topicFocusTa : c.topicFocusEn}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* REAL TOPIC PRESENCE & ACTIVE STUDY ROOM BANNER */}
              <div className="codedex-card-raised p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3BCA6D] animate-pulse" />
                    <span className="font-headline text-xs font-black text-white">
                      {topicSummary && topicSummary.activeLearnersCount > 0
                        ? formatPresenceLabel(topicSummary.activeLearnersCount)
                        : "You're the first one here."}
                    </span>
                    <span className="codedex-pill bg-[#FFC759] text-black text-[9px] font-mono font-black">
                      LIVE TOPIC
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    {currentCircle?.descriptionEn}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setNewRoomObjective(`Study & practice ${currentCircle?.nameEn || 'this topic'}`);
                      setShowCreateRoom(true);
                    }}
                    className="codedex-btn codedex-btn-dark px-3.5 py-2 text-xs font-headline font-bold flex items-center gap-1.5"
                  >
                    <Clock size={13} className="text-[#FFC759]" />
                    <span>{isTamil ? 'படிப்பு அறை தொடங்கு' : 'Start Study Room'}</span>
                  </button>
                  <button
                    onClick={() => setShowCreatePost(true)}
                    className="codedex-btn codedex-btn-gold px-3.5 py-2 text-xs font-headline font-black flex items-center gap-1.5"
                  >
                    <Plus size={14} />
                    <span>{isTamil ? 'குறிப்பு பகிர்' : 'Share Tip / Trap'}</span>
                  </button>
                </div>
              </div>

              {/* ACTIVE STUDY ROOMS FOR THIS TOPIC (If any) */}
              {studyRooms.filter(r => r.topicId === selectedTopicId && r.status === 'ACTIVE').length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-headline font-black text-slate-300 uppercase tracking-wider">
                    {isTamil ? 'இந்த பாடத்திற்கான செயலில் உள்ள அறைகள்' : 'Active Study Rooms for This Topic'}
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {studyRooms
                      .filter(r => r.topicId === selectedTopicId && r.status === 'ACTIVE')
                      .map(room => (
                        <div
                          key={room.id}
                          className="codedex-card p-4 flex items-center justify-between gap-3"
                        >
                          <div>
                            <span className="codedex-pill bg-[#FFC759] text-black text-[10px] font-mono font-black">
                              {room.durationMinutes} MIN
                            </span>
                            <h5 className="font-headline text-xs font-black text-white mt-1.5">{room.title}</h5>
                            <p className="text-[11px] text-gray-300 line-clamp-1 mt-0.5">
                              Focus: {room.studyObjective}
                            </p>
                            <span className="text-[10px] text-gray-400 mt-1 block font-mono">
                              Host: {room.hostName} · {room.activeMemberCount || 1} studying
                            </span>
                          </div>
                          <button
                            onClick={() => handleJoinRoom(room)}
                            className="codedex-btn codedex-btn-gold px-3.5 py-2 text-xs font-headline font-black shrink-0"
                          >
                            {isTamil ? 'சேர்' : 'Join Study'}
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* PEER KNOWLEDGE CONTRIBUTIONS FEED */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
                  <div>
                    <h3 className="font-headline text-sm font-black text-white">
                      {isTamil ? 'மாணவர் பங்களிப்புகள்' : 'Peer Academic Contributions'}
                    </h3>
                    <p className="text-xs text-gray-400">
                      {isTamil
                        ? 'தேர்வு பொறிகள், நினைவு உத்திகள் மற்றும் கருத்து விளக்கங்கள்'
                        : 'Mnemonics, exam traps, and explanations attached to this verified topic.'}
                    </p>
                  </div>

                  {/* FILTER TABS */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {['ALL', 'MNEMONIC', 'EXAM_TRAP', 'EXPLANATION', 'QUESTION'].map(f => (
                      <button
                        key={f}
                        onClick={() => setPostTypeFilter(f)}
                        className={`codedex-btn text-[10px] font-headline font-bold px-3 py-1.5 ${
                          postTypeFilter === f
                            ? 'codedex-btn-gold'
                            : 'codedex-btn-dark'
                        }`}
                      >
                        {f === 'MNEMONIC' ? 'Mnemonics & Traps' : f.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* POST LIST OR EMPTY STATE */}
                {isLoading ? (
                  <div className="py-12 text-center text-xs text-gray-400 font-mono">
                    Loading peer contributions...
                  </div>
                ) : filteredPosts.length === 0 ? (
                  <div className="py-10 px-4 rounded-2xl border-2 border-dashed border-black/60 bg-[#0E1424] text-center space-y-2">
                    <p className="text-xs font-medium text-gray-300">
                      {isTamil
                        ? 'இந்த பாடத்திற்கு இதுவரை குறிப்புகள் இல்லை.'
                        : 'Be the first learner to share a useful exam trap or mnemonic.'}
                    </p>
                    <button
                      onClick={() => setShowCreatePost(true)}
                      className="codedex-btn codedex-btn-gold px-4 py-2 text-xs font-headline font-black"
                    >
                      {isTamil ? 'முதல் குறிப்பை பகிரவும்' : 'Share first contribution'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredPosts.map(post => {
                      const isSaved = savedPostIds.includes(post.id);
                      const isAuthor = currentUser?.id === post.authorUserId;
                      const isDiscussionOpen = expandedDiscussionPostId === post.id;

                      return (
                        <div
                          key={post.id}
                          className="codedex-card-raised p-4 sm:p-5 rounded-2xl space-y-3"
                        >
                          {/* POST HEADER WITH PROVENANCE BADGE */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2">
                              {/* DISTINCT PROVENANCE BADGES */}
                              {post.provenance === 'OFFICIAL' && (
                                <span className="codedex-pill bg-[#3BCA6D] text-black text-[10px] font-mono font-black uppercase">
                                  Official Canonical Source
                                </span>
                              )}
                              {post.provenance === 'VERIFIED' && (
                                <span className="codedex-pill bg-[#3BCA6D] text-black text-[10px] font-mono font-black uppercase flex items-center gap-1">
                                  <Check size={10} />
                                  Academic Verified
                                </span>
                              )}
                              {post.provenance === 'PENDING_REVIEW' && (
                                <span className="codedex-pill bg-[#FFC759] text-black text-[10px] font-mono font-black uppercase">
                                  Pending Review
                                </span>
                              )}
                              {post.provenance === 'AI_GENERATED' && (
                                <span className="codedex-pill bg-[#8FDCE7] text-black text-[10px] font-mono font-black uppercase">
                                  AI Explanation
                                </span>
                              )}
                              {(!post.provenance || post.provenance === 'COMMUNITY') && (
                                <>
                                  <span className="codedex-pill bg-[#151C33] text-gray-300 text-[10px] font-mono font-bold uppercase">
                                    Community Contribution
                                  </span>
                                  <span className="text-[10px] text-gray-400 italic">
                                    Community contribution — verify before relying on it.
                                  </span>
                                </>
                              )}

                              {/* POST TYPE BADGE */}
                              <span className={`codedex-pill text-[10px] font-mono font-black ${
                                post.postType === 'MNEMONIC'
                                  ? 'bg-[#FFC759] text-black'
                                  : post.postType === 'EXAM_TRAP'
                                  ? 'bg-[#FF5757] text-white'
                                  : 'bg-[#A78BFA] text-black'
                              }`}>
                                {post.postType.replace('_', ' ')}
                              </span>

                              <span className="text-xs text-gray-400">
                                by <span className="font-bold text-white">{post.authorName}</span> · {post.authorExam}
                              </span>
                            </div>

                            {/* DELETE OR REPORT BUTTON */}
                            <div className="flex items-center gap-1">
                              {isAuthor ? (
                                <button
                                  onClick={() => handleDeletePost(post.id)}
                                  className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-black/30 transition-colors"
                                  title="Delete post"
                                  aria-label="Delete your post"
                                >
                                  <Trash2 size={13} />
                                </button>
                              ) : (
                                <button
                                  onClick={() => setReportingPost(post)}
                                  className="p-1.5 rounded-lg text-gray-400 hover:text-[#FFC759] hover:bg-black/30 transition-colors"
                                  title="Report post"
                                  aria-label="Report this post"
                                >
                                  <Flag size={13} />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* POST TITLE & CONTENT */}
                          <div>
                            <h4 className="font-headline text-sm font-black text-white">{post.title}</h4>
                            <p className="text-xs text-slate-300 mt-1 leading-relaxed whitespace-pre-line font-medium">
                              {post.content}
                            </p>
                          </div>

                          {/* WHY IT HELPS (OPTIONAL EXAM VALUE) */}
                          {post.whyItHelps && (
                            <div className="p-3 rounded-xl bg-[#0E1424] border-2 border-black/50 text-[11px] text-gray-300">
                              <span className="font-bold text-[#FFC759]">Why it helps: </span>
                              {post.whyItHelps}
                            </div>
                          )}

                          {/* ACADEMIC ACTIONS ROW */}
                          <div className="pt-2 border-t-2 border-black/40 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              {/* 1. TEACH ME THIS */}
                              <button
                                onClick={() => handleTeachMePost(post)}
                                className="codedex-btn codedex-btn-gold px-3 py-1.5 text-xs font-headline font-black flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
                                title="Open AI Teacher with this context"
                              >
                                <Sparkles size={13} />
                                <span>Teach Me This</span>
                              </button>

                              {/* 2. PRACTICE THIS */}
                              <button
                                onClick={() => handlePracticePost(post)}
                                className="codedex-btn codedex-btn-cyan px-3 py-1.5 text-xs font-headline font-black flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
                                title="Practice verified topic questions"
                              >
                                <Target size={13} />
                                <span>Practice This</span>
                              </button>

                              {/* 3. SAVE */}
                              <button
                                onClick={() => handleSavePostAsCard(post)}
                                className={`codedex-btn px-3 py-1.5 text-xs font-headline font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000] ${
                                  isSaved
                                    ? 'codedex-btn-green'
                                    : 'codedex-btn-dark'
                                }`}
                                title={isSaved ? 'Saved in Quick Cards deck' : 'Save to Quick Cards'}
                              >
                                {isSaved ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
                                <span>{isSaved ? 'Saved' : 'Save'}</span>
                              </button>

                              {/* 4. USEFUL FOR LEARNING */}
                              <button
                                onClick={() => handleMarkUseful(post.id)}
                                aria-label="Useful for Learning"
                                className={`codedex-btn px-2.5 py-1.5 text-xs font-headline font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000] ${
                                  post.isUsefulMarked
                                    ? 'codedex-btn-green'
                                    : 'codedex-btn-dark'
                                }`}
                                title="Mark as Useful for Learning"
                              >
                                <CheckCircle2 size={13} />
                                <span>{isTamil ? 'பயனுள்ளது' : 'Useful for Learning'}</span>
                                {post.usefulCount !== undefined && post.usefulCount > 0 && (
                                  <span className="font-mono text-[11px] font-black">({post.usefulCount})</span>
                                )}
                              </button>

                              {/* 4B. KUDOS APPRECIATION BUTTON */}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setKudosMap((prev) => ({
                                    ...prev,
                                    [post.id]: (prev[post.id] ?? (post.usefulCount || 12)) + 1,
                                  }));
                                }}
                                className="codedex-btn codedex-btn-dark text-[#FFC759] px-2.5 py-1.5 text-xs font-headline font-bold flex items-center gap-1.5 shadow-[2px_2px_0px_#000]"
                                title="Give Kudos"
                              >
                                <span>👏</span>
                                <span>{kudosMap[post.id] ?? (post.usefulCount || 12)} Kudos</span>
                              </button>

                              {/* 5. REQUEST ACADEMIC REVIEW BUTTON */}
                              {(!post.provenance || post.provenance === 'COMMUNITY') && (
                                <button
                                  onClick={() => handleRequestVerification(post.id)}
                                  className="codedex-btn codedex-btn-dark px-2.5 py-1.5 text-xs font-headline font-medium flex items-center gap-1"
                                  title="Submit this contribution for Academic Council review"
                                >
                                  <FileCheck size={12} />
                                  <span className="hidden sm:inline">{isTamil ? 'ஆய்வு கோரு' : 'Request Review'}</span>
                                </button>
                              )}
                            </div>

                            {/* DISCUSSION TOGGLE */}
                            <button
                              onClick={() => setExpandedDiscussionPostId(isDiscussionOpen ? null : post.id)}
                              className="text-xs text-[#8A94A6] hover:text-[#F5F6F8] flex items-center gap-1 transition-colors"
                            >
                              <MessageSquare size={13} />
                              <span>
                                {post.replyCount > 0 ? `${post.replyCount} Replies` : 'Discussion'}
                              </span>
                            </button>
                          </div>

                          {/* INLINE DISCUSSION THREAD */}
                          {isDiscussionOpen && (
                            <div className="pt-3 border-t border-[#202534] space-y-3">
                              {post.replies && post.replies.length > 0 ? (
                                <div className="space-y-2">
                                  {post.replies.map(rep => (
                                    <div
                                      key={rep.id}
                                      className="p-2.5 rounded-lg bg-[#141720] border border-[#222736] text-xs"
                                    >
                                      <div className="flex items-center justify-between text-[11px] text-[#717B8C] mb-1">
                                        <span className="font-semibold text-[#A0AABA]">
                                          {rep.authorName}
                                        </span>
                                        <span>{rep.isAiExplanation ? 'AI Clarification' : 'Peer'}</span>
                                      </div>
                                      <p className="text-[#C8CED9]">{rep.content}</p>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-[11px] text-[#717B8C] italic">No replies yet. Ask a clarifying question.</p>
                              )}

                              {/* ADD REPLY FORM */}
                              <div className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={replyInput[post.id] || ''}
                                  onChange={e => setReplyInput(prev => ({ ...prev, [post.id]: e.target.value }))}
                                  placeholder="Ask a clarifying question or add a tip..."
                                  className="flex-1 px-3 py-1.5 rounded-lg bg-[#141720] border border-[#282F40] text-xs text-[#E4E7EB] placeholder-[#636C7C] focus:outline-none focus:border-[#D6A84F]"
                                />
                                <button
                                  onClick={() => handleAddReply(post.id)}
                                  className="px-3 py-1.5 rounded-lg bg-[#2E364A] hover:bg-[#3D4760] text-xs font-semibold text-[#F5F6F8] transition-colors"
                                >
                                  Reply
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: STUDY ROOMS LIST & CREATE */}
          {activeTab === 'study-rooms' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-headline text-base font-black text-white">
                    {isTamil ? 'செயலில் உள்ள படிப்பு அறைகள்' : 'Active Study Rooms'}
                  </h3>
                  <p className="text-xs text-gray-300">
                    {isTamil
                      ? 'கவனச் சிதறலின்றி 25/45/60 நிமிடங்கள் ஒன்றாகப் படிக்கும் தற்காலிக அமர்வுகள்'
                      : 'Temporary, timed focus sessions to study specific topics together.'}
                  </p>
                </div>
                <button
                  onClick={() => setShowCreateRoom(true)}
                  className="codedex-btn codedex-btn-gold px-4 py-2 text-xs font-headline font-black flex items-center gap-1.5"
                >
                  <Plus size={14} />
                  <span>{isTamil ? '+ புதிய அறை உருவாக்கு' : '+ Create Study Room'}</span>
                </button>
              </div>

              {studyRooms.length === 0 ? (
                <div className="py-14 text-center border-2 border-dashed border-black/60 bg-[#0E1424] rounded-2xl space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#141B2D] border-2 border-black flex items-center justify-center mx-auto text-[#FFC759]">
                    <Clock size={22} />
                  </div>
                  <h4 className="font-headline text-sm font-black text-white">
                    {isTamil ? 'தற்போது செயலில் உள்ள படிப்பு அறைகள் இல்லை' : "No study rooms yet. You're the first one here."}
                  </h4>
                  <p className="text-xs text-gray-300 max-w-sm mx-auto">
                    {isTamil
                      ? '25 அல்லது 45 நிமிட இலக்குடன் ஒரு படிப்பு அறையைத் தொடங்கி சக மாணவர்களுடன் இணைந்து பயிலுங்கள்.'
                      : 'Start a 25 or 45-minute room with a clear objective and study with real peers.'}
                  </p>
                  <button
                    onClick={() => setShowCreateRoom(true)}
                    className="codedex-btn codedex-btn-gold px-4 py-2 text-xs font-headline font-black"
                  >
                    {isTamil ? 'படிப்பு அறையைத் தொடங்கவும்' : 'Start a Study Room'}
                  </button>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {studyRooms.map(room => (
                    <div
                      key={room.id}
                      className="codedex-card p-4 flex flex-col justify-between space-y-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="codedex-pill bg-[#FFC759] text-black text-[10px] font-mono font-black uppercase">
                            {room.durationMinutes} MIN SESSION
                          </span>
                          <span className="text-[11px] text-gray-300 font-mono font-semibold flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-[#3BCA6D]" />
                            {formatPresenceLabel(room.activeMemberCount || 1)}
                          </span>
                        </div>
                        <h4 className="font-headline text-sm font-black text-white">{room.title}</h4>
                        <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                          <span className="font-bold text-[#FFC759]">Objective: </span>
                          {room.studyObjective}
                        </p>
                        <p className="text-[11px] text-gray-400 mt-2 font-mono">
                          Host: {room.hostName}
                        </p>
                      </div>

                      <button
                        onClick={() => handleJoinRoom(room)}
                        className="codedex-btn codedex-btn-gold w-full py-2.5 text-xs font-headline font-black flex items-center justify-center gap-2"
                      >
                        <Play size={12} className="fill-current" />
                        <span>{isTamil ? 'அறையில் சேரவும்' : 'Join Study'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ACTIVE ROOM SESSION SURFACE */}
          {activeTab === 'active-room' && activeRoom && (
            <div className="space-y-6">
              
              {/* ROOM TOPIC & OBJECTIVE CARD */}
              <div className="codedex-card-raised p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="codedex-pill bg-[#8FDCE7] text-black text-[10px] font-mono font-black uppercase tracking-wider">
                    {activeRoom.examId === 'tnpsc_group2' ? 'TNPSC Group II' : 'TNPSC'} · {activeRoom.durationMinutes} MIN STUDY ROOM
                  </span>
                  <h3 className="font-headline text-base sm:text-lg font-black text-white mt-2">
                    {activeRoom.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    <span className="font-bold text-[#FFC759]">Focus Objective: </span>
                    {activeRoom.studyObjective}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleLeaveRoom}
                    className="codedex-btn codedex-btn-dark px-3 py-1.5 text-xs font-headline font-bold"
                  >
                    Leave
                  </button>
                  <button
                    onClick={handleCompleteRoomSession}
                    className="codedex-btn codedex-btn-green px-3.5 py-1.5 text-xs font-headline font-black"
                  >
                    Finish Session
                  </button>
                </div>
              </div>

              {/* STUDY TIMER AID (PROMPT REQ 6: NO ANXIETY / STREAK PRESSURE) */}
              <div className="codedex-card-raised p-6 text-center space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-[#FFC759] uppercase tracking-wider font-headline font-black flex items-center gap-1.5">
                    <Clock size={13} />
                    <span>{isTamil ? 'ஒத்திசைக்கப்பட்ட பொமோடோரோ' : 'Synchronized Study Sprint'}</span>
                  </div>
                  {activeSprint?.status === 'RUNNING' && (
                    <span className="codedex-pill bg-[#3BCA6D] text-black text-[10px] font-mono font-black animate-pulse">
                      ● LIVE SPRINT
                    </span>
                  )}
                </div>

                {activeSprint?.startedByName && (
                  <p className="text-[11px] font-mono text-gray-400">
                    {isTamil
                      ? `${activeSprint.startedByName} தொடங்கிய ${activeSprint.durationMinutes} நிமிட அமர்வு`
                      : `${activeSprint.durationMinutes}m sprint synced with ${activeSprint.startedByName}`}
                  </p>
                )}

                <div className="text-4xl sm:text-6xl font-mono font-black text-white tracking-widest drop-shadow-[0_2px_10px_rgba(255,199,89,0.3)]">
                  {formatTime(roomTimerSeconds)}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <button
                    onClick={async () => {
                      if (isTimerRunning) {
                        if (realtimeClientRef.current) {
                          await realtimeClientRef.current.pauseSynchronizedSprint();
                        } else {
                          setIsTimerRunning(false);
                        }
                      } else {
                        if (realtimeClientRef.current) {
                          await realtimeClientRef.current.startSynchronizedSprint(25);
                        } else {
                          setIsTimerRunning(true);
                        }
                      }
                    }}
                    className="codedex-btn codedex-btn-gold px-4 py-2 text-xs font-headline font-black flex items-center gap-1.5"
                    data-testid="toggle-room-sprint-btn"
                  >
                    {isTimerRunning ? <Pause size={13} /> : <Play size={13} className="fill-current" />}
                    <span>{isTimerRunning ? (isTamil ? 'அமர்வை இடைநிறுத்து' : 'Pause Room Sprint') : (isTamil ? '25 நிமி பொமோடோரோ தொடங்கு' : 'Start 25m Pomodoro')}</span>
                  </button>

                  <button
                    onClick={async () => {
                      if (realtimeClientRef.current) {
                        await realtimeClientRef.current.startSynchronizedSprint(45);
                      } else {
                        setRoomTimerSeconds(45 * 60);
                        setIsTimerRunning(true);
                      }
                    }}
                    className="codedex-btn codedex-btn-dark px-3 py-2 text-xs font-headline font-bold text-gray-300 hover:text-white"
                  >
                    <span>{isTamil ? '45 நிமி ஆழ்ந்த படிப்பு' : '45m Deep Work'}</span>
                  </button>
                </div>

                {/* SESSION COMPLETED BANNER */}
                {isSessionComplete && (
                  <div className="mt-4 p-4 rounded-xl bg-[#064E3B] border-[2.5px] border-black shadow-[4px_4px_0px_#000] text-center space-y-2 animate-in fade-in duration-200">
                    <div className="flex items-center justify-center gap-1.5 text-sm font-headline font-black text-[#3BCA6D]">
                      <CheckCircle2 size={16} />
                      <span>{isTamil ? 'படிப்பு அமர்வு நிறைவடைந்தது.' : 'Study session complete.'}</span>
                    </div>
                    <p className="text-xs text-gray-300">
                      {isTamil
                        ? 'உங்கள் தனிப்பட்ட தினசரி திட்டமே உண்மையான தயாரிப்பின் அடித்தளம்.'
                        : "Your personal Daily Plan remains the source of your actual preparation."}
                    </p>
                    <div className="pt-2 flex items-center justify-center gap-3">
                      <button
                        onClick={() => {
                          onClose();
                          setScreen('today');
                        }}
                        className="codedex-btn codedex-btn-green px-4 py-2 text-xs font-headline font-black flex items-center gap-1.5"
                      >
                        <span>{isTamil ? 'தினசரி திட்டத்தைத் தொடர்க' : 'Continue My Plan'}</span>
                        <ArrowRight size={13} />
                      </button>
                      <button
                        onClick={() => setActiveTab('topic-circles')}
                        className="codedex-btn codedex-btn-dark px-3.5 py-2 text-xs font-headline font-bold"
                      >
                        {isTamil ? 'வட்டத்திற்குத் திரும்பு' : 'Back to Circle'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* REAL MEMBER PRESENCE LIST */}
              <div className="codedex-card p-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span className="font-headline font-black uppercase tracking-wider text-white">
                    {isTamil ? 'அறையில் உள்ளவர்கள்' : 'Learners in this room'}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="codedex-pill bg-[#151C33] text-[#8FDCE7] text-[10px] font-mono font-bold">
                      {realtimeMode === 'REALTIME' ? '● Real-Time' : '● Heartbeat Active'}
                    </span>
                    <span className="font-mono font-bold text-white text-xs">
                      {formatPresenceLabel(activeRoom.members?.length || activeRoom.activeMemberCount || 1)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {activeRoom.members && activeRoom.members.length > 0 ? (
                    activeRoom.members.map(m => (
                      <div
                        key={m.userId}
                        className="px-3 py-1.5 rounded-xl bg-[#141B2D] border-2 border-black flex items-center gap-2 shadow-[2px_2px_0px_#000]"
                      >
                        <div className="w-5 h-5 rounded-full bg-[#FFC759] text-black text-[10px] font-black flex items-center justify-center">
                          {m.displayName.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-xs text-white font-bold">{m.displayName}</span>
                        {m.userId === activeRoom.hostUserId && (
                          <span className="text-[9px] px-1 py-0.2 rounded bg-[#FFC759]/20 text-[#FFC759] font-bold">Host</span>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="px-3 py-1.5 rounded-xl bg-[#141B2D] border-2 border-black flex items-center gap-2 text-xs text-gray-300 shadow-[2px_2px_0px_#000]">
                      <div className="w-5 h-5 rounded-full bg-[#FFC759] text-black text-[10px] font-black flex items-center justify-center">
                        Y
                      </div>
                      <span className="font-bold text-white">You (Aspirant)</span>
                      <span className="text-[9px] px-1 py-0.2 rounded bg-[#3BCA6D]/20 text-[#3BCA6D] font-bold">Active</span>
                    </div>
                  )}
                </div>
              </div>

              {/* FOCUSED STUDY ROOM DISCUSSION */}
              <div className="codedex-card p-4 space-y-3">
                <h4 className="font-headline text-xs font-black text-white uppercase tracking-wider">
                  {isTamil ? 'அறை கலந்துரையாடல்' : 'Study Room Discussion'}
                </h4>

                <div className="max-h-48 overflow-y-auto space-y-2 p-3 rounded-xl bg-[#0E1424] border-2 border-black/50">
                  {roomChatMessages.map((msg, i) => (
                    <div key={i} className="text-xs">
                      <span className="font-bold text-[#FFC759]">{msg.sender}: </span>
                      <span className="text-gray-300">{msg.text}</span>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendRoomChat} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={roomChatInput}
                    onChange={e => setRoomChatInput(e.target.value)}
                    placeholder="Ask a question or post a note to the study room..."
                    className="flex-1 px-3 py-2 rounded-xl bg-[#0E1424] border-2 border-black text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#FFC759]"
                  />
                  <button
                    type="submit"
                    className="codedex-btn codedex-btn-gold px-4 py-2 text-xs font-headline font-black flex items-center gap-1.5"
                  >
                    <Send size={12} />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        <div className="px-4 sm:px-6 py-3 border-t-2 border-black bg-[#151C33] flex items-center justify-between text-xs text-gray-400">
          <span className="font-headline font-black text-white">
            {isTamil ? 'அஸ்பயர்1 · சமூக கல்வித் தளம்' : 'ASPIRE1 Academic Co-Learning Network'}
          </span>
          <button
            onClick={onClose}
            className="codedex-btn codedex-btn-dark px-3 py-1 text-xs font-headline font-bold"
          >
            {isTamil ? 'மூடு' : 'Close'}
          </button>
        </div>
      </div>

      {/* CREATE ROOM DIALOG */}
      {showCreateRoom && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-[#0E1424] border-2 border-black p-5 shadow-[8px_8px_0px_#000] space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="codedex-pill bg-[#FFC759] text-black text-[10px] font-mono font-black">
                  ROOM SETUP
                </span>
                <h3 className="font-headline text-sm font-black text-white">
                  {isTamil ? 'புதிய படிப்பு அறை' : 'Start Focused Study Room'}
                </h3>
              </div>
              <button onClick={() => setShowCreateRoom(false)} className="w-7 h-7 rounded-lg bg-[#141B2D] border border-black flex items-center justify-center text-gray-400 hover:text-white">
                <X size={14} />
              </button>
            </div>

            <form onSubmit={handleCreateRoom} className="space-y-3">
              <div>
                <label className="block text-[11px] font-headline font-bold text-gray-300 mb-1">Room Title</label>
                <input
                  type="text"
                  value={newRoomTitle}
                  onChange={e => setNewRoomTitle(e.target.value)}
                  placeholder="e.g. Fundamental Rights 25m Focus"
                  className="w-full px-3 py-2 rounded-xl bg-[#141B2D] border-2 border-black text-xs text-white focus:outline-none focus:border-[#FFC759]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-headline font-bold text-gray-300 mb-1">Study Objective</label>
                <input
                  type="text"
                  value={newRoomObjective}
                  onChange={e => setNewRoomObjective(e.target.value)}
                  placeholder="e.g. Article 32 Writs & High Court differences"
                  className="w-full px-3 py-2 rounded-xl bg-[#141B2D] border-2 border-black text-xs text-white focus:outline-none focus:border-[#FFC759]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-headline font-bold text-gray-300 mb-1">Duration (Minutes)</label>
                <div className="grid grid-cols-3 gap-2">
                  {[25, 45, 60].map(dur => (
                    <button
                      type="button"
                      key={dur}
                      onClick={() => setNewRoomDuration(dur)}
                      className={`codedex-btn text-xs font-mono font-black py-2 ${
                        newRoomDuration === dur
                          ? 'codedex-btn-gold'
                          : 'codedex-btn-dark'
                      }`}
                    >
                      {dur} Min
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateRoom(false)}
                  className="codedex-btn codedex-btn-dark px-3.5 py-1.5 text-xs font-headline font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="codedex-btn codedex-btn-gold px-4 py-2 font-headline font-black text-xs"
                >
                  Create & Join
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE POST DIALOG */}
      {showCreatePost && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-[#0E1424] border-2 border-black p-5 shadow-[8px_8px_0px_#000] space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="codedex-pill bg-[#8FDCE7] text-black text-[10px] font-mono font-black">
                  CONTRIBUTE
                </span>
                <h3 className="font-headline text-sm font-black text-white">
                  {isTamil ? 'நினைவு உத்தி அல்லது தேர்வு பொறி பகிரவும்' : 'Share Mnemonic, Exam Trap, or Tip'}
                </h3>
              </div>
              <button onClick={() => setShowCreatePost(false)} className="w-7 h-7 rounded-lg bg-[#141B2D] border border-black flex items-center justify-center text-gray-400 hover:text-white">
                <X size={14} />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-3">
              <div>
                <label className="block text-[11px] font-headline font-bold text-gray-300 mb-1">Contribution Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {['MNEMONIC', 'EXAM_TRAP', 'EXPLANATION'].map(t => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setNewPostType(t)}
                      className={`codedex-btn text-xs font-mono font-black py-2 ${
                        newPostType === t
                          ? 'codedex-btn-gold'
                          : 'codedex-btn-dark'
                      }`}
                    >
                      {t.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-headline font-bold text-gray-300 mb-1">Title</label>
                <input
                  type="text"
                  value={newPostTitle}
                  onChange={e => setNewPostTitle(e.target.value)}
                  placeholder="e.g. Mnemonic for Article 19 freedoms"
                  className="w-full px-3 py-2 rounded-xl bg-[#141B2D] border-2 border-black text-xs text-white focus:outline-none focus:border-[#FFC759]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-headline font-bold text-gray-300 mb-1">Content / Explanation</label>
                <textarea
                  value={newPostContent}
                  onChange={e => setNewPostContent(e.target.value)}
                  placeholder="Write clearly. Focus on accuracy and recall trick..."
                  rows={4}
                  className="w-full px-3 py-2 rounded-xl bg-[#141B2D] border-2 border-black text-xs text-white focus:outline-none focus:border-[#FFC759]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-headline font-bold text-gray-300 mb-1">Why it helps in Exam (Optional)</label>
                <input
                  type="text"
                  value={newPostWhy}
                  onChange={e => setNewPostWhy(e.target.value)}
                  placeholder="e.g. Solves statement-based questions in PYQ 2024"
                  className="w-full px-3 py-2 rounded-xl bg-[#141B2D] border-2 border-black text-xs text-white focus:outline-none focus:border-[#FFC759]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreatePost(false)}
                  className="codedex-btn codedex-btn-dark px-3.5 py-1.5 text-xs font-headline font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="codedex-btn codedex-btn-gold px-4 py-2 font-headline font-black text-xs"
                >
                  Post to Topic Circle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REPORT DIALOG (NON-ACCUSATORY) */}
      {reportingPost && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-[#0E1424] border-2 border-black p-5 shadow-[8px_8px_0px_#000] space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="codedex-pill bg-[#FF5757] text-white text-[10px] font-mono font-black">
                  REVIEW
                </span>
                <h3 className="font-headline text-sm font-black text-white">
                  {isTamil ? 'பதிவை மறுபரிசீலனைக்கு அனுப்பு' : 'Report for Academic Review'}
                </h3>
              </div>
              <button onClick={() => setReportingPost(null)} className="w-7 h-7 rounded-lg bg-[#141B2D] border border-black flex items-center justify-center text-gray-400 hover:text-white">
                <X size={14} />
              </button>
            </div>

            {reportSubmitted ? (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 size={28} className="text-[#3BCA6D] mx-auto" />
                <p className="font-headline text-xs font-black text-white">
                  {isTamil ? 'நன்றி. இது ஆய்வுக்கு அனுப்பப்பட்டுள்ளது.' : 'Thanks. This has been sent for review.'}
                </p>
                <p className="text-[11px] text-gray-400">
                  Our academic moderation team will verify the content.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReport} className="space-y-3">
                <p className="text-xs text-gray-300">
                  Help maintain academic accuracy in the community.
                </p>

                <div className="space-y-1.5">
                  {[
                    { key: 'WRONG_ACADEMIC_INFO', label: 'Wrong Academic Information' },
                    { key: 'OFF_TOPIC', label: 'Off-topic or irrelevant' },
                    { key: 'SPAM', label: 'Spam or advertisement' },
                    { key: 'HARASSMENT', label: 'Uncivil or inappropriate' },
                    { key: 'OTHER', label: 'Other' },
                  ].map(r => (
                    <label
                      key={r.key}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-[#141B2D] border-2 border-black text-xs text-gray-200 cursor-pointer hover:border-[#FFC759] transition-colors"
                    >
                      <input
                        type="radio"
                        name="reportReason"
                        value={r.key}
                        checked={reportReason === r.key}
                        onChange={() => setReportReason(r.key as CommunityReportReason)}
                        className="text-[#FFC759]"
                      />
                      <span className="font-medium">{r.label}</span>
                    </label>
                  ))}
                </div>

                <div>
                  <label className="block text-[11px] font-headline font-bold text-gray-300 mb-1">Details (Optional)</label>
                  <textarea
                    value={reportDetails}
                    onChange={e => setReportDetails(e.target.value)}
                    placeholder="Provide any context to help the reviewer..."
                    rows={2}
                    className="w-full px-3 py-2 rounded-xl bg-[#141B2D] border-2 border-black text-xs text-white focus:outline-none focus:border-[#FFC759]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReportingPost(null)}
                    className="codedex-btn codedex-btn-dark px-3.5 py-1.5 text-xs font-headline font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="codedex-btn codedex-btn-gold px-4 py-1.5 text-black text-xs font-headline font-black"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* STAGE 7C: MODERATOR DASHBOARD MODAL */}
      <ModeratorDashboardModal
        isOpen={showModeratorDashboard}
        onClose={() => {
          setShowModeratorDashboard(false);
          loadTopicData(selectedTopicId);
        }}
        isTamil={isTamil}
      />
    </div>
  );
};
