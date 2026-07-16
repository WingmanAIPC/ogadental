export type Spec = { label: string; value: string };

export type Source = {
  title: string;
  org: string;
  url: string;
};

export type Flashcard = {
  id: string;
  front: string;
  back: string;
  imageKey?: string;
  topicKey: string;
};

export type ProcedureStep = {
  title: string;
  body: string;
  imageKey?: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  answerIndex: number;
  explain: string;
};

export type TopicMedia = {
  hero?: string;
  details?: string[];
  videoKey?: string;
};

export type Topic = {
  id: string;
  title: string;
  summary: string;
  what: string;
  why: string;
  how: string;
  specs: Spec[];
  /** Prefer `moduleId/topicId`; bare topic IDs resolve within the same module. */
  related: string[];
  interactive?: "tooth-chart" | "anatomy-hotspots" | "explorer" | "stepper";
  steps?: ProcedureStep[];
  imageKey?: string;
  detailKeys?: string[];
  videoKey?: string;
  minutes?: number;
  sources?: Source[];
  flashcards?: Flashcard[];
};

export type Module = {
  id: string;
  title: string;
  short: string;
  blurb: string;
  accent: string;
  coverKey: string;
  topics: Topic[];
  quiz: QuizQuestion[];
};

export type CardReview = {
  cardId: string;
  ease: number;
  intervalDays: number;
  dueAt: string;
  lastResult: "again" | "got-it" | null;
  updatedAt: string;
};

export type ProgressState = {
  visited: string[];
  completed: string[];
  quizScores: Record<string, number>;
  lastTopicId: string | null;
  cardReviews: Record<string, CardReview>;
  streak: number;
  lastReviewDate: string | null;
  reviewDays: string[];
  schemaVersion: number;
  updatedAt: string | null;
};
