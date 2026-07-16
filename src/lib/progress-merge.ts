import type { CardReview, ProgressState } from "@/lib/types";

export const SCHEMA_VERSION = 2;

export const emptyProgress: ProgressState = {
  visited: [],
  completed: [],
  quizScores: {},
  lastTopicId: null,
  cardReviews: {},
  streak: 0,
  lastReviewDate: null,
  reviewDays: [],
  schemaVersion: SCHEMA_VERSION,
  updatedAt: null,
};

export function mergeProgress(a: ProgressState, b: ProgressState): ProgressState {
  const visited = Array.from(new Set([...a.visited, ...b.visited]));
  const completed = Array.from(new Set([...a.completed, ...b.completed]));
  const quizScores: Record<string, number> = { ...a.quizScores };
  for (const [mod, score] of Object.entries(b.quizScores)) {
    quizScores[mod] = Math.max(quizScores[mod] ?? 0, score);
  }

  const cardReviews: Record<string, CardReview> = { ...a.cardReviews };
  for (const [id, review] of Object.entries(b.cardReviews)) {
    const existing = cardReviews[id];
    if (!existing) {
      cardReviews[id] = review;
      continue;
    }
    const aTime = new Date(existing.updatedAt).getTime();
    const bTime = new Date(review.updatedAt).getTime();
    cardReviews[id] = bTime >= aTime ? review : existing;
  }

  const reviewDays = Array.from(
    new Set([...a.reviewDays, ...b.reviewDays]),
  ).sort();

  const aUpdated = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
  const bUpdated = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
  const newer = bUpdated >= aUpdated ? b : a;

  return {
    visited,
    completed,
    quizScores,
    lastTopicId: newer.lastTopicId ?? a.lastTopicId ?? b.lastTopicId,
    cardReviews,
    streak: Math.max(a.streak, b.streak),
    lastReviewDate:
      !a.lastReviewDate
        ? b.lastReviewDate
        : !b.lastReviewDate
          ? a.lastReviewDate
          : a.lastReviewDate >= b.lastReviewDate
            ? a.lastReviewDate
            : b.lastReviewDate,
    reviewDays,
    schemaVersion: SCHEMA_VERSION,
    updatedAt: newer.updatedAt ?? a.updatedAt ?? b.updatedAt,
  };
}
