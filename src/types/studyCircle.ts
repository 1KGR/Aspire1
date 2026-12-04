/**
 * Stage 7B: Aspire Circles & Co-Learning Community Types
 * 
 * Strict academic co-learning layer:
 * Study Rooms, Topic Circles, Peer Knowledge, and Non-Accusatory Moderation.
 * Zero fake metrics, zero social fluff, zero leaderboards, zero engagement-farming.
 */

export type StudyRoomStatus = 'ACTIVE' | 'COMPLETED';

export interface StudyRoomMember {
  id: string;
  roomId: string;
  userId: string;
  displayName: string;
  avatarUrl?: string;
  joinedAt: string;
  lastSeenAt: string;
  isActive: boolean;
}

export interface StudyRoom {
  id: string;
  title: string;
  examId: string;
  subjectId: string;
  unitId?: string;
  topicId: string;
  topicTitleEn?: string;
  topicTitleTa?: string;
  studyObjective: string;
  durationMinutes: number; // 25, 45, 60
  hostUserId: string;
  hostName: string;
  status: StudyRoomStatus;
  createdAt: string;
  activeMemberCount: number;
  members?: StudyRoomMember[];
  activeSprint?: StudyRoomSprintState;
}

export interface StudyRoomSprintState {
  isActive: boolean;
  status: 'IDLE' | 'RUNNING' | 'PAUSED' | 'COMPLETED';
  durationMinutes: number; // 25 (Pomodoro) or 45
  startedAt?: string;
  endsAt?: string;
  remainingSeconds: number;
  startedByUserId?: string;
  startedByName?: string;
}

export type CommunityPostType =
  | 'QUESTION'
  | 'MNEMONIC'
  | 'EXAM_TRAP'
  | 'EXPLANATION'
  | 'STUDY_NOTE';

export type CommunityProvenance =
  | 'OFFICIAL'
  | 'VERIFIED'
  | 'COMMUNITY'
  | 'AI_GENERATED'
  | 'PENDING_REVIEW';

export interface CommunityReply {
  id: string;
  postId: string;
  authorUserId: string;
  authorName: string;
  content: string;
  isAiExplanation?: boolean;
  status: 'ACTIVE' | 'REPORTED' | 'REMOVED';
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  examId: string;
  subjectId: string;
  unitId?: string;
  topicId: string;
  conceptId?: string;
  topicTitleEn?: string;
  topicTitleTa?: string;
  authorUserId: string;
  authorName: string;
  authorExam: string;
  postType: CommunityPostType;
  provenance: CommunityProvenance;
  title: string;
  content: string;
  whyItHelps?: string;
  status: 'ACTIVE' | 'REPORTED' | 'REMOVED';
  createdAt: string;
  replyCount: number;
  replies?: CommunityReply[];
  usefulCount?: number;
  isUsefulMarked?: boolean;
  verifiedBy?: string;
  verifiedAt?: string;
  verificationNotes?: string;
}

export type CommunityReportReason =
  | 'SPAM'
  | 'HARASSMENT'
  | 'WRONG_ACADEMIC_INFO'
  | 'OFF_TOPIC'
  | 'OTHER';

export interface CommunityReport {
  id: string;
  targetType: 'POST' | 'REPLY' | 'ROOM';
  targetId: string;
  reporterUserId: string;
  reason: CommunityReportReason;
  details?: string;
  status: 'PENDING' | 'REVIEWED' | 'DISMISSED';
  createdAt: string;
}

export interface TopicCircleSummary {
  topicId: string;
  topicTitleEn: string;
  topicTitleTa: string;
  subjectId: string;
  examId: string;
  activeLearnersCount: number;
  activeRoomsCount: number;
  totalPostsCount: number;
}

/**
 * Topic Circle navigation node
 */
export interface TopicCircle {
  id: string;
  topicId: string;
  subjectId: string;
  examId: string;
  nameEn: string;
  nameTa: string;
  subjectNameEn: string;
  subjectNameTa: string;
  badge: string;
  accent: string;
  activeNowCount: number;
  topicFocusEn: string;
  topicFocusTa: string;
  descriptionEn: string;
  descriptionTa: string;
}

// Backward compatibility alias for legacy components during transition
export type StudyCircle = TopicCircle;

/* =========================================================
   STAGE 7C: REAL-TIME STUDY ROOM EVENTS & MODERATION TYPES
   ========================================================= */

export type RoomRealtimeEventType =
  | 'ROOM_MEMBER_JOINED'
  | 'ROOM_MEMBER_LEFT'
  | 'ROOM_MEMBER_PRESENCE_CHANGED'
  | 'ROOM_MESSAGE_CREATED'
  | 'ROOM_COMPLETED'
  | 'ROOM_SPRINT_STARTED'
  | 'ROOM_SPRINT_PAUSED'
  | 'ROOM_SPRINT_COMPLETED';

export interface RoomRealtimeEvent<T = any> {
  type: RoomRealtimeEventType;
  roomId: string;
  timestamp: string;
  data: T;
}

export interface StudyRoomMessage {
  id: string;
  roomId: string;
  userId: string;
  userName: string;
  senderName?: string;
  avatarUrl?: string;
  content: string;
  messageType: 'CHAT' | 'QUESTION' | 'SYSTEM';
  timestamp: string;
}

export interface ModerationQueueItem {
  id: string;
  targetType: 'POST' | 'REPLY' | 'REPORT';
  targetId: string;
  reason: 'WRONG_ACADEMIC_INFO' | 'PENDING_REVIEW' | 'SPAM' | 'HARASSMENT' | 'OFF_TOPIC' | 'OTHER';
  details?: string;
  reporterUserId?: string;
  createdAt: string;
  post?: CommunityPost;
  reply?: CommunityReply;
}

export interface ModerationDecisionRecord {
  id: string;
  moderatorId: string;
  moderatorName: string;
  targetType: 'POST' | 'REPLY' | 'REPORT';
  targetId: string;
  action: 'VERIFY' | 'REJECT' | 'REMOVE';
  reason: string;
  timestamp: string;
}

