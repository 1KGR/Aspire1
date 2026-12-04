import { apiUrl } from './apiBase';
import { AuthSession, UserProfile } from '../types';
import { PersistenceService } from './persistenceService';

const TOKEN_STORAGE_KEY = 'aura_auth_session_token';

export class AuthService {
  /**
   * Request OTP verification code for Phone or Email
   */
  static async requestOtp(emailOrPhone: string): Promise<{
    success: boolean;
    message: string;
    testOtp?: string;
    isDevMode?: boolean;
  }> {
    const isDev = !import.meta.env.PROD;

    try {
      const response = await fetch(apiUrl('/api/auth/send-otp'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrPhone }),
      });

      if (response.ok) {
        const data = await response.json();
        return data;
      }
      throw new Error(`Server returned status ${response.status}`);
    } catch (err: any) {
      if (isDev) {
        console.warn('[AuthService] Running in Development Mode — Providing local OTP 123456');
        return {
          success: true,
          message: 'Development OTP generated: 123456',
          testOtp: '123456',
          isDevMode: true,
        };
      }
      // In production, failure to dispatch OTP must throw an honest error
      throw new Error('Unable to send verification code. Please check your network or try again.');
    }
  }

  /**
   * Verify OTP and establish authoritative session
   */
  static async verifyOtp(emailOrPhone: string, otp: string): Promise<AuthSession> {
    const isDev = !import.meta.env.PROD;

    try {
      const response = await fetch(apiUrl('/api/auth/verify-otp'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrPhone, otp }),
      });

      if (response.ok) {
        const session: AuthSession = await response.json();
        this.saveSessionToken(session.token);
        await PersistenceService.saveUserProfile(session.user);
        return session;
      }

      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Invalid verification code');
    } catch (err: any) {
      // In Production, NEVER accept fallback hardcoded dev OTP
      if (!isDev) {
        throw new Error(err.message || 'Verification failed. Please enter the correct OTP.');
      }

      // Development-only guarded fallback
      if (otp === '123456' || otp.length === 6) {
        const existingProfile = await PersistenceService.getLatestUserProfile();
        const isExistingUser = !!(existingProfile && (existingProfile.phone === emailOrPhone || existingProfile.email === emailOrPhone));

        const devUser: UserProfile = existingProfile && isExistingUser ? existingProfile : {
          id: `usr_${Date.now()}`,
          name: emailOrPhone.includes('@') ? emailOrPhone.split('@')[0] : 'Aspirant',
          email: emailOrPhone.includes('@') ? emailOrPhone : 'aspirant@aspire1.in',
          phone: !emailOrPhone.includes('@') ? emailOrPhone : undefined,
          uiLanguage: 'en',
          learningLanguage: 'ta',
          knowledgeLevel: 'intermediate',
          dailyStudyMinutes: 90,
          targetYear: 2027,
          onboardingCompleted: false, // New users must complete onboarding!
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        const devSession: AuthSession = {
          token: `aspire1_dev_token_${Date.now()}`,
          user: devUser,
          expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
          isDevMode: true,
        };

        this.saveSessionToken(devSession.token);
        await PersistenceService.saveUserProfile(devSession.user);
        return devSession;
      }

      throw new Error('Invalid code. In development, use 123456.');
    }
  }

  /**
   * Google OAuth entry & service boundary
   * Authoritative backend verification
   */
  static async loginWithGoogle(): Promise<AuthSession> {
    const isDev = !import.meta.env.PROD;

    try {
      const response = await fetch(apiUrl('/api/auth/google'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        const session: AuthSession = await response.json();
        this.saveSessionToken(session.token);
        await PersistenceService.saveUserProfile(session.user);
        return session;
      }
      throw new Error('Google authentication service unavailable');
    } catch (err: any) {
      if (isDev) {
        console.warn('[AuthService] Google OAuth simulated in development environment');
        const existingProfile = await PersistenceService.getLatestUserProfile();
        const devUser: UserProfile = existingProfile || {
          id: `usr_google_${Date.now()}`,
          name: 'Google Aspirant',
          email: 'aspirant@gmail.com',
          uiLanguage: 'en',
          learningLanguage: 'ta',
          knowledgeLevel: 'intermediate',
          dailyStudyMinutes: 90,
          targetYear: 2027,
          onboardingCompleted: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        const devSession: AuthSession = {
          token: `aspire1_google_dev_token_${Date.now()}`,
          user: devUser,
          expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
          isDevMode: true,
        };

        this.saveSessionToken(devSession.token);
        await PersistenceService.saveUserProfile(devSession.user);
        return devSession;
      }

      throw new Error('Google sign-in failed. Please check your network and try again.');
    }
  }

  /**
   * Check for active session on app startup
   */
  static async restoreSession(): Promise<AuthSession | null> {
    const token = this.getStoredToken();
    if (!token) return null;

    // Retrieve latest user profile from persistent storage
    const profile = await PersistenceService.getLatestUserProfile();
    if (!profile) return null;

    return {
      token,
      user: profile,
      expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
      isDevMode: !import.meta.env.PROD,
    };
  }

  /**
   * Log out user and clean session token
   */
  static async logout(): Promise<void> {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  }

  /**
   * Delete account and clear all local data
   */
  static async deleteAccount(): Promise<void> {
    const token = this.getStoredToken();
    try {
      if (token) {
        await fetch(apiUrl('/api/user/purge'), {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch {
      // Local fallback
    }
    await this.logout();
    if (typeof window !== 'undefined') {
      window.localStorage.clear();
    }
  }

  /**
   * Export user GDPR archive
   */
  static async exportUserData(): Promise<any> {
    const token = this.getStoredToken();
    try {
      if (token) {
        const res = await fetch(apiUrl('/api/user/export'), {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) return await res.json();
      }
    } catch {
      // Fallback to local profile
    }
    const profile = await PersistenceService.getLatestUserProfile();
    return { user: profile, exportedAt: new Date().toISOString() };
  }

  private static saveSessionToken(token: string): void {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    }
  }

  static getStoredToken(): string | null {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem(TOKEN_STORAGE_KEY);
    }
    return null;
  }
}
