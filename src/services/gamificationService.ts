/**
 * Aspire1 Gamification Service
 * Codédex-style RPG progression, daily quests, streak management,
 * and experience point (XP) architecture.
 */

import { arcadeAudio } from './arcadeAudioService';

export interface DailyQuest {
  id: string;
  titleEn: string;
  titleTa: string;
  xpReward: number;
  currentProgress: number;
  targetProgress: number;
  isCompleted: boolean;
  category: 'practice' | 'learn' | 'focus';
}

export interface GamificationState {
  xp: number;
  level: number;
  levelTitleEn: string;
  levelTitleTa: string;
  currentLevelXp: number;
  nextLevelXp: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  streakShields: number;
  dailyQuests: DailyQuest[];
  unlockedBadges: string[];
}

export interface XpEventDetail {
  amount: number;
  reason: string;
  isLevelUp: boolean;
  newLevel?: number;
}

const LEVEL_THRESHOLDS = [
  { level: 1, minXp: 0, maxXp: 150, titleEn: 'Junior Aspirant', titleTa: 'தொடக்க நிலை அஸ்பிரண்ட்' },
  { level: 2, minXp: 150, maxXp: 400, titleEn: 'VAO Track Aspirant', titleTa: 'கிராம நிர்வாக அலுவலர் பாதை' },
  { level: 3, minXp: 400, maxXp: 850, titleEn: 'Sub-Collector Track', titleTa: 'சார் ஆட்சியர் தயாரிப்பு' },
  { level: 4, minXp: 850, maxXp: 1500, titleEn: 'Deputy Collector Ready', titleTa: 'முதன்மை அலுவலர் தகுதி' },
  { level: 5, minXp: 1500, maxXp: 3000, titleEn: 'District Collector Hall of Fame', titleTa: 'மாவட்ட ஆட்சியர் மெரிட் ஹால்' },
];

const STORAGE_KEY = 'aspire1_gamification_state';

class GamificationService {
  private state: GamificationState;
  private listeners: Array<(state: GamificationState) => void> = [];

  constructor() {
    this.state = this.loadState();
    this.checkAndUpdateStreak();
    this.ensureDailyQuests();
  }

  private getTodayString(): string {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

  private loadState(): GamificationState {
    if (typeof window === 'undefined') {
      return this.getDefaultState();
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...this.getDefaultState(),
          ...parsed,
        };
      }
    } catch (e) {
      console.warn('[GamificationService] Failed to load stored state:', e);
    }

