"use client";

import { useEffect, useState } from "react";
import { emptyProgress, readProgress } from "@/lib/progress";
import type { ProgressState } from "@/lib/types";

export function useProgress(): ProgressState {
  const [state, setState] = useState<ProgressState>(() => ({
    ...emptyProgress,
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
