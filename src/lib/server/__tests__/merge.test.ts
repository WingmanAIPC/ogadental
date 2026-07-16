import assert from "node:assert/strict";
import { emptyProgress, mergeProgress } from "@/lib/progress-merge";

const a = {
  ...emptyProgress,
  visited: ["anatomy/layers"],
  completed: ["anatomy/layers"],
  quizScores: { anatomy: 50 },
  streak: 2,
  lastReviewDate: "2026-07-10",
  updatedAt: "2026-07-10T10:00:00.000Z",
};

const b = {
  ...emptyProgress,
  visited: ["anatomy/tooth-types"],
  completed: [],
  quizScores: { anatomy: 80, instruments: 60 },
  streak: 1,
  lastReviewDate: "2026-07-11",
  cardReviews: {
    "anatomy/layers::name": {
      cardId: "anatomy/layers::name",
      ease: 2.5,
      intervalDays: 1,
      dueAt: "2026-07-12T00:00:00.000Z",
      lastResult: "got-it" as const,
      updatedAt: "2026-07-11T12:00:00.000Z",
    },
  },
  updatedAt: "2026-07-11T12:00:00.000Z",
};

const merged = mergeProgress(a, b);
assert.equal(merged.visited.length, 2);
assert.deepEqual(merged.completed, ["anatomy/layers"]);
assert.equal(merged.quizScores.anatomy, 80);
assert.equal(merged.quizScores.instruments, 60);
assert.equal(merged.streak, 2);
assert.equal(merged.lastReviewDate, "2026-07-11");
assert.ok(merged.cardReviews["anatomy/layers::name"]);
console.log("mergeProgress ok");
