/**
 * ASPIRE1 — SPOKEN LEARNING & TEACHER VOICE SERVICE (STAGE 5)
 *
 * Implements clean voice abstraction over standard Web Speech API:
 * - SpeechSynthesis for teacher voice output (bilingual EN/TA).
 * - SpeechRecognition for student voice input.
 * - Handles interruptions: student speaking halts active teacher voice immediately.
 * - Non-blocking: voice is strictly an enhancement; all answers are represented in text.
 * - Zero-fake: reports true API availability and never simulates imaginary speech.
 */

import { TeacherVoiceState } from '../types/teacher';

export interface VoiceCapabilityState {
  speechSynthesisSupported: boolean;
  speechRecognitionSupported: boolean;
  liveStreamingSupported: boolean; // Reserved for bidirectional streaming (e.g. Gemini Live)
  isMuted: boolean;
  permissionStatus: 'prompt' | 'granted' | 'denied' | 'unsupported';
}

export type VoiceStateListener = (state: TeacherVoiceState, message?: string) => void;
export type TranscriptListener = (transcript: string, isFinal: boolean) => void;

class TeacherVoiceService {
  private currentState: TeacherVoiceState = 'READY';
  private stateListeners: Set<VoiceStateListener> = new Set();
  private transcriptListeners: Set<TranscriptListener> = new Set();
  private recognitionInstance: any = null;
  private isMuted: boolean = false;
  private permissionStatus: 'prompt' | 'granted' | 'denied' | 'unsupported' = 'prompt';

  constructor() {
    this.initCapabilities();
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof navigator !== 'undefined';
  }

  private initCapabilities(): void {
    if (!this.isBrowser()) {
      this.permissionStatus = 'unsupported';
      return;
    }

    const hasRecognition = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
    if (!hasRecognition) {
      this.permissionStatus = 'unsupported';
    }
  }

  public getSupportState(): VoiceCapabilityState {
    if (!this.isBrowser()) {
      return {
        speechSynthesisSupported: false,
        speechRecognitionSupported: false,
        liveStreamingSupported: false,
        isMuted: this.isMuted,
        permissionStatus: 'unsupported',
      };
    }

    const synthSupported = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance !== 'undefined';
    const recSupported = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;

    return {
      speechSynthesisSupported: synthSupported,
      speechRecognitionSupported: recSupported,
      liveStreamingSupported: false, // Honesty: browser Web Speech is currently active, streaming reserved
      isMuted: this.isMuted,
      permissionStatus: this.permissionStatus,
    };
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (muted) {
      this.stopSpeaking();
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public getCurrentState(): TeacherVoiceState {
    return this.currentState;
  }

  public onStateChange(listener: VoiceStateListener): () => void {
    this.stateListeners.add(listener);
    return () => this.stateListeners.delete(listener);
  }

  public onTranscript(listener: TranscriptListener): () => void {
    this.transcriptListeners.add(listener);
    return () => this.transcriptListeners.delete(listener);
  }

  private setState(state: TeacherVoiceState, message?: string): void {
    this.currentState = state;
    this.stateListeners.forEach((l) => l(state, message));
  }

  /**
   * Speak pedagogical explanation using SpeechSynthesis
   */
  public async speak(text: string, language: 'en' | 'ta' = 'en'): Promise<void> {
    if (this.isMuted) return;
    if (!this.isBrowser()) return;
    if (!('speechSynthesis' in window)) return;

    // Interrupt any active speech before starting new utterance
    this.stopSpeaking();

    // Clean markdown formatting before sending to speech synthesis
    const cleanText = text
      .replace(/[*#_`\[\]]/g, '')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/<[^>]*>/g, '')
      .trim();

    if (!cleanText) return;

    return new Promise((resolve) => {
      try {
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
        utterance.rate = language === 'ta' ? 0.95 : 1.0;
        utterance.pitch = 1.0;

        // Try selecting an appropriate voice if available
        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) {
          const matchingVoice = voices.find((v) =>
            language === 'ta'
              ? v.lang.startsWith('ta')
              : v.lang.startsWith('en-IN') || v.lang.startsWith('en')
          );
          if (matchingVoice) {
            utterance.voice = matchingVoice;
          }
        }

        utterance.onstart = () => {
          this.setState('TEACHING');
        };

        utterance.onend = () => {
          this.setState('READY');
          resolve();
        };

        utterance.onerror = (e) => {
          // If canceled intentionally by stop(), don't report error
          if (e.error === 'canceled' || e.error === 'interrupted') {
            this.setState('READY');
            resolve();
            return;
          }
          console.warn('[TeacherVoiceService] Speech error:', e);
          this.setState('ERROR', `Voice playback: ${e.error}`);
          resolve();
        };

        window.speechSynthesis.speak(utterance);
      } catch (err: any) {
        console.warn('[TeacherVoiceService] Speak exception:', err);
        this.setState('READY');
        resolve();
      }
    });
  }

  /**
   * Stop active speech output
   */
  public stopSpeaking(): void {
    if (this.isBrowser() && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    if (this.currentState === 'TEACHING') {
      this.setState('READY');
    }
  }

  /**
   * Pause speech synthesis
   */
  public pause(): void {
    if (this.isBrowser() && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.pause();
        this.setState('PAUSED');
      } catch {}
    }
  }

  /**
   * Resume speech synthesis
   */
  public resume(): void {
    if (this.isBrowser() && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.resume();
        this.setState('TEACHING');
      } catch {}
    }
  }

  /**
   * Listen to student voice input via SpeechRecognition
   * Interruption guarantee: Automatically stops teacher speech if student speaks.
   */
  public startListening(language: 'en' | 'ta' = 'en'): void {
    if (!this.isBrowser()) {
      this.setState('ERROR', 'Voice input is not supported in this environment');
      return;
    }

    const SpeechRecClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecClass) {
      this.setState('ERROR', 'Speech recognition is not supported in this browser');
      this.permissionStatus = 'unsupported';
      return;
    }

    // INTERRUPT TEACHER: If teacher was speaking, stop immediately
    this.stopSpeaking();

    // Stop existing instance if running
    this.stopListening();

    try {
      this.recognitionInstance = new SpeechRecClass();
      this.recognitionInstance.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
      this.recognitionInstance.continuous = false;
      this.recognitionInstance.interimResults = true;

      this.recognitionInstance.onstart = () => {
        this.permissionStatus = 'granted';
        this.setState('LISTENING');
      };

      this.recognitionInstance.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcriptPiece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcriptPiece;
          } else {
            interimTranscript += transcriptPiece;
          }
        }

        const effective = finalTranscript || interimTranscript;
        if (effective) {
          this.transcriptListeners.forEach((l) => l(effective, !!finalTranscript));
        }

        if (finalTranscript) {
          this.setState('PROCESSING');
        }
      };

