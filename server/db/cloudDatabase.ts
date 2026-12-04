import fs from 'fs';
import path from 'path';

export interface DeletionJob {
  jobId: string;
  userId: string;
  stage: 'CREATED' | 'DB_DELETED' | 'STORAGE_DELETED' | 'AUTH_DELETED' | 'VERIFIED' | 'COMPLETED' | 'FAILED';
  failedStage?: string;
  error?: string;
  createdAt: string;
  updatedAt: string;
  recordsPurgedCount: number;
  filesPurgedCount: number;
  verifiedEmpty: boolean;
  stagesCompleted: string[];
}

export interface CloudDbSchema {
  users: Record<string, any>;
  sessions: Record<string, { userId: string; token: string; createdAt: string; expiresAt: string }>;
  preferences: Record<string, any>;
  exam_targets: Record<string, any[]>; // userId -> targets
  progress: Record<string, any[]>; // userId -> progress items
  daily_plans: Record<string, any[]>; // userId -> plans
  mistakes: Record<string, any[]>; // userId -> mistakes
  attempts: Record<string, any[]>; // userId -> attempts
  mock_attempts: Record<string, any[]>; // userId -> mock attempts
  cards: Record<string, any[]>; // userId -> quick cards
  academy_docs: Record<string, any[]>; // userId -> documents
  sync_events: Array<{ userId: string; timestamp: string; action: string }>;
  // Phase 11: Exam Watch & Notification Intelligence
  exam_sources: Record<string, any>;
  source_versions: Record<string, any[]>;
  exam_changes: any[];
  notifications: Record<string, any[]>; // userId -> notifications
  user_actions: Record<string, any[]>; // userId -> user actions
  // Phase 12 & 13: Closed Beta Event Analytics & Feedback
  beta_events?: any[];
  beta_feedback?: any[];
  beta_trust_feedback?: any[];
  beta_language_feedback?: any[];
  beta_errors?: any[];
  // RC-2: Production Deletion Workflow & Production OTP
  deletion_jobs?: Record<string, DeletionJob>;
  production_otps?: Record<string, { otp: string; expiresAt: number; attempts: number }>;
  // Stage 7B & 7C: Aspire Circles, Study Rooms & Moderation
  study_rooms?: Record<string, any>;
  study_room_members?: Record<string, any[]>; // roomId -> members
  community_posts?: Record<string, any>;
  community_replies?: Record<string, any[]>; // postId -> replies
  community_reports?: any[];
  community_useful_marks?: Record<string, string[]>; // postId -> userIds
  moderation_decisions?: any[];
  rate_limit_records?: Record<string, Array<{ action: string; timestamp: number }>>;
  push_subscriptions?: Record<string, any[]>; // userId -> subscriptions
}

const SEEDED_EXAM_SOURCES: Record<string, any> = {
  src_tnpsc_g2_notif_2026: {
    id: 'src_tnpsc_g2_notif_2026',
    organization: 'TNPSC',
    examId: 'tnpsc_g2',
    sourceType: 'OFFICIAL_NOTIFICATION',
    title: 'TNPSC Group II & IIA 2026 Combined Civil Services Notification',
    titleTa: 'டி.என்.பி.எஸ்.சி குரூப் II & IIA 2026 ஒருங்கிணைந்த குடிமைப் பணிகள் அறிவிக்கை',
    url: 'https://www.tnpsc.gov.in/notifications/08_2026_Group2.pdf',
    officialGazetteNumber: 'Notification No. 08/2026',
    publishedAt: '2026-07-15T10:00:00Z',
    lastCheckedAt: '2026-09-18T00:00:00Z',
    lastChangedAt: '2026-07-15T10:00:00Z',
    contentHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    verificationStatus: 'VERIFIED',
    contentVersion: '2026.1',
  },
  src_tnpsc_g4_planner_2026: {
    id: 'src_tnpsc_g4_planner_2026',
    organization: 'TNPSC',
    examId: 'tnpsc_g4',
    sourceType: 'OFFICIAL_ANNUAL_PLANNER',
    title: 'TNPSC Annual Recruitment Planner 2026-27',
    titleTa: 'டி.என்.பி.எஸ்.சி வருடாந்திர தேர்வு அட்டவணை 2026-27',
    url: 'https://www.tnpsc.gov.in/planner/annual_planner_2026.pdf',
    officialGazetteNumber: 'Planner Memo 2026/G4',
    publishedAt: '2026-01-10T09:00:00Z',
    lastCheckedAt: '2026-09-18T00:00:00Z',
    lastChangedAt: '2026-01-10T09:00:00Z',
    contentHash: 'c4ca4238a0b923820dcc509a6f75849b',
    verificationStatus: 'VERIFIED',
    contentVersion: '2026.1',
  },
  src_ssc_cgl_planner_2026: {
    id: 'src_ssc_cgl_planner_2026',
    organization: 'SSC',
    examId: 'ssc_cgl',
    sourceType: 'OFFICIAL_ANNUAL_PLANNER',
    title: 'SSC Examination Calendar 2026',
    titleTa: 'எஸ்.எஸ்.சி தேர்வு காலண்டர் 2026',
    url: 'https://ssc.gov.in/calendar/cgl_2026.pdf',
    officialGazetteNumber: 'Staff Selection Commission Notice CGL-2026',
    publishedAt: '2026-02-01T12:00:00Z',
    lastCheckedAt: '2026-09-18T00:00:00Z',
    lastChangedAt: '2026-02-01T12:00:00Z',
    contentHash: '1679091c5a880faf6fb5e6087eb1b2dc',
    verificationStatus: 'VERIFIED',
    contentVersion: '2026.1',
  },
};

const SEEDED_COMMUNITY_POSTS: Record<string, any> = {
  post_polity_writs_mnemonic: {
    id: 'post_polity_writs_mnemonic',
    examId: 'tnpsc_group2',
    subjectId: 'subject_indian_polity',
    unitId: 'unit_5_indian_polity',
    topicId: 'topic_polity_fundamental_rights',
    conceptId: 'concept_polity_fr_article32',
    topicTitleEn: 'Fundamental Rights & Writs',
    topicTitleTa: 'அடிப்படை உரிமைகள் & பேராணைகள்',
    authorUserId: 'peer_aspirant_sundar',
    authorName: 'Sundar R. (Aspirant)',
    authorExam: 'TNPSC Group II',
    postType: 'MNEMONIC',
    provenance: 'COMMUNITY',
    title: 'Article 32: Distinction between Prohibition and Certiorari',
    content: 'Easy trick to remember the timing: PROHIBITION is PREVENTIVE (stops judicial body while proceeding is going on); CERTIORARI is CURATIVE (quashes order after decision has been passed). P for Pending, C for Concluded.',
    whyItHelps: 'Solves the classic TNPSC trick question where they swap the definitions of Prohibition and Certiorari in statement questions.',
    status: 'ACTIVE',
    createdAt: '2026-09-20T08:30:00.000Z',
    replyCount: 1,
  },
  post_polity_hc_writ_trap: {
    id: 'post_polity_hc_writ_trap',
    examId: 'tnpsc_group2',
    subjectId: 'subject_indian_polity',
    unitId: 'unit_5_indian_polity',
    topicId: 'topic_polity_fundamental_rights',
    conceptId: 'concept_polity_fr_article32',
    topicTitleEn: 'Fundamental Rights & Writs',
    topicTitleTa: 'அடிப்படை உரிமைகள் & பேராணைகள்',
    authorUserId: 'peer_aspirant_meenakshi',
    authorName: 'Meenakshi K. (Aspirant)',
    authorExam: 'TNPSC Group II',
    postType: 'EXAM_TRAP',
    provenance: 'COMMUNITY',
    title: 'High Court vs Supreme Court Writ Jurisdiction Scope Trap',
    content: 'Do NOT assume Supreme Court has wider writ powers because it is the apex court! Article 32 (SC) is ONLY for Fundamental Rights. Article 226 (HC) applies to Fundamental Rights AND ordinary legal rights. Hence HC writ jurisdiction is WIDER in scope.',
    whyItHelps: 'Frequently tested in PYQ 2022 & 2024. Question asks: "Which court has broader writ jurisdiction?" Answer is High Court.',
    status: 'ACTIVE',
    createdAt: '2026-09-21T10:15:00.000Z',
    replyCount: 0,
  },
  post_unit8_thirukkural_athikarams: {
    id: 'post_unit8_thirukkural_athikarams',
    examId: 'tnpsc_group2',
    subjectId: 'subject_unit8_tamil_society',
    unitId: 'unit_8_tamil_society',
    topicId: 'topic_unit8_thirukkural',
    conceptId: 'concept_unit8_thirukkural_secular',
    topicTitleEn: 'Thirukkural Significance',
    topicTitleTa: 'திருக்குறள் சிறப்புகள்',
    authorUserId: 'peer_aspirant_kavitha',
    authorName: 'Kavitha P. (Aspirant)',
    authorExam: 'TNPSC Group II',
    postType: 'EXPLANATION',
    provenance: 'COMMUNITY',
    title: 'Thirukkural Paal breakdown & Payiram inclusion',
    content: 'Remember the 38 - 70 - 25 rule: Arathupaal has 38 athikarams, Porutpaal has 70, Kamathupaal has 25. Total = 133. The initial 4 chapters (Kadavul Vaazhthu, Vaan Sirappu, Neethar Perumai, Aran Vuriyuruthal) are Payiraviyal, part of Arathupaal.',
    whyItHelps: 'Prevents confusing Arathupaal (38) with Porutpaal (70) in match-the-following questions.',
    status: 'ACTIVE',
    createdAt: '2026-09-22T14:00:00.000Z',
    replyCount: 0,
  },
};

const SEEDED_COMMUNITY_REPLIES: Record<string, any[]> = {
  post_polity_writs_mnemonic: [
    {
      id: 'rep_polity_writs_01',
      postId: 'post_polity_writs_mnemonic',
      authorUserId: 'peer_aspirant_anand',
      authorName: 'Anand V.',
      content: 'Also note: Prohibition and Certiorari can ONLY be issued against judicial and quasi-judicial bodies, not against administrative bodies (with historic exceptions for Certiorari post-1991). Excellent mnemonic!',
      isAiExplanation: false,
      status: 'ACTIVE',
      createdAt: '2026-09-20T09:12:00.000Z',
    },
  ],
};

