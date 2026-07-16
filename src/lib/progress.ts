"use client";

import type { CardReview, ProgressState } from "@/lib/types";
import { getAllFlashcards } from "@/lib/enrichment";
import { learningPath } from "@/lib/path";
import {
  emptyProgress,
  mergeProgress,
  SCHEMA_VERSION,
} from "@/lib/progress-merge";
import {
  freshCardReview,
  isDue,
  nextStreak,
  scheduleReview,
  todayKey,
  type ReviewResult,
} from "@/lib/review";

export type { ProgressState } from "@/lib/types";
export { emptyProgress, mergeProgress, SCHEMA_VERSION };

const KEY = "ogadental-progress-v1";

function topicKey(moduleId: string, topicId: string) {
  return `${moduleId}/${topicId}`;
}

function migrate(raw: Partial<ProgressState> & Record<string, unknown>): ProgressState {
  return {
    visited: Array.isArray(raw.visited) ? raw.visited : [],
    completed: Array.isArray(raw.completed) ? raw.completed : [],
    quizScores:
      raw.quizScores && typeof raw.quizScores === "object" ? raw.quizScores : {},
    lastTopicId: typeof raw.lastTopicId === "string" ? raw.lastTopicId : null,
    cardReviews:
      raw.cardReviews && typeof raw.cardReviews === "object"
        ? (raw.cardReviews as Record<string, CardReview>)
        : {},
    streak: typeof raw.streak === "number" ? raw.streak : 0,
    lastReviewDate:
      typeof raw.lastReviewDate === "string" ? raw.lastReviewDate : null,
    reviewDays: Array.isArray(raw.reviewDays) ? raw.reviewDays : [],
    schemaVersion: SCHEMA_VERSION,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : null,
  };
}

export function readProgress(): ProgressState {
  if (typeof window === "undefined") return { ...emptyProgress };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...emptyProgress };
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return migrate(parsed);
  } catch {
    return { ...emptyProgress };
  }
}

export function writeProgress(state: ProgressState) {
  const next: ProgressState = {
    ...state,
    schemaVersion: SCHEMA_VERSION,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("ogadental-progress"));
  return next;
}

export function markVisited(moduleId: string, topicId: string) {
  const state = readProgress();
  const key = topicKey(moduleId, topicId);
  if (!state.visited.includes(key)) state.visited.push(key);
  state.lastTopicId = key;
  return writeProgress(state);
}

export function markCompleted(moduleId: string, topicId: string) {
  const state = readProgress();
  const key = topicKey(moduleId, topicId);
  if (!state.visited.includes(key)) state.visited.push(key);
  if (!state.completed.includes(key)) state.completed.push(key);
  state.lastTopicId = key;
  return writeProgress(state);
}

export function saveQuizScore(moduleId: string, percent: number) {
  const state = readProgress();
  const prev = state.quizScores[moduleId] ?? 0;
  state.quizScores[moduleId] = Math.max(prev, percent);
  return writeProgress(state);
}

export function isCompleted(
  moduleId: string,
  topicId: string,
  state?: ProgressState,
) {
  const s = state ?? readProgress();
  return s.completed.includes(topicKey(moduleId, topicId));
}

export function isVisited(
  moduleId: string,
  topicId: string,
  state?: ProgressState,
) {
  const s = state ?? readProgress();
  return s.visited.includes(topicKey(moduleId, topicId));
}

export function resetProgress() {
  return writeProgress({ ...emptyProgress });
}

export function rateCard(cardId: string, result: ReviewResult) {
  const state = readProgress();
  const prev = state.cardReviews[cardId];
  state.cardReviews[cardId] = scheduleReview(cardId, prev, result);
  return writeProgress(state);
}

export function getDueCards(limit = 5, state?: ProgressState) {
  const s = state ?? readProgress();
  const now = new Date();
  const cards = getAllFlashcards();

  const due = cards.filter((card) => {
    const review = s.cardReviews[card.id];
    if (!review) return true;
    return isDue(review, now);
  });

  // Prefer unseen / again cards, then soonest due
  due.sort((a, b) => {
    const ra = s.cardReviews[a.id] ?? freshCardReview(a.id, now);
    const rb = s.cardReviews[b.id] ?? freshCardReview(b.id, now);
    const againBoost = (r: CardReview) => (r.lastResult === "again" ? -1 : 0);
    return (
      againBoost(ra) - againBoost(rb) ||
      new Date(ra.dueAt).getTime() - new Date(rb.dueAt).getTime()
    );
  });

  return due.slice(0, limit);
}

export function recordDailyReviewComplete(state?: ProgressState) {
  const s = state ? { ...state } : readProgress();
  const today = todayKey();
  const { streak, lastReviewDate, isNewDay } = nextStreak(
    s.streak,
    s.lastReviewDate,
    today,
  );
  s.streak = streak;
  s.lastReviewDate = lastReviewDate;
  if (isNewDay && !s.reviewDays.includes(today)) {
    s.reviewDays = [...s.reviewDays, today];
  }
  return writeProgress(s);
}

/** First unfinished topic on the beginner path, else first unvisited, else first path item. */
export function getRecommendedTopicKey(
  completed: string[],
  visited: string[] = [],
): string {
  const unfinished = learningPath.find((key) => !completed.includes(key));
  if (unfinished) return unfinished;

  const unvisited = learningPath.find((key) => !visited.includes(key));
  if (unvisited) return unvisited;

  return learningPath[0] ?? "anatomy/layers";
}

