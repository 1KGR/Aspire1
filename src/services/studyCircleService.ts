import { apiUrl } from './apiBase';
import {
  TopicCircle,
  StudyRoom,
  CommunityPost,
  CommunityReply,
  CommunityReport,
  TopicCircleSummary,
  ModerationQueueItem,
  ModerationDecisionRecord,
} from '../types/studyCircle';
import { INITIAL_TOPIC_CIRCLES } from '../data/studyCircleData';
import { AuthService } from './authService';
import { BetaAnalyticsService } from './betaAnalyticsService';

const STORAGE_KEY_SAVED_POST_IDS = 'aspire1_saved_community_post_ids';

export class StudyCircleService {
  private static getAuthHeaders(): Record<string, string> {
    const token = AuthService.getStoredToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  /* =========================================================
     1. TOPIC CIRCLES
     ========================================================= */

  public static getCircles(): TopicCircle[] {
    return INITIAL_TOPIC_CIRCLES;
  }

  public static getCircleById(id: string): TopicCircle | undefined {
    return INITIAL_TOPIC_CIRCLES.find((c) => c.id === id || c.topicId === id);
  }

  public static async fetchTopicSummary(topicId: string, examId?: string): Promise<TopicCircleSummary> {
    try {
      const q = new URLSearchParams({ topicId });
      if (examId) q.set('examId', examId);
      const res = await fetch(`/api/community/topic-summary?${q.toString()}`, {
        headers: this.getAuthHeaders(),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.summary) {
          const circle = this.getCircleById(topicId);
          return {
            topicId,
            topicTitleEn: circle?.nameEn || topicId,
            topicTitleTa: circle?.nameTa || topicId,
            subjectId: circle?.subjectId || '',
            examId: circle?.examId || '',
            activeLearnersCount: data.summary.activeLearnersCount || 0,
            activeRoomsCount: data.summary.activeRoomsCount || 0,
            totalPostsCount: data.summary.totalPostsCount || 0,
          };
        }
      }
    } catch {
      // offline fallback
    }

    const circle = this.getCircleById(topicId);
    return {
      topicId,
      topicTitleEn: circle?.nameEn || topicId,
      topicTitleTa: circle?.nameTa || topicId,
      subjectId: circle?.subjectId || '',
      examId: circle?.examId || '',
      activeLearnersCount: 0,
      activeRoomsCount: 0,
      totalPostsCount: 0,
    };
  }

  /* =========================================================
     2. STUDY ROOMS
     ========================================================= */

  public static async fetchStudyRooms(filter?: {
    examId?: string;
    topicId?: string;
    status?: string;
  }): Promise<StudyRoom[]> {
    try {
      const q = new URLSearchParams();
      if (filter?.examId) q.set('examId', filter.examId);
      if (filter?.topicId) q.set('topicId', filter.topicId);
      if (filter?.status) q.set('status', filter.status);

      const res = await fetch(`/api/community/rooms?${q.toString()}`, {
        headers: this.getAuthHeaders(),
      });
      if (res.ok) {
        const data = await res.json();
        return data.rooms || [];
      }
    } catch {
      // offline fallback
    }
    return [];
  }

  public static async getStudyRoom(roomId: string): Promise<StudyRoom | null> {
    try {
      const res = await fetch(`/api/community/rooms/${roomId}`, {
        headers: this.getAuthHeaders(),
      });
      if (res.ok) {
        const data = await res.json();
        return data.room || null;
      }
    } catch {
      // offline fallback
    }
    return null;
  }

  public static async createStudyRoom(room: {
    title: string;
    examId: string;
    subjectId: string;
    unitId?: string;
    topicId: string;
    topicTitleEn?: string;
    topicTitleTa?: string;
    studyObjective: string;
    durationMinutes: number;
    hostName?: string;
  }): Promise<{ success: boolean; room?: StudyRoom; error?: string }> {
    try {
      const res = await fetch(apiUrl('/api/community/rooms'), {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(room),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        BetaAnalyticsService.track('STUDY_ROOM_CREATED', 'circles', room.examId, {
          roomId: data.room?.id,
          topicId: room.topicId,
          duration: room.durationMinutes,
        });
        return { success: true, room: data.room };
      }
      return { success: false, error: data.error || 'Failed to create study room' };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network error' };
    }
  }

  public static async joinStudyRoom(
    roomId: string,
    displayName?: string,
    avatarUrl?: string
  ): Promise<{ success: boolean; room?: StudyRoom; error?: string }> {
    try {
      const res = await fetch(`/api/community/rooms/${roomId}/join`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ displayName, avatarUrl }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        BetaAnalyticsService.track('STUDY_ROOM_JOINED', 'circles', undefined, { roomId });
        return { success: true, room: data.room };
      }
      return { success: false, error: data.error || 'Failed to join study room' };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network error' };
    }
  }

  public static async leaveStudyRoom(roomId: string): Promise<boolean> {
    try {
      const res = await fetch(`/api/community/rooms/${roomId}/leave`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  public static async heartbeatStudyRoom(roomId: string): Promise<boolean> {
    try {
      const res = await fetch(`/api/community/rooms/${roomId}/heartbeat`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  public static async completeStudyRoom(roomId: string): Promise<boolean> {
    try {
      const res = await fetch(`/api/community/rooms/${roomId}/complete`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
      });
      if (res.ok) {
        BetaAnalyticsService.track('STUDY_ROOM_COMPLETED', 'circles', undefined, { roomId });
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  /* =========================================================
     3. PEER KNOWLEDGE CONTRIBUTIONS (POSTS & REPLIES)
     ========================================================= */

  public static async fetchPosts(filter?: {
    examId?: string;
    subjectId?: string;
    topicId?: string;
    postType?: string;
    limit?: number;
    offset?: number;
  }): Promise<CommunityPost[]> {
    try {
      const q = new URLSearchParams();
      if (filter?.examId) q.set('examId', filter.examId);
      if (filter?.subjectId) q.set('subjectId', filter.subjectId);
      if (filter?.topicId) q.set('topicId', filter.topicId);
      if (filter?.postType) q.set('postType', filter.postType);
      if (filter?.limit) q.set('limit', String(filter.limit));
      if (filter?.offset) q.set('offset', String(filter.offset));

      const res = await fetch(`/api/community/posts?${q.toString()}`, {
        headers: this.getAuthHeaders(),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.posts && data.posts.length > 0) {
          return data.posts;
        }
      }
    } catch {
      // offline fallback
    }

    // Canonical Curriculum Fallbacks for offline / preview
    const fallbackPosts: CommunityPost[] = [
      {
        id: 'post_mnemonic_19',
        examId: 'tnpsc_group2',
        subjectId: 'subject_indian_polity',
        topicId: 'topic_polity_fundamental_rights',
        topicTitleEn: 'Fundamental Rights & Writs',
        topicTitleTa: 'அடிப்படை உரிமைகள் & பேராணைகள்',
        authorUserId: 'user_curriculum_verified',
        authorName: 'Aspirant Peer (TNPSC 2024)',
        authorExam: 'Group II',
        postType: 'MNEMONIC',
        provenance: 'VERIFIED',
        title: 'Mnemonic for 6 Freedom Rights (Article 19)',
        content: 'SAOMRO: Speech, Assembly, Association, Movement, Residence, Occupation. PYQ Trap: Right to property (Art 19(1)(f)) is no longer a Fundamental Right (deleted by 44th Amendment 1978).',
        whyItHelps: 'Repeated trap in Prelims assertion questions asking if Property is still in Article 19.',
        status: 'ACTIVE',
        createdAt: new Date().toISOString(),
        replyCount: 0,
        usefulCount: 14,
      },
      {
        id: 'post_pyq_trap_32_226',
        examId: 'tnpsc_group2',
        subjectId: 'subject_indian_polity',
        topicId: 'topic_polity_fundamental_rights',
        topicTitleEn: 'Fundamental Rights & Writs',
        topicTitleTa: 'அடிப்படை உரிமைகள் & பேராணைகள்',
        authorUserId: 'user_curriculum_verified',
        authorName: 'KGR',
        authorExam: 'Group I / II',
        postType: 'EXAM_TRAP',
        provenance: 'VERIFIED',
        title: 'PYQ Trap: Article 32 vs Article 226 Scope',
        content: 'Article 32 is exclusively for Fundamental Rights. Article 226 of High Courts is broader and covers both Fundamental Rights AND ordinary legal rights.',
        whyItHelps: 'High Courts have wider territorial and subject-matter writ jurisdiction than Supreme Court under Article 32.',
        status: 'ACTIVE',
        createdAt: new Date().toISOString(),
        replyCount: 0,
        usefulCount: 22,
      },
    ];

    if (filter?.postType && filter.postType !== 'ALL') {
      return fallbackPosts.filter((p) => p.postType === filter.postType);
    }
    return fallbackPosts;
  }

  public static async getPost(postId: string): Promise<CommunityPost | null> {
    try {
      const res = await fetch(`/api/community/posts/${postId}`, {
        headers: this.getAuthHeaders(),
      });
      if (res.ok) {
        const data = await res.json();
        return data.post || null;
      }
    } catch {
      // offline fallback
    }
    return null;
  }

  public static async createPost(post: {
    examId: string;
    subjectId: string;
    unitId?: string;
    topicId: string;
    conceptId?: string;
    topicTitleEn?: string;
    topicTitleTa?: string;
    postType: string;
    title: string;
    content: string;
    whyItHelps?: string;
    authorExam?: string;
    authorName?: string;
  }): Promise<{ success: boolean; post?: CommunityPost; error?: string }> {
    try {
      const res = await fetch(apiUrl('/api/community/posts'), {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(post),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        BetaAnalyticsService.track('COMMUNITY_POST_CREATED', 'circles', post.examId, {
          postId: data.post?.id,
          postType: post.postType,
          topicId: post.topicId,
        });
        return { success: true, post: data.post };
      }
      return { success: false, error: data.error || 'Failed to create contribution' };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network error' };
    }
  }

  public static async deletePost(postId: string): Promise<boolean> {
    try {
      const res = await fetch(`/api/community/posts/${postId}`, {
        method: 'DELETE',
        headers: this.getAuthHeaders(),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  public static async createReply(
    postId: string,
    content: string,
    isAiExplanation?: boolean
  ): Promise<{ success: boolean; reply?: CommunityReply; error?: string }> {
    try {
      const res = await fetch(`/api/community/posts/${postId}/replies`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ content, isAiExplanation }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        BetaAnalyticsService.track('COMMUNITY_REPLY_CREATED', 'circles', undefined, {
          postId,
          isAiExplanation: Boolean(isAiExplanation),
        });
        return { success: true, reply: data.reply };
      }
      return { success: false, error: data.error || 'Failed to post reply' };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network error' };
    }
  }

  public static async deleteReply(replyId: string): Promise<boolean> {
    try {
      const res = await fetch(`/api/community/replies/${replyId}`, {
        method: 'DELETE',
        headers: this.getAuthHeaders(),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  /* =========================================================
     4. SAVE COMMUNITY KNOWLEDGE (QUICK CARDS INTEGRATION)
     ========================================================= */

  public static getSavedPostIds(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SAVED_POST_IDS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  public static isPostSaved(postId: string): boolean {
    const list = this.getSavedPostIds();
    return list.includes(postId);
  }

  public static toggleSavePost(postId: string): boolean {
    const list = this.getSavedPostIds();
    const idx = list.indexOf(postId);
    let isSavedNow = false;
    if (idx >= 0) {
      list.splice(idx, 1);
      isSavedNow = false;
    } else {
      list.push(postId);
      isSavedNow = true;
      BetaAnalyticsService.track('COMMUNITY_KNOWLEDGE_SAVED', 'circles', undefined, { postId });
    }

    try {
      localStorage.setItem(STORAGE_KEY_SAVED_POST_IDS, JSON.stringify(list));
    } catch {
      // ignore
    }
    return isSavedNow;
  }

  /* =========================================================
     5. REPORT & MODERATION
     ========================================================= */

  public static async submitReport(report: {
    targetType: 'POST' | 'REPLY' | 'ROOM';
    targetId: string;
    reason: string;
    details?: string;
  }): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      const res = await fetch(apiUrl('/api/community/reports'), {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(report),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        BetaAnalyticsService.track('COMMUNITY_REPORT_SUBMITTED', 'circles', undefined, {
          targetType: report.targetType,
          reason: report.reason,
        });
        return { success: true, message: data.message };
      }
      return { success: false, error: data.error || 'Failed to submit report' };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network error' };
    }
  }

  public static async fetchReplies(postId: string): Promise<CommunityReply[]> {
    try {
      const res = await fetch(`/api/community/posts/${postId}/replies`, {
        headers: this.getAuthHeaders(),
      });
      if (res.ok) {
        const data = await res.json();
        return data.replies || [];
      }
    } catch {
      // offline fallback
    }
    return [];
  }

  // Stage 7B Canonical method definitions
  public static getTopicCircles(): TopicCircle[] {
    return this.getCircles();
  }

  public static async getTopicSummary(topicId: string, examId?: string): Promise<TopicCircleSummary> {
    return this.fetchTopicSummary(topicId, examId);
  }

  public static async getStudyRooms(filter?: { examId?: string; topicId?: string; status?: string }): Promise<StudyRoom[]> {
    return this.fetchStudyRooms(filter);
  }

  public static async getCommunityPosts(filter?: any): Promise<CommunityPost[]> {
    return this.fetchPosts(filter);
  }

  public static async createCommunityPost(post: any): Promise<any> {
    return this.createPost(post);
  }

  public static async deleteCommunityPost(postId: string): Promise<boolean> {
    return this.deletePost(postId);
  }

  public static async getCommunityReplies(postId: string): Promise<CommunityReply[]> {
    return this.fetchReplies(postId);
  }

  public static async createCommunityReply(
    postIdOrObj: any,
    content?: string,
    isAiExplanation?: boolean
  ): Promise<{ success: boolean; reply?: CommunityReply; error?: string }> {
    if (typeof postIdOrObj === 'object' && postIdOrObj !== null) {
      return this.createReply(postIdOrObj.postId, postIdOrObj.content, postIdOrObj.isAiExplanation);
    }
    return this.createReply(postIdOrObj, content || '', isAiExplanation);
  }

  public static async deleteCommunityReply(replyId: string): Promise<boolean> {
    return this.deleteReply(replyId);
  }

  /* =========================================================
     STAGE 7C: KNOWLEDGE VERIFICATION & MODERATION CLIENT
     ========================================================= */

  /**
   * Mark a post as "Useful for Learning"
   * Pure academic utility signal (does not alter provenance)
   */
  public static async markPostUseful(postId: string): Promise<{ success: boolean; usefulCount?: number; isUsefulMarked?: boolean }> {
    try {
      const res = await fetch(`/api/community/posts/${postId}/useful`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
      });
      if (res.ok) {
        const data = await res.json();
        BetaAnalyticsService.track('COMMUNITY_KNOWLEDGE_SAVED', 'circles', undefined, { postId, action: 'USEFUL_MARKED' });
        return { success: true, usefulCount: data.usefulCount, isUsefulMarked: data.isUsefulMarked };
      }
    } catch {}
    return { success: false };
  }

  /**
   * Request Academic Council Verification review for a post
   */
  public static async requestPostVerification(postId: string, notes?: string): Promise<{ success: boolean; message?: string }> {
    try {
      const res = await fetch(`/api/community/posts/${postId}/request-verification`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ notes }),
      });
      const data = await res.json();
      return { success: res.ok, message: data.message || data.error };
    } catch (err: any) {
      return { success: false, message: err?.message || 'Network error' };
    }
  }

  /**
   * Fetch moderator review queue
   */
  public static async getModerationQueue(filter?: { reason?: string }): Promise<ModerationQueueItem[]> {
    try {
      const q = new URLSearchParams();
      if (filter?.reason) q.set('reason', filter.reason);
      const res = await fetch(`/api/moderation/queue?${q.toString()}`, {
        headers: this.getAuthHeaders(),
      });
      if (res.ok) {
        const data = await res.json();
        return data.queue || [];
      }
    } catch {}
    return [];
  }

  /**
   * Execute moderator decision (VERIFY, REJECT, REMOVE)
   */
  public static async moderateContent(params: {
    targetType: 'POST' | 'REPLY' | 'REPORT';
    targetId: string;
    action: 'VERIFY' | 'REJECT' | 'REMOVE';
    reason: string;
  }): Promise<{ success: boolean; decision?: ModerationDecisionRecord; error?: string }> {
    try {
      const res = await fetch(apiUrl('/api/moderation/action'), {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(params),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { success: true, decision: data.decision };
      }
      return { success: false, error: data.error || 'Moderation action failed' };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Network error' };
    }
  }

  /**
   * Fetch moderation statistics
   */
  public static async getModerationStats(): Promise<any> {
    try {
      const res = await fetch(apiUrl('/api/moderation/stats'), {
        headers: this.getAuthHeaders(),
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {}
    return null;
  }

  /**
   * Send a discussion message inside a study room
   */
  public static async sendRoomMessage(
    roomId: string,
    content: string,
    messageType: 'CHAT' | 'QUESTION' = 'CHAT'
  ): Promise<boolean> {
    try {
      const res = await fetch(`/api/community/rooms/${roomId}/messages`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ content, messageType }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }
}
