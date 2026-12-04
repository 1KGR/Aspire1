/**
 * Real-Time Exam Date & Live Clock Utilities
 * Computes live countdowns relative to the user's current system clock.
 */

export const OFFICIAL_EXAM_DATES = {
  tnpsc_g4: {
    iso: '2027-01-10',
    labelEn: '10 January 2027',
    labelTa: '10 ஜனவரி 2027',
  },
  tnpsc_g2: {
    iso: '2027-02-21',
    labelEn: '21 February 2027',
    labelTa: '21 பிப்ரவரி 2027',
  },
  tnpsc_g1: {
    iso: '2027-03-14',
    labelEn: '14 March 2027',
    labelTa: '14 மார்ச் 2027',
  },
  ssc_cgl_2026: {
    iso: '2027-01-24',
    labelEn: '24 January 2027',
    labelTa: '24 ஜனவரி 2027',
  },
} as const;

export function getDaysRemaining(isoDate: string, now: Date = new Date()): number {
  const target = new Date(`${isoDate}T09:30:00+05:30`);
  const diffMs = target.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / 86_400_000));
}

export function formatLiveDateTime(now: Date, isTamil: boolean): string {
  const datePart = now.toLocaleDateString(isTamil ? 'ta-IN' : 'en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const timePart = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  return `${datePart} • ${timePart}`;
}