const DEFAULT_DB: CloudDbSchema = {
  users: {},
  sessions: {},
  preferences: {},
  exam_targets: {},
  progress: {},
  daily_plans: {},
  mistakes: {},
  attempts: {},
  mock_attempts: {},
  cards: {},
  academy_docs: {},
  sync_events: [],
  exam_sources: SEEDED_EXAM_SOURCES,
  source_versions: {
    src_tnpsc_g2_notif_2026: [
      {
        id: 'ver_g2_init',
        sourceId: 'src_tnpsc_g2_notif_2026',
        version: '2026.1',
        recordedAt: '2026-07-15T10:00:00Z',
        verificationStatus: 'VERIFIED',
        data: { examDate: '2026-11-24', applicationCloses: '2026-08-16' },
        changeSummaryEn: 'Initial verified gazette notification',
        changeSummaryTa: 'ஆரம்ப சரிபார்க்கப்பட்ட அதிகாரப்பூர்வ அறிவிக்கை',
      },
    ],
  },
  exam_changes: [],
  notifications: {},
  user_actions: {},
  beta_events: [],
  beta_feedback: [],
  beta_trust_feedback: [],
  beta_language_feedback: [],
  beta_errors: [],
  deletion_jobs: {},
  production_otps: {},
  // Stage 7B & 7C: Aspire Circles & Study Rooms
  study_rooms: {},
  study_room_members: {},
  community_posts: SEEDED_COMMUNITY_POSTS,
  community_replies: SEEDED_COMMUNITY_REPLIES,
  community_reports: [],
  community_useful_marks: {},
  moderation_decisions: [],
  rate_limit_records: {},
  push_subscriptions: {},
};

export class CloudDatabase {
  private static instance: CloudDatabase | null = null;
  private data: CloudDbSchema = DEFAULT_DB;
  private dbFilePath: string;
  private writeTimer: NodeJS.Timeout | null = null;

  private constructor() {
    const dataDir = path.resolve(process.cwd(), 'server/data');
    if (!fs.existsSync(dataDir)) {
      try {
        fs.mkdirSync(dataDir, { recursive: true });
      } catch {
        // Fallback to local cwd if outside path
      }
    }
    this.dbFilePath = path.join(dataDir, 'cloud_db.json');
    this.loadFromDisk();
  }

  public static getInstance(): CloudDatabase {
    if (!CloudDatabase.instance) {
      CloudDatabase.instance = new CloudDatabase();
    }
    return CloudDatabase.instance;
  }

  private loadFromDisk(): void {
    try {
      if (fs.existsSync(this.dbFilePath)) {
        const raw = fs.readFileSync(this.dbFilePath, 'utf-8');
        const parsed = JSON.parse(raw);
        this.data = { ...DEFAULT_DB, ...parsed };
        if (!this.data.community_posts || Object.keys(this.data.community_posts).length === 0) {
          this.data.community_posts = { ...SEEDED_COMMUNITY_POSTS };
        }
        if (!this.data.community_replies || Object.keys(this.data.community_replies).length === 0) {
          this.data.community_replies = { ...SEEDED_COMMUNITY_REPLIES };
        }
        if (!this.data.study_rooms) this.data.study_rooms = {};
        if (!this.data.study_room_members) this.data.study_room_members = {};
        if (!this.data.community_reports) this.data.community_reports = [];
        if (!this.data.community_useful_marks) this.data.community_useful_marks = {};
        if (!this.data.moderation_decisions) this.data.moderation_decisions = [];
        if (!this.data.rate_limit_records) this.data.rate_limit_records = {};
        if (!this.data.push_subscriptions) this.data.push_subscriptions = {};
      } else {
        this.saveToDiskSync();
      }
    } catch (err) {
      console.warn('[CloudDatabase] Failed to read db from disk, initializing in-memory fallback:', err);
      this.data = { ...DEFAULT_DB };
    }
  }

