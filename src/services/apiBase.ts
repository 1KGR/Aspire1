/**
 * Returns the base URL for all API calls.
 * - Dev / same-origin (Render): empty string → relative /api/...
 * - Vercel frontend pointing to Render backend: VITE_API_URL env var
 */
export const API_BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

export function apiUrl(path: string): string {
  return `${API_BASE}${path}`;
}
