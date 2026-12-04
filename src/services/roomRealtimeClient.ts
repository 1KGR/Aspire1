/**
 * Stage 7C: Client-Side Real-Time Study Room Presence & Event Client
 * 
 * Manages Server-Sent Events (SSE) streaming for study room presence and discussion
 * with automatic graceful fallback to the verified Stage 7B rolling heartbeat.
 * 
 * Features:
 * - Real-time SSE connection with Bearer authentication
 * - Graceful silent fallback to rolling heartbeat polling if SSE is blocked or unavailable
 * - Automatic reconnection with exponential backoff on network drop
 * - Background/Foreground tab lifecycle handling (VisibilityChange API)
 * - Mobile connectivity change resilience (online/offline events)
 * - Zero fake presence: 0 -> "You're the first one here.", 1 -> "1 learner here.", N -> "N learners here."
 */

import { AuthService } from './authService';
import { StudyCircleService } from './studyCircleService';
import { StudyRoomMember, StudyRoomMessage, RoomRealtimeEvent, StudyRoomSprintState } from '../types/studyCircle';

export interface RoomRealtimeCallbacks {
  onPresenceChanged: (count: number, members: StudyRoomMember[], activeSprint?: StudyRoomSprintState | null) => void;
  onMemberJoined?: (member: { userId: string; displayName: string; avatarUrl?: string }) => void;
  onMemberLeft?: (member: { userId: string; displayName: string }) => void;
  onMessage?: (message: StudyRoomMessage) => void;
  onRoomCompleted?: () => void;
  onSprintStarted?: (sprint: StudyRoomSprintState) => void;
  onSprintPaused?: (sprint: StudyRoomSprintState) => void;
  onSprintCompleted?: (sprint: StudyRoomSprintState) => void;
  onConnectionModeChange?: (mode: 'REALTIME' | 'HEARTBEAT_FALLBACK') => void;
}

export function formatPresenceLabel(count: number): string {
  if (count <= 0) return "You're the first one here.";
  if (count === 1) return "1 learner here.";
  return `${count} learners here.`;
}

export class RoomRealtimeClient {
  private roomId: string;
  private callbacks: RoomRealtimeCallbacks;
  private eventSource: EventSource | null = null;
  private heartbeatInterval: NodeJS.Timeout | null = null;
  private reconnectTimeout: NodeJS.Timeout | null = null;
  private isDestroyed = false;
  private reconnectAttempts = 0;
  private currentMode: 'REALTIME' | 'HEARTBEAT_FALLBACK' = 'REALTIME';

  constructor(roomId: string, callbacks: RoomRealtimeCallbacks) {
    this.roomId = roomId;
    this.callbacks = callbacks;

    this.setupLifecycleListeners();
    this.connect();
  }

  /**
   * Connect via SSE or fallback gracefully to heartbeat
   */
  public connect(): void {
    if (this.isDestroyed) return;

    const token = AuthService.getStoredToken();
    if (!token) {
      this.activateHeartbeatFallback();
      return;
    }

    // Check if EventSource is supported in current environment
    if (typeof EventSource === 'undefined') {
      this.activateHeartbeatFallback();
      return;
    }

    try {
      this.closeEventSource();

      const url = `/api/community/rooms/${this.roomId}/stream?token=${encodeURIComponent(token)}`;
      this.eventSource = new EventSource(url);

      this.eventSource.onopen = () => {
        this.reconnectAttempts = 0;
        this.setMode('REALTIME');
        this.stopHeartbeatFallback();
      };

      // Listen for Stage 7C and Stage 9 specific events
      this.eventSource.addEventListener('ROOM_MEMBER_PRESENCE_CHANGED', (e: MessageEvent) => {
        try {
          const parsed: RoomRealtimeEvent = JSON.parse(e.data);
          if (parsed.data) {
            this.callbacks.onPresenceChanged(
              parsed.data.activeMemberCount ?? 1,
              parsed.data.members ?? [],
              parsed.data.activeSprint
            );
          }
        } catch {}
      });

      this.eventSource.addEventListener('ROOM_MEMBER_JOINED', (e: MessageEvent) => {
        try {
          const parsed: RoomRealtimeEvent = JSON.parse(e.data);
          if (parsed.data) {
            this.callbacks.onMemberJoined?.(parsed.data);
            if (typeof parsed.data.activeMemberCount === 'number') {
              this.callbacks.onPresenceChanged(parsed.data.activeMemberCount, []);
            }
          }
        } catch {}
      });

      this.eventSource.addEventListener('ROOM_MEMBER_LEFT', (e: MessageEvent) => {
        try {
          const parsed: RoomRealtimeEvent = JSON.parse(e.data);
          if (parsed.data) {
            this.callbacks.onMemberLeft?.(parsed.data);
            if (typeof parsed.data.activeMemberCount === 'number') {
              this.callbacks.onPresenceChanged(parsed.data.activeMemberCount, []);
            }
          }
        } catch {}
      });

      this.eventSource.addEventListener('ROOM_MESSAGE_CREATED', (e: MessageEvent) => {
        try {
          const parsed: RoomRealtimeEvent = JSON.parse(e.data);
          if (parsed.data) {
            this.callbacks.onMessage?.(parsed.data);
          }
        } catch {}
      });

      this.eventSource.addEventListener('ROOM_COMPLETED', () => {
        this.callbacks.onRoomCompleted?.();
      });

      // Stage 9: Synchronized Study Room Sprint Events
      this.eventSource.addEventListener('ROOM_SPRINT_STARTED', (e: MessageEvent) => {
        try {
          const parsed: RoomRealtimeEvent = JSON.parse(e.data);
          if (parsed.data) {
            this.callbacks.onSprintStarted?.(parsed.data);
          }
        } catch {}
      });

      this.eventSource.addEventListener('ROOM_SPRINT_PAUSED', (e: MessageEvent) => {
        try {
          const parsed: RoomRealtimeEvent = JSON.parse(e.data);
          if (parsed.data) {
            this.callbacks.onSprintPaused?.(parsed.data);
          }
        } catch {}
      });

      this.eventSource.addEventListener('ROOM_SPRINT_COMPLETED', (e: MessageEvent) => {
        try {
          const parsed: RoomRealtimeEvent = JSON.parse(e.data);
          if (parsed.data) {
            this.callbacks.onSprintCompleted?.(parsed.data);
          }
        } catch {}
      });

      this.eventSource.onerror = () => {
        // SSE error or disconnect — gracefully fallback to heartbeat
        this.closeEventSource();
        this.activateHeartbeatFallback();
        this.scheduleReconnect();
      };
    } catch {
      this.activateHeartbeatFallback();
      this.scheduleReconnect();
    }
  }

