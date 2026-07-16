"use client";

import { useEffect, useState } from "react";
import { isCompleted, markCompleted } from "@/lib/progress";
import { cn } from "@/lib/cn";

type MarkLearnedProps = {
  moduleId: string;
  topicId: string;
};

export function MarkLearned({ moduleId, topicId }: MarkLearnedProps) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const sync = () => setDone(isCompleted(moduleId, topicId));
    sync();
    window.addEventListener("ogadental-progress", sync);
    return () => window.removeEventListener("ogadental-progress", sync);
  }, [moduleId, topicId]);

  return (
    <button
      type="button"
      onClick={() => {
        markCompleted(moduleId, topicId);
        setDone(true);
      }}
      className={cn(
        "flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors sm:w-auto",
        done
          ? "bg-success/15 text-success"
          : "bg-teal-600 text-white hover:bg-teal-700 active:bg-teal-800",
      )}
      aria-pressed={done}
    >
      {done ? (
        <>
          <CheckIcon />
          Learned
        </>
      ) : (
        "Mark as learned"
      )}
    </button>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12.5 10 17l9-10"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
