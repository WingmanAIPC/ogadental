"use client";

export type ProgressState = {
  visited: string[];
  completed: string[];
  quizScores: Record<string, number>;
  lastTopicId: string | null;
};

const KEY = "ogadental-progress-v1";

const empty: ProgressState = {
  visited: [],
  completed: [],
  quizScores: {},
  lastTopicId: null,
};

function topicKey(moduleId: string, topicId: string) {
  return `${moduleId}/${topicId}`;
}

export function readProgress(): ProgressState {
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as ProgressState;
    return {
      visited: parsed.visited ?? [],
      completed: parsed.completed ?? [],
      quizScores: parsed.quizScores ?? {},
      lastTopicId: parsed.lastTopicId ?? null,
    };
  } catch {
    return empty;
  }
}

function writeProgress(state: ProgressState) {
  localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new Event("ogadental-progress"));
}

export function markVisited(moduleId: string, topicId: string) {
  const state = readProgress();
  const key = topicKey(moduleId, topicId);
  if (!state.visited.includes(key)) state.visited.push(key);
  state.lastTopicId = key;
  writeProgress(state);
  return state;
}

export function markCompleted(moduleId: string, topicId: string) {
  const state = readProgress();
  const key = topicKey(moduleId, topicId);
  if (!state.visited.includes(key)) state.visited.push(key);
  if (!state.completed.includes(key)) state.completed.push(key);
  state.lastTopicId = key;
  writeProgress(state);
  return state;
}

export function saveQuizScore(moduleId: string, percent: number) {
  const state = readProgress();
  const prev = state.quizScores[moduleId] ?? 0;
  state.quizScores[moduleId] = Math.max(prev, percent);
  writeProgress(state);
  return state;
}

export function isCompleted(moduleId: string, topicId: string, state?: ProgressState) {
  const s = state ?? readProgress();
  return s.completed.includes(topicKey(moduleId, topicId));
}

export function isVisited(moduleId: string, topicId: string, state?: ProgressState) {
  const s = state ?? readProgress();
  return s.visited.includes(topicKey(moduleId, topicId));
}

export function resetProgress() {
  writeProgress({ ...empty });
}