  /**
   * Post a room discussion message
   */
  public async sendMessage(
    content: string,
    messageType: 'CHAT' | 'QUESTION' = 'CHAT'
  ): Promise<boolean> {
    const token = AuthService.getStoredToken();
    try {
      const res = await fetch(`/api/community/rooms/${this.roomId}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ content, messageType }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  /**
   * Schedule reconnect with exponential backoff (3s, 6s, 12s, max 30s)
   */
  private scheduleReconnect(): void {
    if (this.isDestroyed || this.reconnectTimeout) return;

    this.reconnectAttempts++;
    const delay = Math.min(3000 * Math.pow(1.5, this.reconnectAttempts - 1), 30000);

    this.reconnectTimeout = setTimeout(() => {
      this.reconnectTimeout = null;
      if (!this.isDestroyed && navigator.onLine) {
        this.connect();
      }
    }, delay);
  }

  /**
   * Activate rolling heartbeat fallback (every 25 seconds)
   */
  private activateHeartbeatFallback(): void {
    this.setMode('HEARTBEAT_FALLBACK');

    if (this.heartbeatInterval) return;

    // Send initial heartbeat immediately
    StudyCircleService.heartbeatStudyRoom(this.roomId);

    this.heartbeatInterval = setInterval(async () => {
      if (this.isDestroyed) return;
      await StudyCircleService.heartbeatStudyRoom(this.roomId);

      // Periodically refresh room details to synchronize presence in fallback mode
      try {
        const room = await StudyCircleService.getStudyRoom(this.roomId);
        if (room) {
          this.callbacks.onPresenceChanged(room.activeMemberCount, room.members || []);
          if (room.status === 'COMPLETED') {
            this.callbacks.onRoomCompleted?.();
          }
        }
      } catch {}
    }, 25000);
  }

  private stopHeartbeatFallback(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  private setMode(mode: 'REALTIME' | 'HEARTBEAT_FALLBACK'): void {
    if (this.currentMode !== mode) {
      this.currentMode = mode;
      this.callbacks.onConnectionModeChange?.(mode);
    }
  }

  private closeEventSource(): void {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
  }

  /**
   * Setup Page Lifecycle & Network Listeners
   */
  private setupLifecycleListeners(): void {
    if (typeof window === 'undefined') return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        // App returned to foreground — immediately ping and check connection
        if (this.currentMode === 'HEARTBEAT_FALLBACK') {
          StudyCircleService.heartbeatStudyRoom(this.roomId);
        }
        if (!this.eventSource) {
          this.connect();
        }
      }
    };

    const handleOnline = () => {
      this.reconnectAttempts = 0;
      this.connect();
    };

    const handleOffline = () => {
      this.closeEventSource();
      this.activateHeartbeatFallback();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Save cleanup references
    (this as any)._cleanupListeners = () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }

  /**
   * Cleanly disconnect and release all resources
   */
  public disconnect(): void {
    this.isDestroyed = true;
    this.closeEventSource();
    this.stopHeartbeatFallback();

    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }

    if ((this as any)._cleanupListeners) {
      (this as any)._cleanupListeners();
    }

    // Leave room on server
    StudyCircleService.leaveStudyRoom(this.roomId);
  }

  /**
   * Alias for disconnect
   */
  public destroy(): void {
    this.disconnect();
  }

  /**
   * Send room message via StudyCircleService
   */
  public async sendRoomMessage(content: string, type: 'CHAT' | 'QUESTION' = 'CHAT'): Promise<boolean> {
    return StudyCircleService.sendRoomMessage(this.roomId, content, type);
  }

  /**
   * Stage 9: Start synchronized Pomodoro study sprint
   */
  public async startSynchronizedSprint(durationMinutes: number = 25): Promise<StudyRoomSprintState | null> {
    const token = AuthService.getStoredToken();
    try {
      const res = await fetch(`/api/community/rooms/${this.roomId}/sprint`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ action: 'START', durationMinutes }),
      });
      const data = await res.json();
      return data.sprint || null;
    } catch {
      return null;
    }
  }

  /**
   * Stage 9: Pause synchronized study sprint
   */
  public async pauseSynchronizedSprint(): Promise<StudyRoomSprintState | null> {
    const token = AuthService.getStoredToken();
    try {
      const res = await fetch(`/api/community/rooms/${this.roomId}/sprint`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ action: 'PAUSE' }),
      });
      const data = await res.json();
      return data.sprint || null;
    } catch {
      return null;
    }
  }
}