    return this.getDefaultState();
  }

  private getDefaultState(): GamificationState {
    const today = this.getTodayString();
    return {
      xp: 120,
      level: 1,
      levelTitleEn: 'Junior Aspirant',
      levelTitleTa: 'தொடக்க நிலை அஸ்பிரண்ட்',
      currentLevelXp: 120,
      nextLevelXp: 150,
      streakDays: 3,
      lastActiveDate: today,
      streakShields: 2,
      dailyQuests: this.generateDailyQuests(today),
      unlockedBadges: ['badge_first_day', 'badge_polity_explorer'],
    };
  }

  private saveState(): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      this.notifyListeners();
    } catch (e) {
      console.warn('[GamificationService] Failed to persist state:', e);
    }
  }

  private notifyListeners(): void {
    this.listeners.forEach((fn) => {
      try {
        fn(this.state);
      } catch (e) {
        console.error('[GamificationService] Listener error:', e);
      }
    });
  }

  public subscribe(listener: (state: GamificationState) => void): () => void {
    this.listeners.push(listener);
    listener(this.state);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  public getState(): GamificationState {
    return { ...this.state };
  }

  private generateDailyQuests(dateStr: string): DailyQuest[] {
    return [
      {
        id: `quest_practice_${dateStr}`,
        titleEn: 'Polity Quest: Solve 5 PYQ Questions',
        titleTa: 'அரசியலமைப்பு: 5 முந்தைய ஆண்டு வினாக்கள் பயிற்சி',
        xpReward: 50,
        currentProgress: 2,
        targetProgress: 5,
        isCompleted: false,
        category: 'practice',
      },
      {
        id: `quest_kural_${dateStr}`,
        titleEn: 'Kural Scholar: Study 1 Thirukkural & Concept',
        titleTa: 'திருக்குறள் ஆய்வு: 1 குறள் மற்றும் அதன் பொருளைப் பார்',
        xpReward: 35,
        currentProgress: 1,
        targetProgress: 1,
        isCompleted: true,
        category: 'learn',
      },
      {
        id: `quest_focus_${dateStr}`,
        titleEn: 'Deep Study Sprint: Complete 20m Focus Session',
        titleTa: 'அமைதியான வாசிப்பு: 20 நிமிடம் தொடர் பயிற்சி',
        xpReward: 60,
        currentProgress: 15,
        targetProgress: 20,
        isCompleted: false,
        category: 'focus',
      },
    ];
  }

  private ensureDailyQuests(): void {
    const today = this.getTodayString();
    const existingDate = this.state.dailyQuests?.[0]?.id.split('_').pop();

    if (!existingDate || existingDate !== today) {
      this.state.dailyQuests = this.generateDailyQuests(today);
      this.saveState();
    }
  }

  private checkAndUpdateStreak(): void {
    const today = this.getTodayString();
    if (this.state.lastActiveDate === today) return;

    const last = new Date(this.state.lastActiveDate);
    const curr = new Date(today);
    const diffTime = Math.abs(curr.getTime() - last.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      // Consecutive day!
      this.state.streakDays += 1;
      this.state.lastActiveDate = today;
      this.saveState();
    } else if (diffDays > 1) {
      // Missed days - check shield
      if (this.state.streakShields > 0) {
        this.state.streakShields -= 1;
        this.state.lastActiveDate = today;
        this.saveState();
      } else {
        this.state.streakDays = 1;
        this.state.lastActiveDate = today;
        this.saveState();
      }
    }
  }

  /**
   * Adds XP, calculates level jumps, triggers sound effects and events
   */
  public addXp(amount: number, reason: string): void {
    const oldLevel = this.state.level;
    this.state.xp += amount;

    // Determine new level
    let currentTier = LEVEL_THRESHOLDS[0];
    for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
      if (this.state.xp >= LEVEL_THRESHOLDS[i].minXp) {
        currentTier = LEVEL_THRESHOLDS[i];
        break;
      }
    }

    const isLevelUp = currentTier.level > oldLevel;
    this.state.level = currentTier.level;
    this.state.levelTitleEn = currentTier.titleEn;
    this.state.levelTitleTa = currentTier.titleTa;
    this.state.currentLevelXp = this.state.xp - currentTier.minXp;
    this.state.nextLevelXp = currentTier.maxXp - currentTier.minXp;

    this.saveState();

    // Trigger Audio & Haptics
    if (isLevelUp) {
      arcadeAudio.play('levelUp');
      arcadeAudio.haptic('success');
      this.triggerConfetti();
    } else {
      arcadeAudio.play('xpGain');
      arcadeAudio.haptic('light');
    }

    // Dispatch global CustomEvent for floating XP notifications
    if (typeof window !== 'undefined') {
      const detail: XpEventDetail = {
        amount,
        reason,
        isLevelUp,
        newLevel: isLevelUp ? this.state.level : undefined,
      };
      window.dispatchEvent(new CustomEvent('aspire1-xp-gained', { detail }));
    }
  }

  /**
   * Progresses a quest by amount
   */
  public progressQuest(questCategory: 'practice' | 'learn' | 'focus', amount: number = 1): void {
    this.ensureDailyQuests();
    let updated = false;

    this.state.dailyQuests = this.state.dailyQuests.map((q) => {
      if (q.category === questCategory && !q.isCompleted) {
        const nextProgress = Math.min(q.targetProgress, q.currentProgress + amount);
        const newlyCompleted = nextProgress >= q.targetProgress;
        if (newlyCompleted) {
          updated = true;
          this.addXp(q.xpReward, `Quest Completed: ${q.titleEn}`);
          arcadeAudio.play('fanfare');
        }
        return {
          ...q,
          currentProgress: nextProgress,
          isCompleted: newlyCompleted,
        };
      }
      return q;
    });

    if (updated) {
      this.saveState();
    }
  }

  public triggerConfetti(): void {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('aspire1-trigger-confetti'));
    }
  }
}

export const gamificationService = new GamificationService();
