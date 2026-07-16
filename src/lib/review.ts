import type { CardReview } from "@/lib/types";

export type ReviewResult = "again" | "got-it";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Interval ladder for successful recalls (days). */
export const GOT_IT_INTERVALS = [1, 3, 7, 14] as const;

export function todayKey(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}

export function parseDateKey(key: string): Date {
  return new Date(`${key}T12:00:00.000Z`);
}

export function daysBetween(a: string, b: string): number {
  const ms = parseDateKey(b).getTime() - parseDateKey(a).getTime();
  return Math.round(ms / DAY_MS);
}

export function isDue(review: CardReview, now = new Date()): boolean {
  return new Date(review.dueAt).getTime() <= now.getTime();
}

export function nextIntervalDays(
  currentInterval: number,
  result: ReviewResult,
): number {
  if (result === "again") return 0.5;
  const idx = GOT_IT_INTERVALS.findIndex((d) => d > currentInterval);
  if (idx === -1) return GOT_IT_INTERVALS[GOT_IT_INTERVALS.length - 1];
  if (currentInterval < GOT_IT_INTERVALS[0]) return GOT_IT_INTERVALS[0];
  return GOT_IT_INTERVALS[idx];
}

export function nextEase(currentEase: number, result: ReviewResult): number {
  if (result === "again") return Math.max(1.3, currentEase - 0.2);
  return Math.min(2.5, currentEase + 0.05);
}

export function scheduleReview(
  cardId: string,
  prev: CardReview | undefined,
  result: ReviewResult,
  now = new Date(),
): CardReview {
  const ease = nextEase(prev?.ease ?? 2.0, result);
  const intervalDays = nextIntervalDays(prev?.intervalDays ?? 0, result);
  const dueAt = new Date(now.getTime() + intervalDays * DAY_MS).toISOString();

  return {
    cardId,
    ease,
    intervalDays,
    dueAt,
    lastResult: result,
    updatedAt: now.toISOString(),
  };
}

/** Fresh card with no review history — due immediately. */
export function freshCardReview(cardId: string, now = new Date()): CardReview {
  return {
    cardId,
    ease: 2.0,
    intervalDays: 0,
    dueAt: now.toISOString(),
    lastResult: null,
    updatedAt: now.toISOString(),
  };
}

/**
 * Streak rules:
 * - same calendar day already counted → keep streak
 * - yesterday → streak + 1
 * - gap > 1 day → reset to 1
 * - first ever → 1
 */
export function nextStreak(
  streak: number,
  lastReviewDate: string | null,
  today = todayKey(),
): { streak: number; lastReviewDate: string; isNewDay: boolean } {
  if (lastReviewDate === today) {
    return { streak: Math.max(1, streak), lastReviewDate: today, isNewDay: false };
  }
  if (!lastReviewDate) {
    return { streak: 1, lastReviewDate: today, isNewDay: true };
  }
  const gap = daysBetween(lastReviewDate, today);
  if (gap === 1) {
    return { streak: streak + 1, lastReviewDate: today, isNewDay: true };
  }
  return { streak: 1, lastReviewDate: today, isNewDay: true };
}