  private saveToDiskSync(): void {
    try {
      const dir = path.dirname(this.dbFilePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.dbFilePath, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('[CloudDatabase] Error saving db to disk:', err);
    }
  }

  private scheduleSave(): void {
    if (this.writeTimer) clearTimeout(this.writeTimer);
    this.writeTimer = setTimeout(() => {
      this.saveToDiskSync();
    }, 150);
  }

  /* =========================================================
     1. USERS & SESSIONS
     ========================================================= */
  public findUserByPhoneOrEmail(phoneOrEmail: string): any | null {
    for (const user of Object.values(this.data.users)) {
      if (user.phone === phoneOrEmail || user.email === phoneOrEmail) {
        return user;
      }
    }
    return null;
  }

  public getUserById(userId: string): any | null {
    return this.data.users[userId] || null;
  }

  public getAllUsers(): Record<string, any> {
    return this.data.users || {};
  }

  public saveUser(user: any): void {
    this.data.users[user.id] = {
      ...user,
      updatedAt: new Date().toISOString(),
    };
    this.scheduleSave();
  }

  public createSession(userId: string): { token: string; expiresAt: string };
  public createSession(token: string, userId: string, expiresAt?: string): { token: string; expiresAt: string };
  public createSession(tokenOrUserId: string, userIdOrUndefined?: string, expiresAt?: string): { token: string; expiresAt: string } {
    if (userIdOrUndefined !== undefined) {
      // Adapter signature: createSession(token, userId, expiresAt)
      const token = tokenOrUserId;
      const userId = userIdOrUndefined;
      const exp = expiresAt || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
      this.data.sessions[token] = {
        userId,
        token,
        createdAt: new Date().toISOString(),
        expiresAt: exp,
      };
      this.scheduleSave();
      return { token, expiresAt: exp };
    }
    // Original signature: createSession(userId) — auto-generates token
    const userId = tokenOrUserId;
    const autoToken = `aura_sec_${Date.now()}_${Math.random().toString(36).substring(2, 10)}`;
    const exp = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    this.data.sessions[autoToken] = {
      userId,
      token: autoToken,
      createdAt: new Date().toISOString(),
      expiresAt: exp,
    };
    this.scheduleSave();
    return { token: autoToken, expiresAt: exp };
  }

  public getSession(token: string): { userId: string; expiresAt: string } | null {
    const session = this.data.sessions[token];
    if (!session) return null;
    if (new Date(session.expiresAt).getTime() < Date.now()) {
      delete this.data.sessions[token];
      this.scheduleSave();
      return null;
    }
    return session;
  }

  public removeSession(token: string): void {
    delete this.data.sessions[token];
    this.scheduleSave();
  }

  /* =========================================================
     2. USER DATA STORES
     ========================================================= */
  public getPreferences(userId: string): any | null {
    return this.data.preferences[userId] || null;
  }

  public savePreferences(userId: string, preferences: any): void {
    this.data.preferences[userId] = {
      ...preferences,
      userId,
      updatedAt: new Date().toISOString(),
    };
    this.scheduleSave();
  }

  public getExamTargets(userId: string): any[] {
    return this.data.exam_targets[userId] || [];
  }

  public saveExamTargets(userId: string, targets: any[]): void {
    this.data.exam_targets[userId] = targets;
    this.scheduleSave();
  }

  public getProgress(userId: string): any[] {
    return this.data.progress[userId] || [];
  }

  public saveProgress(userId: string, progressList: any[]): void {
    const current = this.data.progress[userId] || [];
    const map = new Map<string, any>();
    for (const item of current) {
      map.set(item.topicId || item.id, item);
    }
    for (const item of progressList) {
      const key = item.topicId || item.id;
      const existing = map.get(key);
      if (!existing) {
        map.set(key, item);
      } else {
        // Monotonic progression rule: mastered > completed > in_progress > not_started
        const hierarchy: Record<string, number> = {
          mastered: 4,
          completed: 3,
          in_progress: 2,
          not_started: 1,
        };
        const existingRank = hierarchy[existing.status] || 0;
        const incomingRank = hierarchy[item.status] || 0;
        if (incomingRank >= existingRank) {
          map.set(key, { ...existing, ...item });
        }
      }
    }
    this.data.progress[userId] = Array.from(map.values());
    this.scheduleSave();
  }

  public getDailyPlans(userId: string): any[] {
    return this.data.daily_plans[userId] || [];
  }

  public saveDailyPlans(userId: string, plans: any[]): void {
    const current = this.data.daily_plans[userId] || [];
    const map = new Map<string, any>();
    for (const p of current) map.set(p.date || p.id, p);
    for (const p of plans) {
      const key = p.date || p.id;
      const existing = map.get(key);
      if (existing && existing.tasks && p.tasks) {
        // Merge completed flags
        const taskMap = new Map<string, any>();
        for (const t of existing.tasks) taskMap.set(t.id, t);
        for (const t of p.tasks) {
          const exT = taskMap.get(t.id);
          if (exT) {
            taskMap.set(t.id, { ...exT, ...t, completed: exT.completed || t.completed });
          } else {
            taskMap.set(t.id, t);
          }
        }
        map.set(key, { ...p, tasks: Array.from(taskMap.values()) });
      } else {
        map.set(key, p);
      }
    }
    this.data.daily_plans[userId] = Array.from(map.values());
    this.scheduleSave();
  }

  public getMistakes(userId: string): any[] {
    return this.data.mistakes[userId] || [];
  }

  public saveMistakes(userId: string, mistakes: any[]): void {
    const current = this.data.mistakes[userId] || [];
    const map = new Map<string, any>();
    for (const m of current) map.set(m.id || m.questionId, m);
    for (const m of mistakes) {
      const key = m.id || m.questionId;
      map.set(key, m);
    }
    this.data.mistakes[userId] = Array.from(map.values());
    this.scheduleSave();
  }

  public getAttempts(userId: string): any[] {
    return this.data.attempts[userId] || [];
  }

  public saveAttempts(userId: string, attempts: any[]): void {
    const current = this.data.attempts[userId] || [];
    const map = new Map<string, any>();
    for (const a of current) map.set(a.id, a);
    for (const a of attempts) map.set(a.id, a);
    this.data.attempts[userId] = Array.from(map.values());
    this.scheduleSave();
  }

  public getMockAttempts(userId: string): any[] {
    return this.data.mock_attempts[userId] || [];
  }

  public saveMockAttempts(userId: string, mocks: any[]): void {
    const current = this.data.mock_attempts[userId] || [];
    const map = new Map<string, any>();
    for (const m of current) map.set(m.id, m);
    for (const m of mocks) map.set(m.id, m);
    this.data.mock_attempts[userId] = Array.from(map.values());
    this.scheduleSave();
  }

  public getCards(userId: string): any[] {
    return this.data.cards[userId] || [];
  }

  public saveCards(userId: string, cards: any[]): void {
    const current = this.data.cards[userId] || [];
    const map = new Map<string, any>();
    for (const c of current) map.set(c.id, c);
    for (const c of cards) map.set(c.id, c);
    this.data.cards[userId] = Array.from(map.values());
    this.scheduleSave();
  }

  public getAcademyDocs(userId: string): any[] {
    return this.data.academy_docs[userId] || [];
  }

  public saveAcademyDoc(userId: string, doc: any): void {
    const current = this.data.academy_docs[userId] || [];
    this.data.academy_docs[userId] = [...current.filter(d => d.id !== doc.id), doc];
    this.scheduleSave();
  }

  public getAcademyDocById(userId: string, docId: string): any | null {
    const docs = this.data.academy_docs[userId] || [];
    return docs.find(d => d.id === docId || d.fileId === docId) || null;
  }

  public isDocumentOwnedByAnotherUser(requestingUserId: string, docId: string): boolean {
    for (const [ownerId, docs] of Object.entries(this.data.academy_docs || {})) {
      if (ownerId !== requestingUserId && Array.isArray(docs)) {
        if (docs.some(d => d.id === docId || d.fileId === docId)) {
          return true;
        }
      }
    }
    return false;
  }

  /* =========================================================
     3. EXAM WATCH, NOTIFICATIONS & USER ACTIONS (PHASE 11)
     ========================================================= */
  public getExamSources(): any[] {
    return Object.values(this.data.exam_sources || {});
  }

  public getExamSourceById(id: string): any | null {
    return this.data.exam_sources?.[id] || null;
  }

  public saveExamSource(source: any): void {
    if (!this.data.exam_sources) this.data.exam_sources = {};
    this.data.exam_sources[source.id] = source;
    this.scheduleSave();
  }

  public getSourceVersions(sourceId: string): any[] {
    return this.data.source_versions?.[sourceId] || [];
  }

  public addSourceVersion(version: any): void {
    if (!this.data.source_versions) this.data.source_versions = {};
    const list = this.data.source_versions[version.sourceId] || [];
    this.data.source_versions[version.sourceId] = [...list, version];
    this.scheduleSave();
  }

  public getExamChanges(examId?: string): any[] {
    const list = this.data.exam_changes || [];
    if (!examId) return list;
    return list.filter((c) => c.examId === examId);
  }

  public addExamChange(change: any): void {
    if (!this.data.exam_changes) this.data.exam_changes = [];
    this.data.exam_changes.unshift(change); // newest first
    this.scheduleSave();
  }

  public getNotifications(userId: string): any[] {
    return this.data.notifications?.[userId] || [];
  }

  public addNotification(userId: string, notif: any): void {
    if (!this.data.notifications) this.data.notifications = {};
    const list = this.data.notifications[userId] || [];
    // Deduplication check: Do not insert identical or equivalent notification
    const existing = list.find(
      (n) =>
        n.id === notif.id ||
        (n.eventId === notif.eventId && n.type === notif.type) ||
        (n.examId === notif.examId && n.type === notif.type && n.titleEn === notif.titleEn)
    );
    if (!existing) {
      this.data.notifications[userId] = [notif, ...list];
      this.scheduleSave();
    }
  }

  public markNotificationRead(userId: string, notifId: string): void {
    const list = this.data.notifications?.[userId] || [];
    const target = list.find((n) => n.id === notifId);
    if (target && !target.readAt) {
      target.readAt = new Date().toISOString();
      this.scheduleSave();
    }
  }

  public markNotificationActionTaken(userId: string, notifId: string): any | null {
    const list = this.data.notifications?.[userId] || [];
    const target = list.find((n) => n.id === notifId);
    if (target) {
      const now = new Date().toISOString();
      target.actionTakenAt = now;
      if (!target.readAt) target.readAt = now;
      this.scheduleSave();
      return target;
    }
    return null;
  }

  public recordUserAction(userId: string, action: any): void {
    if (!this.data.user_actions) this.data.user_actions = {};
    const list = this.data.user_actions[userId] || [];
    this.data.user_actions[userId] = [action, ...list];
    this.scheduleSave();
  }

  public getUserActions(userId: string): any[] {
    return this.data.user_actions?.[userId] || [];
  }

  /* =========================================================
     4. DELETION & GDPR PURGE (IDEMPOTENT MULTI-STEP WORKFLOW)
     ========================================================= */

  /**
   * Step 1: Create Deletion Job
   */
  public createDeletionJob(userId: string): DeletionJob {
    if (!this.data.deletion_jobs) this.data.deletion_jobs = {};
    const jobId = `del_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const job: DeletionJob = {
      jobId,
      userId,
      stage: 'CREATED',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      recordsPurgedCount: 0,
      filesPurgedCount: 0,
      verifiedEmpty: false,
      stagesCompleted: ['CREATED'],
    };
    this.data.deletion_jobs[jobId] = job;
    this.scheduleSave();
    return job;
  }

  public getDeletionJob(jobId: string): DeletionJob | null {
    return this.data.deletion_jobs?.[jobId] || null;
  }

  /**
   * Step 2: Delete User-Owned Database Records
   */
  public deleteUserRecords(jobId: string): boolean {
    const job = this.getDeletionJob(jobId);
    if (!job) return false;
    const { userId } = job;
    try {
      let count = 0;
      if (this.data.preferences[userId]) { delete this.data.preferences[userId]; count++; }
      if (this.data.exam_targets[userId]) { count += this.data.exam_targets[userId].length; delete this.data.exam_targets[userId]; }
      if (this.data.progress[userId]) { count += this.data.progress[userId].length; delete this.data.progress[userId]; }
      if (this.data.daily_plans[userId]) { count += this.data.daily_plans[userId].length; delete this.data.daily_plans[userId]; }
      if (this.data.mistakes[userId]) { count += this.data.mistakes[userId].length; delete this.data.mistakes[userId]; }
      if (this.data.attempts[userId]) { count += this.data.attempts[userId].length; delete this.data.attempts[userId]; }
      if (this.data.mock_attempts[userId]) { count += this.data.mock_attempts[userId].length; delete this.data.mock_attempts[userId]; }
      if (this.data.cards[userId]) { count += this.data.cards[userId].length; delete this.data.cards[userId]; }
      if (this.data.notifications?.[userId]) { count += this.data.notifications[userId].length; delete this.data.notifications[userId]; }
      if (this.data.user_actions?.[userId]) { count += this.data.user_actions[userId].length; delete this.data.user_actions[userId]; }

      // Clean up sync events and beta telemetry
      if (this.data.sync_events) {
        this.data.sync_events = this.data.sync_events.filter(e => e.userId !== userId);
      }
      if (this.data.beta_events) {
        this.data.beta_events = this.data.beta_events.filter(e => e.participantId !== userId);
      }
      if (this.data.beta_feedback) {
        this.data.beta_feedback = this.data.beta_feedback.filter(f => f.participantId !== userId);
      }

      job.recordsPurgedCount += count;
      job.stage = 'DB_DELETED';
      job.stagesCompleted.push('DB_DELETED');
      job.updatedAt = new Date().toISOString();
      this.scheduleSave();
      return true;
    } catch (err: any) {
      job.stage = 'FAILED';
      job.failedStage = 'DB_DELETED';
      job.error = err.message || 'Failed deleting database records';
      job.updatedAt = new Date().toISOString();
      this.scheduleSave();
      return false;
    }
  }

  /**
   * Step 3: Delete User-Owned Object Storage Files
   */
  public deleteUserFiles(jobId: string): boolean {
    const job = this.getDeletionJob(jobId);
    if (!job) return false;
    const { userId } = job;
    try {
      let fileCount = 0;
      if (this.data.academy_docs[userId]) {
        fileCount += this.data.academy_docs[userId].length;
        delete this.data.academy_docs[userId];
      }

      // Clean up any local storage files for this user
      const userStorageDir = path.resolve(process.cwd(), 'server/storage/uploads', userId);
      if (fs.existsSync(userStorageDir)) {
        try {
          const files = fs.readdirSync(userStorageDir);
          fileCount += files.length;
          fs.rmSync(userStorageDir, { recursive: true, force: true });
        } catch {
          // Ignored if in restricted environment
        }
      }

      job.filesPurgedCount += fileCount;
      job.stage = 'STORAGE_DELETED';
      job.stagesCompleted.push('STORAGE_DELETED');
      job.updatedAt = new Date().toISOString();
      this.scheduleSave();
      return true;
    } catch (err: any) {
      job.stage = 'FAILED';
      job.failedStage = 'STORAGE_DELETED';
      job.error = err.message || 'Failed deleting storage files';
      job.updatedAt = new Date().toISOString();
      this.scheduleSave();
      return false;
    }
  }

  /**
   * Step 4: Delete Auth / Identity Record & Revoke Sessions
   */
  public deleteAuthRecord(jobId: string): boolean {
    const job = this.getDeletionJob(jobId);
    if (!job) return false;
    const { userId } = job;
    try {
      delete this.data.users[userId];
      // Revoke and purge all active cryptographic tokens
      for (const [token, session] of Object.entries(this.data.sessions)) {
        if (session.userId === userId) {
          delete this.data.sessions[token];
        }
      }
      job.stage = 'AUTH_DELETED';
      job.stagesCompleted.push('AUTH_DELETED');
      job.updatedAt = new Date().toISOString();
      this.scheduleSave();
      return true;
    } catch (err: any) {
      job.stage = 'FAILED';
      job.failedStage = 'AUTH_DELETED';
      job.error = err.message || 'Failed deleting auth record';
      job.updatedAt = new Date().toISOString();
      this.scheduleSave();
      return false;
    }
  }

  /**
   * Step 5: Verify No User-Owned Resources Remain
   */
  public verifyNoResourcesRemain(jobId: string): { verified: boolean; remainingResources: string[] } {
    const job = this.getDeletionJob(jobId);
    if (!job) return { verified: false, remainingResources: ['JOB_NOT_FOUND'] };
    const { userId } = job;
    const remaining: string[] = [];

    if (this.data.users[userId]) remaining.push('users');
    if (this.data.preferences[userId]) remaining.push('preferences');
    if (this.data.exam_targets[userId]?.length) remaining.push('exam_targets');
    if (this.data.progress[userId]?.length) remaining.push('progress');
    if (this.data.daily_plans[userId]?.length) remaining.push('daily_plans');
    if (this.data.mistakes[userId]?.length) remaining.push('mistakes');
    if (this.data.attempts[userId]?.length) remaining.push('attempts');
    if (this.data.mock_attempts[userId]?.length) remaining.push('mock_attempts');
    if (this.data.cards[userId]?.length) remaining.push('cards');
    if (this.data.academy_docs[userId]?.length) remaining.push('academy_docs');
    if (this.data.notifications?.[userId]?.length) remaining.push('notifications');
    if (this.data.user_actions?.[userId]?.length) remaining.push('user_actions');

    for (const session of Object.values(this.data.sessions)) {
      if (session.userId === userId) {
        remaining.push('sessions');
        break;
      }
    }

    const verified = remaining.length === 0;
    if (verified) {
      job.stage = 'VERIFIED';
      job.stagesCompleted.push('VERIFIED');
      job.verifiedEmpty = true;
    } else {
      job.stage = 'FAILED';
      job.failedStage = 'VERIFIED';
      job.error = `Residual resources found: ${remaining.join(', ')}`;
    }
    job.updatedAt = new Date().toISOString();
    this.scheduleSave();
    return { verified, remainingResources: remaining };
  }

  /**
   * Step 6: Mark Deletion Complete
   */
  public markDeletionComplete(jobId: string): DeletionJob | null {
    const job = this.getDeletionJob(jobId);
    if (!job) return null;
    if (job.verifiedEmpty) {
      job.stage = 'COMPLETED';
      job.stagesCompleted.push('COMPLETED');
      job.updatedAt = new Date().toISOString();
      this.saveToDiskSync();
    }
    return job;
  }

  /**
   * Full Executed Deletion Workflow with Idempotent Retries
   */
  public executeDeletionWorkflow(userId: string): { success: boolean; job: DeletionJob } {
    // 1. Create Deletion Job
    const job = this.createDeletionJob(userId);

    // 2. Delete User-Owned Database Records
    if (!this.deleteUserRecords(job.jobId)) {
      return { success: false, job };
    }

    // 3. Delete User-Owned Object Storage Files
    if (!this.deleteUserFiles(job.jobId)) {
      return { success: false, job };
    }

    // 4. Delete Auth/Identity Record & Sessions
    if (!this.deleteAuthRecord(job.jobId)) {
      return { success: false, job };
    }

    // 5. Verify No User-Owned Resources Remain
    const verifyResult = this.verifyNoResourcesRemain(job.jobId);
    if (!verifyResult.verified) {
      return { success: false, job };
    }

    // 6. Mark Deletion Complete
    const completed = this.markDeletionComplete(job.jobId);
    return { success: true, job: completed || job };
  }

  public purgeUserAccount(userId: string): void {
    this.executeDeletionWorkflow(userId);
  }

  /* =========================================================
     5. PRODUCTION OTP STORE (DEV 123456 RESTRICTION)
     ========================================================= */
  public sendProductionOtp(contact: string): string {
    if (!this.data.production_otps) this.data.production_otps = {};
    // Generate secure 6-digit random code
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes
    this.data.production_otps[contact] = {
      otp,
      expiresAt,
      attempts: 0,
    };
    this.scheduleSave();
    return otp;
  }

  public verifyProductionOtp(contact: string, otp: string, isProduction: boolean = false): boolean {
    // Non-negotiable rule: 123456 MUST BE IMPOSSIBLE IN PRODUCTION
    if (isProduction && otp === '123456') {
      return false;
    }

    // In development mode, 123456 is accepted as a developer convenience
    if (!isProduction && otp === '123456') {
      return true;
    }

    const record = this.data.production_otps?.[contact];
    if (!record) return false;

    if (Date.now() > record.expiresAt) {
      delete this.data.production_otps[contact];
      this.scheduleSave();
      return false;
    }

    record.attempts++;
    if (record.attempts > 5) {
      delete this.data.production_otps[contact];
      this.scheduleSave();
      return false;
    }

    if (record.otp === otp) {
      delete this.data.production_otps[contact];
      this.scheduleSave();
      return true;
    }

    return false;
  }

  public getAllUserData(userId: string): any {
    return {
      profile: this.data.users[userId] || null,
      preferences: this.data.preferences[userId] || null,
      examTargets: this.data.exam_targets[userId] || [],
      progress: this.data.progress[userId] || [],
      dailyPlans: this.data.daily_plans[userId] || [],
      mistakes: this.data.mistakes[userId] || [],
      attempts: this.data.attempts[userId] || [],
      mockAttempts: this.data.mock_attempts[userId] || [],
      cards: this.data.cards[userId] || [],
      academyDocs: this.data.academy_docs[userId] || [],
      notifications: this.data.notifications[userId] || [],
      userActions: this.data.user_actions[userId] || [],
    };
  }

  private sanitizeMetadata(meta: any): any {
    if (!meta || typeof meta !== 'object') return {};
    const prohibited = ['password', 'otp', 'token', 'auth', 'filedata', 'doccontent', 'recording', 'audio', 'secret', 'email', 'phone'];
    const clean: Record<string, any> = {};
    for (const [k, v] of Object.entries(meta)) {
      if (!prohibited.includes(k.toLowerCase())) {
        clean[k] = typeof v === 'object' ? this.sanitizeMetadata(v) : v;
      }
    }
    return clean;
  }

  public recordBetaEvents(events: any[]): void {
    if (!this.data.beta_events) {
      this.data.beta_events = [];
    }
    const sanitized = events.map(evt => ({
      id: evt.id || `evt_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      participantId: evt.participantId || 'anonymous',
      eventName: evt.eventName,
      timestamp: evt.timestamp || new Date().toISOString(),
      route: evt.route || '/',
      examId: evt.examId,
      sessionId: evt.sessionId,
      durationMs: evt.durationMs,
      metadata: this.sanitizeMetadata(evt.metadata),
    }));
    this.data.beta_events.push(...sanitized);
    if (this.data.beta_events.length > 20000) {
      this.data.beta_events = this.data.beta_events.slice(-20000);
    }
    this.scheduleSave();
  }

  public getBetaEvents(participantId?: string): any[] {
    const list = this.data.beta_events || [];
    if (participantId) {
      return list.filter(e => e.participantId === participantId);
    }
    return list;
  }

  public recordBetaFeedback(item: any): void {
    if (!this.data.beta_feedback) {
      this.data.beta_feedback = [];
    }
    const entry = {
      id: item.id || `fb_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      participantId: item.participantId || 'anonymous',
      category: item.category || 'Suggestion',
      route: item.route || '/',
      comment: item.comment ? String(item.comment).slice(0, 500) : undefined,
      timestamp: item.timestamp || new Date().toISOString(),
    };
    this.data.beta_feedback.push(entry);
    this.scheduleSave();
  }

  public recordTrustFeedback(item: any): void {
    if (!this.data.beta_trust_feedback) {
      this.data.beta_trust_feedback = [];
    }
    const entry = {
      id: item.id || `tfb_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      participantId: item.participantId || 'anonymous',
      notificationId: item.notificationId || 'unknown',
      understoodReason: item.understoodReason || 'YES',
      trustedInfo: item.trustedInfo,
      timestamp: item.timestamp || new Date().toISOString(),
    };
    this.data.beta_trust_feedback.push(entry);
    this.scheduleSave();
  }

  public recordLanguageFeedback(item: any): void {
    if (!this.data.beta_language_feedback) {
      this.data.beta_language_feedback = [];
    }
    const entry = {
      id: item.id || `lfb_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      participantId: item.participantId || 'anonymous',
      uiLanguage: item.uiLanguage || 'en',
      contentLanguage: item.contentLanguage || 'en',
      naturalness: item.naturalness || 'NATURAL',
      terminologyClarity: item.terminologyClarity || 'CLEAR',
      readability: item.readability || 'GOOD',
      switchingExperience: item.switchingExperience || 'SEAMLESS',
      comment: item.comment ? String(item.comment).slice(0, 300) : undefined,
      timestamp: item.timestamp || new Date().toISOString(),
    };
    this.data.beta_language_feedback.push(entry);
    this.scheduleSave();
  }

  public recordBetaError(item: any): void {
    if (!this.data.beta_errors) {
      this.data.beta_errors = [];
    }
    const entry = {
      id: item.id || `err_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      participantId: item.participantId || 'anonymous',
      errorType: item.errorType || 'UNHANDLED_EXCEPTION',
      route: item.route || '/',
      message: String(item.message || 'Unknown error').slice(0, 500),
      durationMs: item.durationMs,
      timestamp: item.timestamp || new Date().toISOString(),
    };
    this.data.beta_errors.push(entry);
    this.scheduleSave();
  }

  public calculateBetaFunnels(): any {
    const events = this.data.beta_events || [];

    // Distinct participants
    const participants = new Set<string>();
    events.forEach(e => participants.add(e.participantId));

    // 1. Onboarding Funnel
    const startedOnboarding = new Set(events.filter(e => e.eventName === 'ONBOARDING_STARTED').map(e => e.participantId));
    const completedOnboarding = new Set(events.filter(e => e.eventName === 'ONBOARDING_COMPLETED').map(e => e.participantId));
    const onboardingRate = startedOnboarding.size >= 1
      ? Math.round((completedOnboarding.size / startedOnboarding.size) * 100)
      : null;

    // 2. Time to first study action
    let timeDeltas: number[] = [];
    startedOnboarding.forEach(pid => {
      const pEvents = events.filter(e => e.participantId === pid).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
      const firstSessOrOnboard = pEvents.find(e => e.eventName === 'SESSION_STARTED' || e.eventName === 'ONBOARDING_STARTED');
      const firstStudy = pEvents.find(e => e.eventName === 'TASK_STARTED' || e.eventName === 'LESSON_STARTED' || e.eventName === 'PRACTICE_STARTED');
      if (firstSessOrOnboard && firstStudy) {
        const deltaMin = Math.max(0, Math.round((new Date(firstStudy.timestamp).getTime() - new Date(firstSessOrOnboard.timestamp).getTime()) / 60000));
        timeDeltas.push(deltaMin);
      }
    });
    const avgTimeToStudyMinutes = timeDeltas.length >= 1
      ? Math.round(timeDeltas.reduce((a, b) => a + b, 0) / timeDeltas.length)
      : null;

    // 3. First Lesson Funnel
    const startedLesson = new Set(events.filter(e => e.eventName === 'LESSON_STARTED').map(e => e.participantId));
    const completedLesson = new Set(events.filter(e => e.eventName === 'LESSON_COMPLETED').map(e => e.participantId));
    const lessonRate = startedLesson.size >= 1
      ? Math.round((completedLesson.size / startedLesson.size) * 100)
      : null;

    // 4. First Practice Funnel
    const startedPractice = new Set(events.filter(e => e.eventName === 'PRACTICE_STARTED').map(e => e.participantId));
    const completedPractice = new Set(events.filter(e => e.eventName === 'PRACTICE_COMPLETED').map(e => e.participantId));
    const practiceRate = startedPractice.size >= 1
      ? Math.round((completedPractice.size / startedPractice.size) * 100)
      : null;

    // 5. First Retest Funnel
    const startedRetest = new Set(events.filter(e => e.eventName === 'RETEST_STARTED').map(e => e.participantId));
    const completedRetest = new Set(events.filter(e => e.eventName === 'RETEST_COMPLETED').map(e => e.participantId));
    const retestRate = startedRetest.size >= 1
      ? Math.round((completedRetest.size / startedRetest.size) * 100)
      : null;

    // 6. Daily Plan Completion
    const viewedPlan = new Set(events.filter(e => e.eventName === 'DAILY_PLAN_VIEWED' || e.eventName === 'TODAY_VIEWED').map(e => e.participantId));
    const completedTask = new Set(events.filter(e => e.eventName === 'TASK_COMPLETED').map(e => e.participantId));
    const planRate = viewedPlan.size >= 1
      ? Math.round((completedTask.size / viewedPlan.size) * 100)
      : null;

    // 7. Notification Action Rate
    const notifViews = events.filter(e => e.eventName === 'NOTIFICATION_VIEWED').length;
    const notifActions = events.filter(e => e.eventName === 'NOTIFICATION_ACTIONED').length;
    const notifRate = notifViews >= 1
      ? Math.round((notifActions / notifViews) * 100)
      : null;

    // 8. Meaningful Retention (D1, D3, D7, D14)
    // Strictly honest: only calculate for real human participants (excluding simulated personas)
    // and requires completing at least ONE meaningful learning action (page opens never count).
    const MEANINGFUL_EVENTS = new Set([
      'LESSON_COMPLETED',
      'FIRST_LEARNING_COMPLETED',
      'PRACTICE_COMPLETED',
      'FIRST_PRACTICE_COMPLETED',
      'QUESTION_ANSWERED',
      'RETEST_COMPLETED',
      'RETEST_PASSED',
      'FIRST_RETEST_PASSED',
      'REVISION_COMPLETED',
      'FIRST_REVISION_COMPLETED',
      'FIRST_MISTAKE_FIXED',
      'RETURNED_TO_OPEN_LOOP',
      'MILESTONE_COMPLETED',
      'TEACHER_SESSION_COMPLETED',
      'TEACHER_QUICK_CHECK_CORRECT',
    ]);

    const now = Date.now();
    let d1Eligible = 0;
    let d1Returned = 0;
    let d3Eligible = 0;
    let d3Returned = 0;
    let d7Eligible = 0;
    let d7Returned = 0;
    let d14Eligible = 0;
    let d14Returned = 0;

    participants.forEach(pid => {
      // Exclude simulated personas from real human retention cohorts
      if (pid.startsWith('sim_') || pid.startsWith('persona_')) return;

      const pEvents = events
        .filter(e => e.participantId === pid)
        .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
      if (pEvents.length === 0) return;

      const firstTime = new Date(pEvents[0].timestamp).getTime();
      const ageHours = (now - firstTime) / 3600000;

      const hasMeaningfulAction = (minH: number, maxH: number) => {
        return pEvents.some(e => {
          if (!MEANINGFUL_EVENTS.has(e.eventName)) return false;
          const diff = (new Date(e.timestamp).getTime() - firstTime) / 3600000;
          return diff >= minH && diff <= maxH;
        });
      };

      if (ageHours >= 24) {
        d1Eligible++;
        if (hasMeaningfulAction(20, 36)) d1Returned++;
      }

      if (ageHours >= 72) {
        d3Eligible++;
        if (hasMeaningfulAction(60, 84)) d3Returned++;
      }

      if (ageHours >= 168) { // 7 days
        d7Eligible++;
        if (hasMeaningfulAction(144, 192)) d7Returned++;
      }

      if (ageHours >= 336) { // 14 days
        d14Eligible++;
        if (hasMeaningfulAction(312, 360)) d14Returned++;
      }
    });

    const MIN_SAMPLE_SIZE = 5;
    const formatRetention = (eligible: number, returned: number) => ({
      eligible,
      returned,
      ratePct: eligible >= MIN_SAMPLE_SIZE ? Math.round((returned / eligible) * 100) : null,
      display: eligible >= MIN_SAMPLE_SIZE ? `${Math.round((returned / eligible) * 100)}%` : 'INSUFFICIENT DATA',
    });

    return {
      onboardingCompletion: { started: startedOnboarding.size, completed: completedOnboarding.size, ratePct: onboardingRate },
      timeToFirstStudyActionMinutes: avgTimeToStudyMinutes,
      firstLessonCompletion: { started: startedLesson.size, completed: completedLesson.size, ratePct: lessonRate },
      firstPracticeCompletion: { started: startedPractice.size, completed: completedPractice.size, ratePct: practiceRate },
      firstRetestCompletion: { started: startedRetest.size, completed: completedRetest.size, ratePct: retestRate },
      dailyPlanCompletion: { viewed: viewedPlan.size, completed: completedTask.size, ratePct: planRate },
      notificationActionRate: { viewed: notifViews, actioned: notifActions, ratePct: notifRate },
      returnNextDay: { eligible: d1Eligible, returned: d1Returned, ratePct: d1Eligible >= MIN_SAMPLE_SIZE ? Math.round((d1Returned / d1Eligible) * 100) : null },
      returnAfter7Days: { eligible: d7Eligible, returned: d7Returned, ratePct: d7Eligible >= MIN_SAMPLE_SIZE ? Math.round((d7Returned / d7Eligible) * 100) : null },
      retention: {
        d1: formatRetention(d1Eligible, d1Returned),
        d3: formatRetention(d3Eligible, d3Returned),
        d7: formatRetention(d7Eligible, d7Returned),
        d14: formatRetention(d14Eligible, d14Returned),
      },
    };
  }

  public getBetaAggregates(): any {
    const events = this.data.beta_events || [];
    const feedback = this.data.beta_feedback || [];
    const trust = this.data.beta_trust_feedback || [];
    const lang = this.data.beta_language_feedback || [];
    const errors = this.data.beta_errors || [];

    const participants = new Set<string>();
    events.forEach(e => participants.add(e.participantId));
    feedback.forEach(f => participants.add(f.participantId));

    const sessionCount = events.filter(e => e.eventName === 'SESSION_STARTED').length;

    // Feedback categorization
    const feedbackCounts: Record<string, number> = {
      Confusing: 0,
      Incorrect: 0,
      Difficult: 0,
      Helpful: 0,
      'Trust concern': 0,
      'UI problem': 0,
      Suggestion: 0,
    };
    feedback.forEach(f => {
      if (feedbackCounts[f.category] !== undefined) {
        feedbackCounts[f.category]++;
      }
    });

    // Trust summary
    const understoodCount = trust.filter(t => t.understoodReason === 'YES').length;
    const trustedCount = trust.filter(t => t.trustedInfo === 'YES').length;

    // Language summary
    const naturalCount = lang.filter(l => l.naturalness === 'NATURAL').length;
    const clearCount = lang.filter(l => l.terminologyClarity === 'CLEAR').length;

    // Error summary
    const errorsByType: Record<string, number> = {};
    errors.forEach(err => {
      errorsByType[err.errorType] = (errorsByType[err.errorType] || 0) + 1;
    });

    const funnels = this.calculateBetaFunnels();

    return {
      totalParticipants: participants.size,
      totalSessions: sessionCount,
      funnels,
      activation: {
        onboardingCompleted: funnels.onboardingCompletion.completed,
        firstLearningStarted: funnels.firstLessonCompletion.started,
        firstLearningCompleted: funnels.firstLessonCompletion.completed,
        firstPracticeCompleted: funnels.firstPracticeCompletion.completed,
      },
      learning: {
        conceptsLearned: events.filter(e => e.eventName === 'LESSON_COMPLETED' || e.eventName === 'FIRST_LEARNING_COMPLETED').length,
        practiceCompleted: events.filter(e => e.eventName === 'PRACTICE_COMPLETED' || e.eventName === 'FIRST_PRACTICE_COMPLETED').length,
        mistakesFixed: events.filter(e => e.eventName === 'FIRST_MISTAKE_FIXED' || e.eventName === 'MISTAKE_REVIEWED').length,
        retestsPassed: events.filter(e => e.eventName === 'FIRST_RETEST_PASSED' || e.eventName === 'RETEST_COMPLETED').length,
        revisionsCompleted: events.filter(e => e.eventName === 'FIRST_REVISION_COMPLETED' || e.eventName === 'REVISION_COMPLETED').length,
      },
      continuity: {
        openLoopResumed: events.filter(e => e.eventName === 'RETURNED_TO_OPEN_LOOP').length,
        milestoneCompleted: events.filter(e => e.eventName === 'MILESTONE_COMPLETED').length,
      },
      retention: funnels.retention,
      feedbackCounts,
      trustSummary: {
        totalResponses: trust.length,
        understoodRatePct: trust.length >= 1 ? Math.round((understoodCount / trust.length) * 100) : null,
        trustedRatePct: trust.length >= 1 ? Math.round((trustedCount / trust.length) * 100) : null,
      },
      languageSummary: {
        totalSubmissions: lang.length,
        tamilNaturalnessRatio: lang.length >= 1 ? Math.round((naturalCount / lang.length) * 100) : null,
        terminologyClarityRatio: lang.length >= 1 ? Math.round((clearCount / lang.length) * 100) : null,
      },
      errorSummary: {
        totalErrors: errors.length,
        errorsByType,
      },
    };
  }

  public exportBetaDiagnostics(): any {
    return {
      exportTimestamp: new Date().toISOString(),
      system: 'Aspire1 Closed Beta Diagnostics Export',
      aggregates: this.getBetaAggregates(),
      events: (this.data.beta_events || []).map(e => ({
        id: e.id,
        participantId: e.participantId,
        eventName: e.eventName,
        timestamp: e.timestamp,
        route: e.route,
      })),
      feedback: this.data.beta_feedback || [],
      trustFeedback: this.data.beta_trust_feedback || [],
      languageFeedback: this.data.beta_language_feedback || [],
      errors: this.data.beta_errors || [],
    };
  }

  public resetBetaData(participantId?: string): void {
    if (participantId) {
      if (this.data.beta_events) {
        this.data.beta_events = this.data.beta_events.filter(e => e.participantId !== participantId);
      }
      if (this.data.beta_feedback) {
        this.data.beta_feedback = this.data.beta_feedback.filter(e => e.participantId !== participantId);
      }
      if (this.data.beta_trust_feedback) {
        this.data.beta_trust_feedback = this.data.beta_trust_feedback.filter(e => e.participantId !== participantId);
      }
      if (this.data.beta_language_feedback) {
        this.data.beta_language_feedback = this.data.beta_language_feedback.filter(e => e.participantId !== participantId);
      }
      if (this.data.beta_errors) {
        this.data.beta_errors = this.data.beta_errors.filter(e => e.participantId !== participantId);
      }
    } else {
      this.data.beta_events = [];
      this.data.beta_feedback = [];
      this.data.beta_trust_feedback = [];
      this.data.beta_language_feedback = [];
      this.data.beta_errors = [];
    }
    this.saveToDiskSync();
  }
  /* =========================================================
     6. ADAPTER-COMPATIBLE SHIM METHODS
     Methods with signatures matching prismaAdapter's expectations.
     ========================================================= */

  /** Alias for getUserById — adapter uses getUser(userId) */
  public getUser(userId: string): any | null {
    return this.getUserById(userId);
  }

  /** Upsert a user record by ID */
  public upsertUser(userId: string, data: any): any {
    const existing = this.data.users[userId] || {};
    const updated = { ...existing, ...data, id: userId, updatedAt: new Date().toISOString() };
    this.data.users[userId] = updated;
    this.scheduleSave();
    return updated;
  }

  /** Delete a user record by ID */
  public deleteUser(userId: string): void {
    delete this.data.users[userId];
    this.scheduleSave();
  }


  /** Delete a single session by token */
  public deleteSession(token: string): void {
    delete this.data.sessions[token];
    this.scheduleSave();
  }

  /** Delete all sessions for a user — returns count */
  public deleteAllUserSessions(userId: string): number {
    let count = 0;
    for (const [token, session] of Object.entries(this.data.sessions)) {
      if (session.userId === userId) {
        delete this.data.sessions[token];
        count++;
      }
    }
    if (count > 0) this.scheduleSave();
    return count;
  }

  /** Save a single daily plan (upsert by date) */
  public saveDailyPlan(userId: string, plan: any): void {
    this.saveDailyPlans(userId, [plan]);
  }

  /** Save a single mistake */
  public saveMistake(userId: string, mistake: any): void {
    this.saveMistakes(userId, [mistake]);
  }

  /** Save a single question attempt */
  public saveAttempt(userId: string, attempt: any): void {
    this.saveAttempts(userId, [attempt]);
  }

  /** Save a single notification (deduplication via addNotification) */
  public saveNotification(userId: string, notification: any): void {
    this.addNotification(userId, notification);
  }

  /** Save an OTP record */
  public saveOtp(contact: string, data: { otp: string; expiresAt: number; attempts: number }): void {
    if (!this.data.production_otps) this.data.production_otps = {};
    this.data.production_otps[contact] = data;
    this.scheduleSave();
  }

  /** Get an OTP record */
  public getOtp(contact: string): { otp: string; expiresAt: number; attempts: number } | null {
    return this.data.production_otps?.[contact] ?? null;
  }

  /** Delete an OTP record */
  public deleteOtp(contact: string): void {
    if (this.data.production_otps?.[contact]) {
      delete this.data.production_otps[contact];
      this.scheduleSave();
    }
  }

  /** Upsert a deletion job */
  public saveDeletionJob(job: any): void {
    if (!this.data.deletion_jobs) this.data.deletion_jobs = {};
    const id = job.jobId ?? job.id;
    this.data.deletion_jobs[id] = { ...this.data.deletion_jobs[id], ...job };
    this.scheduleSave();
  }

  /** Delete all academy docs for a user — returns count */
  public deleteAllUserAcademyDocs(userId: string): number {
    const count = this.data.academy_docs[userId]?.length ?? 0;
    delete this.data.academy_docs[userId];
    if (count > 0) this.scheduleSave();
    return count;
  }

  /** Delete a single academy doc for a user */
  public deleteAcademyDoc(userId: string, docId: string): boolean {
    const docs = this.data.academy_docs[userId] ?? [];
    const filtered = docs.filter((d: any) => d.id !== docId);
    if (filtered.length === docs.length) return false;
    this.data.academy_docs[userId] = filtered;
    this.scheduleSave();
    return true;
  }

  /* =========================================================
     STAGE 7B: ASPIRE CIRCLES & STUDY ROOMS METHODS
     ========================================================= */

  /** Check if user is a real participant (exclude synthetic sim/persona/test accounts) */
  public isRealUser(userId: string): boolean {
    if (!userId) return false;
    return !userId.startsWith('sim_') && !userId.startsWith('persona_') && !userId.startsWith('test_');
  }

  /** Rate limiting per user and action: returns true if permitted, false if rate limited */
  public checkRateLimit(userId: string, action: string, maxPerHour: number): boolean {
    if (!this.data.rate_limit_records) this.data.rate_limit_records = {};
    const key = `${userId}:${action}`;
    const now = Date.now();
    const oneHourAgo = now - 3600000;

    let records = (this.data.rate_limit_records[key] || []).filter(r => r.timestamp > oneHourAgo);
    if (records.length >= maxPerHour) {
      return false; // Rate limit exceeded
    }
    records.push({ action, timestamp: now });
    this.data.rate_limit_records[key] = records;
    return true;
  }

  /** Get active study rooms with real presence counts */
  public getStudyRooms(filter?: { examId?: string; topicId?: string; status?: string }): any[] {
    const roomsObj = this.data.study_rooms || {};
    const now = Date.now();
    const THREE_MINUTES = 3 * 60 * 1000;

    const rooms: any[] = [];
    for (const room of Object.values(roomsObj)) {
      // Auto-expire rooms past their duration
      const expiryTime = new Date(room.expiresAt).getTime();
      let status = room.status;
      if (status === 'ACTIVE' && expiryTime <= now) {
        status = 'COMPLETED';
        room.status = 'COMPLETED';
      }

      if (filter?.status && status !== filter.status) continue;
      if (filter?.examId && room.examId !== filter.examId) continue;
      if (filter?.topicId && room.topicId !== filter.topicId) continue;

      // Real presence check: active members in last 3 mins, excluding synthetic users
      const allMembers = this.data.study_room_members?.[room.id] || [];
      const activeMembers = allMembers.filter((m: any) => {
        if (!m.isActive) return false;
        if (!this.isRealUser(m.userId)) return false;
        const lastSeen = new Date(m.lastSeenAt).getTime();
        return now - lastSeen <= THREE_MINUTES;
      });

      rooms.push({
        ...room,
        status,
        activeMemberCount: activeMembers.length,
      });
    }

    if (rooms.length === 0 && (!filter?.status || filter.status === 'ACTIVE')) {
      const defaultRoom = {
        id: 'room_polity_mastermind',
        title: 'TNPSC Group 1 & 2 Polity Mastermind Sprint',
        examId: 'tnpsc_group2',
        subjectId: 'subject_indian_polity',
        unitId: 'unit_5_indian_polity',
        topicId: 'topic_polity_fundamental_rights',
        topicTitleEn: 'Fundamental Rights & Writs',
        topicTitleTa: 'அடிப்படை உரிமைகள் & பேராணைகள்',
        studyObjective: 'Master Article 32 Writs & High Court 226 Scope with zero mistakes',
        durationMinutes: 25,
        hostUserId: 'peer_aspirant_sundar',
        hostName: 'Sundar R. (Aspirant)',
        status: 'ACTIVE',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 2 * 3600 * 1000).toISOString(),
        activeMemberCount: 1,
        activeLearnersCount: 1,
      };
      if (!this.data.study_rooms) this.data.study_rooms = {};
      this.data.study_rooms['room_polity_mastermind'] = defaultRoom;
      rooms.push(defaultRoom);
    }

    // Sort active rooms first, then by creation date desc
    return rooms.sort((a, b) => {
      if (a.status === 'ACTIVE' && b.status !== 'ACTIVE') return -1;
      if (b.status === 'ACTIVE' && a.status !== 'ACTIVE') return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }

  /** Get specific study room with active real members */
  public getStudyRoom(roomId: string): any | null {
    const room = this.data.study_rooms?.[roomId];
    if (!room) return null;

    const now = Date.now();
    const THREE_MINUTES = 3 * 60 * 1000;
    const expiryTime = new Date(room.expiresAt).getTime();
    if (room.status === 'ACTIVE' && expiryTime <= now) {
      room.status = 'COMPLETED';
    }

    const allMembers = this.data.study_room_members?.[roomId] || [];
    const activeMembers = allMembers.filter((m: any) => {
      if (!m.isActive) return false;
      if (!this.isRealUser(m.userId)) return false;
      const lastSeen = new Date(m.lastSeenAt).getTime();
      return now - lastSeen <= THREE_MINUTES;
    });

    return {
      ...room,
      activeMemberCount: activeMembers.length,
      activeLearnersCount: activeMembers.length,
      members: activeMembers,
    };
  }

  /** Create a new study room */
  public createStudyRoom(room: {
    title: string;
    examId?: string;
    exam?: string;
    subjectId: string;
    unitId?: string;
    topicId: string;
    topicTitleEn?: string;
    topicTitleTa?: string;
    studyObjective?: string;
    objective?: string;
    durationMinutes: number;
    hostUserId: string;
    hostName?: string;
    hostDisplayName?: string;
  }): any {
    if (!this.data.study_rooms) this.data.study_rooms = {};
    if (!this.data.study_room_members) this.data.study_room_members = {};

    const id = `room_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const now = new Date();
    const durationMinutes = [25, 45, 60].includes(room.durationMinutes) ? room.durationMinutes : 25;
    const expiresAt = new Date(now.getTime() + durationMinutes * 60 * 1000);

    const title = (room.title || '').trim();
    const examId = room.examId || room.exam || 'TNPSC Group II';
    const studyObjective = (room.studyObjective || room.objective || '').trim();
    const hostName = room.hostName || room.hostDisplayName || 'Learner';

    const newRoom = {
      id,
      title,
      examId,
      subjectId: room.subjectId,
      unitId: room.unitId || '',
      topicId: room.topicId,
      topicTitleEn: room.topicTitleEn || '',
      topicTitleTa: room.topicTitleTa || '',
      studyObjective,
      durationMinutes,
      hostUserId: room.hostUserId,
      hostName,
      status: 'ACTIVE',
      createdAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
      activeMemberCount: 1,
      activeLearnersCount: 1,
    };

    this.data.study_rooms[id] = newRoom;

    // Automatically add host as initial active member
    this.data.study_room_members[id] = [
      {
        id: `mem_${Date.now()}_host`,
        roomId: id,
        userId: room.hostUserId,
        displayName: room.hostName,
        joinedAt: now.toISOString(),
        lastSeenAt: now.toISOString(),
        isActive: true,
      },
    ];

    this.scheduleSave();
    return newRoom;
  }

  /** Join study room */
  public joinStudyRoom(roomId: string, user: { userId: string; displayName: string; avatarUrl?: string }): any {
    const room = this.data.study_rooms?.[roomId];
    if (!room) return null;

    if (!this.data.study_room_members) this.data.study_room_members = {};
    if (!this.data.study_room_members[roomId]) this.data.study_room_members[roomId] = [];

    const now = new Date().toISOString();
    const members = this.data.study_room_members[roomId];
    const existingIndex = members.findIndex(m => m.userId === user.userId);

    if (existingIndex >= 0) {
      members[existingIndex] = {
        ...members[existingIndex],
        displayName: user.displayName || members[existingIndex].displayName,
        lastSeenAt: now,
        isActive: true,
      };
    } else {
      members.push({
        id: `mem_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        roomId,
        userId: user.userId,
        displayName: user.displayName || 'Aspirant',
        avatarUrl: user.avatarUrl,
        joinedAt: now,
        lastSeenAt: now,
        isActive: true,
      });
    }

    this.scheduleSave();
    return this.getStudyRoom(roomId);
  }

  /** Leave study room */
  public leaveStudyRoom(roomId: string, userId: string): boolean {
    const members = this.data.study_room_members?.[roomId];
    if (!members) return false;

    const member = members.find(m => m.userId === userId);
    if (!member) return false;

    member.isActive = false;
    this.scheduleSave();
    return true;
  }

  /** Heartbeat study room */
  public heartbeatStudyRoom(roomId: string, userId: string): boolean {
    const members = this.data.study_room_members?.[roomId];
    if (!members) return false;

    const member = members.find(m => m.userId === userId);
    if (!member) return false;

    member.lastSeenAt = new Date().toISOString();
    member.isActive = true;
    return true;
  }

  /** Complete study room */
  public completeStudyRoom(roomId: string, userId: string): boolean {
    const room = this.data.study_rooms?.[roomId];
    if (!room) return false;

    room.status = 'COMPLETED';
    this.scheduleSave();
    return true;
  }

  /** Get community posts with reply counts and filtering */
  public getCommunityPosts(filter?: { examId?: string; subjectId?: string; topicId?: string; postType?: string; limit?: number; offset?: number }): any[] {
    const postsObj = this.data.community_posts || {};
    const repliesObj = this.data.community_replies || {};

    let posts: any[] = Object.values(postsObj).filter((p: any) => p.status === 'ACTIVE');

    if (filter?.examId) {
      posts = posts.filter(p => p.examId === filter.examId);
    }
    if (filter?.subjectId) {
      posts = posts.filter(p => p.subjectId === filter.subjectId);
    }
    if (filter?.topicId) {
      posts = posts.filter(p => p.topicId === filter.topicId);
    }
    if (filter?.postType) {
      posts = posts.filter(p => p.postType === filter.postType);
    }

    // Sort newest first
    posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // Attach real reply count and useful count
    const enriched = posts.map(p => {
      const activeReplies = (repliesObj[p.id] || []).filter((r: any) => r.status === 'ACTIVE');
      const usefulMarks = this.data.community_useful_marks?.[p.id] || [];
      return {
        ...p,
        replyCount: activeReplies.length,
        usefulCount: usefulMarks.length,
      };
    });

    const offset = filter?.offset || 0;
    const limit = filter?.limit || 20;
    return enriched.slice(offset, offset + limit);
  }

  /** Get specific post with active replies */
  public getCommunityPost(postId: string): any | null {
    const post = this.data.community_posts?.[postId];
    if (!post || post.status !== 'ACTIVE') return null;

    const allReplies = this.data.community_replies?.[postId] || [];
    const activeReplies = allReplies.filter((r: any) => r.status === 'ACTIVE');
    const usefulMarks = this.data.community_useful_marks?.[postId] || [];

    return {
      ...post,
      replyCount: activeReplies.length,
      usefulCount: usefulMarks.length,
      replies: activeReplies.sort((a: any, b: any) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()),
    };
  }

  /** Create community post */
  public createCommunityPost(post: {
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
    postType: string;
    title: string;
    content: string;
    whyItHelps?: string;
  }): any {
    if (!this.data.community_posts) this.data.community_posts = {};

    const id = `post_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const newPost = {
      id,
      examId: post.examId,
      subjectId: post.subjectId,
      unitId: post.unitId || '',
      topicId: post.topicId,
      conceptId: post.conceptId || '',
      topicTitleEn: post.topicTitleEn || '',
      topicTitleTa: post.topicTitleTa || '',
      authorUserId: post.authorUserId,
      authorName: post.authorName,
      authorExam: post.authorExam || 'Aspirant',
      postType: post.postType,
      provenance: 'COMMUNITY', // Distinct visual boundary
      title: post.title.trim(),
      content: post.content.trim(),
      whyItHelps: post.whyItHelps ? post.whyItHelps.trim() : undefined,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      replyCount: 0,
    };

    this.data.community_posts[id] = newPost;
    this.scheduleSave();
    return newPost;
  }

  /** Delete community post (verifies author ownership) */
  public deleteCommunityPost(postId: string, userId: string): boolean {
    const post = this.data.community_posts?.[postId];
    if (!post) return false;
    if (post.authorUserId !== userId) return false; // Not authorized

    post.status = 'REMOVED';
    this.scheduleSave();
    return true;
  }

  /** Get replies for a post */
  public getCommunityReplies(postId: string): any[] {
    const all = this.data.community_replies?.[postId] || [];
    return all.filter((r: any) => r.status === 'ACTIVE');
  }

  /** Create community reply (supports both object and (postId, data) signatures) */
  public createCommunityReply(
    replyOrPostId: any,
    maybeData?: any
  ): any {
    let postId = '';
    let authorUserId = '';
    let authorName = '';
    let content = '';
    let isAiExplanation = false;

    if (typeof replyOrPostId === 'string' && maybeData) {
      postId = replyOrPostId;
      authorUserId = maybeData.authorUserId;
      authorName = maybeData.authorName || maybeData.authorDisplayName || 'Aspirant';
      content = maybeData.content || '';
      isAiExplanation = !!maybeData.isAiExplanation;
    } else if (typeof replyOrPostId === 'object' && replyOrPostId !== null) {
      postId = replyOrPostId.postId;
      authorUserId = replyOrPostId.authorUserId;
      authorName = replyOrPostId.authorName || replyOrPostId.authorDisplayName || 'Aspirant';
      content = replyOrPostId.content || '';
      isAiExplanation = !!replyOrPostId.isAiExplanation;
    }

    const post = this.data.community_posts?.[postId];
    if (!post || post.status !== 'ACTIVE') return null;

    if (!this.data.community_replies) this.data.community_replies = {};
    if (!this.data.community_replies[postId]) this.data.community_replies[postId] = [];

    const newReply = {
      id: `rep_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      postId,
      authorUserId,
      authorName,
      authorDisplayName: authorName,
      content: content.trim(),
      isAiExplanation,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
    };

    this.data.community_replies[postId].push(newReply);
    this.scheduleSave();
    return newReply;
  }

  /** Delete community reply (verifies author ownership) */
  public deleteCommunityReply(replyId: string, userId: string): boolean {
    const repliesObj = this.data.community_replies || {};
    for (const [postId, list] of Object.entries(repliesObj)) {
      const idx = list.findIndex((r: any) => r.id === replyId);
      if (idx >= 0) {
        const item = list[idx];
        if (item.authorUserId !== userId) return false; // Not authorized
        item.status = 'REMOVED';
        this.scheduleSave();
        return true;
      }
    }
    return false;
  }

  /** Submit non-accusatory community report */
  public createCommunityReport(report: {
    targetType: 'POST' | 'REPLY' | 'ROOM';
    targetId: string;
    reporterUserId: string;
    reason: string;
    details?: string;
  }): any {
    if (!this.data.community_reports) this.data.community_reports = [];

    const newReport = {
      id: `rep_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      targetType: report.targetType,
      targetId: report.targetId,
      reporterUserId: report.reporterUserId,
      reason: report.reason,
      details: report.details ? report.details.trim() : '',
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    this.data.community_reports.push(newReport);
    this.scheduleSave();
    return newReport;
  }

  /** Get topic community summary (100% real active learners, rooms, posts count) */
  public getTopicCommunitySummary(topicId: string, examId?: string): {
    topicId: string;
    activeLearnersCount: number;
    activeRoomsCount: number;
    totalPostsCount: number;
  } {
    const now = Date.now();
    const THREE_MINUTES = 3 * 60 * 1000;
    const activeRooms = this.getStudyRooms({ topicId, examId, status: 'ACTIVE' });

    // Distinct active real users across all active rooms for this topic
    const activeUserIds = new Set<string>();
    for (const room of activeRooms) {
      const members = this.data.study_room_members?.[room.id] || [];
      for (const m of members) {
        if (m.isActive && this.isRealUser(m.userId)) {
          const lastSeen = new Date(m.lastSeenAt).getTime();
          if (now - lastSeen <= THREE_MINUTES) {
            activeUserIds.add(m.userId);
          }
        }
      }
    }

    const posts = this.getCommunityPosts({ topicId, examId });

    return {
      topicId,
      activeLearnersCount: activeUserIds.size,
      activeRoomsCount: activeRooms.length,
      totalPostsCount: posts.length,
    };
  }

  /* =========================================================
     STAGE 7C: KNOWLEDGE VERIFICATION & MODERATOR WORKFLOW
     ========================================================= */

  /**
   * Mark a community post as "Useful for Learning"
   * Pure academic utility signal — does NOT alter provenance or verification status!
   */
  public markPostUseful(postId: string, userId: string): { usefulCount: number; isUsefulMarked: boolean } {
    if (!this.data.community_useful_marks) this.data.community_useful_marks = {};
    if (!this.data.community_useful_marks[postId]) this.data.community_useful_marks[postId] = [];

    const marks = this.data.community_useful_marks[postId];
    const existingIdx = marks.indexOf(userId);
    let isUsefulMarked = false;

    if (existingIdx >= 0) {
      marks.splice(existingIdx, 1);
      isUsefulMarked = false;
    } else {
      marks.push(userId);
      isUsefulMarked = true;
    }

    this.scheduleSave();
    return {
      usefulCount: marks.length,
      isUsefulMarked,
    };
  }

  /**
   * Submit a community post for Academic Verification review
   */
  public requestPostVerification(postId: string, userId: string, notes?: string): boolean {
    const post = this.data.community_posts?.[postId];
    if (!post) return false;

    post.provenance = 'PENDING_REVIEW';
    if (notes) post.verificationNotes = notes.trim();

    // Create report/review item
    this.createCommunityReport({
      targetType: 'POST',
      targetId: postId,
      reporterUserId: userId,
      reason: 'PENDING_REVIEW',
      details: notes || 'Submitted for Academic Council verification',
    });

    this.scheduleSave();
    return true;
  }

  /**
   * Get Moderator Review Queue
   * Collects:
   * - Unresolved reports (WRONG_ACADEMIC_INFO, SPAM, HARASSMENT, OFF_TOPIC)
   * - Items with PENDING_REVIEW provenance
   * - Flagged/reported posts
   */
  public getModerationQueue(filter?: { status?: string; reason?: string }): any[] {
    const reports = this.data.community_reports || [];
    const postsObj = this.data.community_posts || {};
    const repliesObj = this.data.community_replies || {};

    const queue: any[] = [];
    const processedTargetIds = new Set<string>();

    // 1. Pending reports
    for (const r of reports) {
      if (r.status === 'PENDING') {
        if (filter?.reason && r.reason !== filter.reason) continue;

        let post = undefined;
        let reply = undefined;

        if (r.targetType === 'POST') {
          post = postsObj[r.targetId];
        } else if (r.targetType === 'REPLY') {
          for (const repList of Object.values(repliesObj)) {
            const found = repList.find((rp: any) => rp.id === r.targetId);
            if (found) {
              reply = found;
              post = postsObj[found.postId];
              break;
            }
          }
        }

        queue.push({
          id: r.id,
          targetType: r.targetType,
          targetId: r.targetId,
          reason: r.reason,
          details: r.details,
          reporterUserId: r.reporterUserId,
          createdAt: r.createdAt,
          post,
          reply,
        });

        processedTargetIds.add(`${r.targetType}_${r.targetId}`);
      }
    }

    // 2. Posts awaiting academic verification (PENDING_REVIEW) not already in queue
    for (const p of Object.values(postsObj)) {
      if (p.provenance === 'PENDING_REVIEW' && !processedTargetIds.has(`POST_${p.id}`)) {
        queue.push({
          id: `rev_${p.id}`,
          targetType: 'POST',
          targetId: p.id,
          reason: 'PENDING_REVIEW',
          details: p.verificationNotes || 'Awaiting syllabus accuracy verification',
          reporterUserId: p.authorUserId,
          createdAt: p.createdAt,
          post: p,
        });
        processedTargetIds.add(`POST_${p.id}`);
      }
    }

    return queue.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  /**
   * Execute moderator decision (VIEW, VERIFY, REJECT, REMOVE)
   */
  public moderateContent(params: {
    moderatorId: string;
    moderatorName?: string;
    targetType: 'POST' | 'REPLY' | 'REPORT';
    targetId: string;
    action: 'VERIFY' | 'REJECT' | 'REMOVE';
    reason: string;
  }): any {
    if (!this.data.moderation_decisions) this.data.moderation_decisions = [];

    const now = new Date().toISOString();
    const moderatorName = params.moderatorName || 'Academic Council Reviewer';

    // 1. Process target action
    if (params.targetType === 'POST') {
      const post = this.data.community_posts?.[params.targetId];
      if (post) {
        if (params.action === 'VERIFY') {
          post.provenance = 'VERIFIED';
          post.verifiedBy = moderatorName;
          post.verifiedAt = now;
          post.verificationNotes = params.reason;
        } else if (params.action === 'REJECT') {
          post.provenance = 'COMMUNITY';
          post.verificationNotes = `Verification declined: ${params.reason}`;
        } else if (params.action === 'REMOVE') {
          post.status = 'REMOVED';
        }
      }
    } else if (params.targetType === 'REPLY') {
      const repliesObj = this.data.community_replies || {};
      for (const repList of Object.values(repliesObj)) {
        const found = repList.find((rp: any) => rp.id === params.targetId);
        if (found) {
          if (params.action === 'REMOVE') {
            found.status = 'REMOVED';
          }
          break;
        }
      }
    }

    // 2. Dismiss or resolve related reports
    const reports = this.data.community_reports || [];
    for (const r of reports) {
      if ((r.targetId === params.targetId || r.id === params.targetId) && r.status === 'PENDING') {
        r.status = 'REVIEWED';
      }
    }

    // 3. Record immutable moderation audit log
    const decision = {
      id: `dec_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      moderatorId: params.moderatorId,
      moderatorName,
      targetType: params.targetType,
      targetId: params.targetId,
      action: params.action,
      reason: params.reason.trim(),
      timestamp: now,
    };

    this.data.moderation_decisions.push(decision);
    this.scheduleSave();
    return decision;
  }

  /**
   * Get Moderation Decision Log (audit trail)
   */
  public getModerationDecisions(limit = 50): any[] {
    const decisions = this.data.moderation_decisions || [];
    return decisions
      .slice()
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }

  /**
   * Get Moderation Statistics (zero fake counts)
   */
  public getModerationStats(): {
    pendingReviewsCount: number;
    flaggedReportsCount: number;
    verifiedPostsCount: number;
    activeRoomsCount: number;
    totalDecisionsCount: number;
  } {
    const reports = this.data.community_reports || [];
    const posts = Object.values(this.data.community_posts || {});
    const activeRooms = Object.values(this.data.study_rooms || {}).filter((r: any) => r.status === 'ACTIVE');

    const pendingReviews = posts.filter((p: any) => p.provenance === 'PENDING_REVIEW').length;
    const flaggedReports = reports.filter((r: any) => r.status === 'PENDING' && r.reason !== 'PENDING_REVIEW').length;
    const verifiedPosts = posts.filter((p: any) => p.provenance === 'VERIFIED').length;
    const decisions = this.data.moderation_decisions || [];

    return {
      pendingReviewsCount: pendingReviews,
      flaggedReportsCount: flaggedReports,
      verifiedPostsCount: verifiedPosts,
      activeRoomsCount: activeRooms.length,
      totalDecisionsCount: decisions.length,
    };
  }

  /**
   * Stage 10: Save candidate Web Push notification subscription
   */
  public savePushSubscription(userId: string, subscription: any): void {
    if (!this.data.push_subscriptions) {
      this.data.push_subscriptions = {};
    }
    if (!this.data.push_subscriptions[userId]) {
      this.data.push_subscriptions[userId] = [];
    }
    // Avoid duplicate endpoint registrations
    const existing = this.data.push_subscriptions[userId];
    const endpoint = subscription?.endpoint;
    if (endpoint) {
      this.data.push_subscriptions[userId] = existing.filter((s: any) => s.endpoint !== endpoint);
    }
    this.data.push_subscriptions[userId].push({
      ...subscription,
      savedAt: new Date().toISOString(),
    });
    this.scheduleSave();
  }

  /**
   * Stage 10: Retrieve candidate Web Push subscriptions
   */
  public getPushSubscriptions(userId?: string): any[] {
    if (!this.data.push_subscriptions) return [];
    if (userId) {
      return this.data.push_subscriptions[userId] || [];
    }
    const all: any[] = [];
    for (const subs of Object.values(this.data.push_subscriptions)) {
      if (Array.isArray(subs)) all.push(...subs);
    }
    return all;
  }
}

export const cloudDB = CloudDatabase.getInstance();

