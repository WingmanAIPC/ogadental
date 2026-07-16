"use client";

import { useEffect, useState } from "react";
import { readProgress, type ProgressState } from "@/lib/progress";

export function useProgress(): ProgressState {
  const [state, setState] = useState<ProgressState>(() => ({
    visited: [],
    completed: [],
    quizScores: {},
    lastTopicId: null,
  }));

  useEffect(() => {
    const refresh = () => setState(readProgress());
    refresh();
    window.addEventListener("ogadental-progress", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("ogadental-progress", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return state;
}