      this.recognitionInstance.onerror = (event: any) => {
        console.warn('[TeacherVoiceService] Recognition error:', event.error);
        if (event.error === 'not-allowed') {
          this.permissionStatus = 'denied';
          this.setState('ERROR', 'Microphone permission denied. You can still type your questions.');
        } else if (event.error === 'no-speech') {
          this.setState('READY');
        } else {
          this.setState('ERROR', `Voice error: ${event.error}`);
        }
      };

      this.recognitionInstance.onend = () => {
        if (this.currentState === 'LISTENING') {
          this.setState('READY');
        }
      };

      this.recognitionInstance.start();
    } catch (err: any) {
      console.warn('[TeacherVoiceService] Failed to start recognition:', err);
      this.setState('ERROR', err.message || 'Could not start microphone');
    }
  }

  /**
   * Stop active listening
   */
  public stopListening(): void {
    if (this.recognitionInstance) {
      try {
        this.recognitionInstance.stop();
      } catch {}
      this.recognitionInstance = null;
    }
    if (this.currentState === 'LISTENING') {
      this.setState('READY');
    }
  }

  /**
   * Stop all voice activity (both speech synthesis and recognition)
   */
  public stop(): void {
    this.stopSpeaking();
    this.stopListening();
  }

  /**
   * Toggle mute state and stop active speech if muting
   */
  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  /**
   * Stage 9: Socratic Lesson Step Speech Synthesis helper
   */
  public async speakLessonStep(text: string, language: 'en' | 'ta' = 'en'): Promise<void> {
    return this.speak(text, language);
  }

  /**
   * Stage 9: Socratic Voice Doubt Listener helper
   */
  public listenForDoubt(language: 'en' | 'ta' = 'en'): void {
    this.startListening(language);
  }

  /**
   * Voice interruption: student speech immediately halts teacher audio
   */
  public autoStopOnStudentSpeech(): void {
    this.stop();
  }
}

export const teacherVoiceService = new TeacherVoiceService();
