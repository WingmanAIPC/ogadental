"use client";

import Link from "next/link";
import { modules } from "@/lib/curriculum";
import { useProgress } from "@/hooks/useProgress";

export default function QuizzesPage() {
  const progress = useProgress();

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="font-display text-3xl text-ink">Quizzes</h1>
        <p className="mt-1 text-sm text-slate">
          Test each module. Best scores are saved on this device.
        </p>
      </div>

      <ul className="space-y-3">
        {modules.map((mod) => {
          const score = progress.quizScores[mod.id];
          return (
            <li key={mod.id}>
              <Link
                href={`/quiz/${mod.id}`}
                className="flex min-h-16 items-center justify-between gap-3 rounded-2xl border border-line bg-paper/80 px-4 py-4 transition-colors hover:border-teal-300 hover:bg-teal-50/50"
              >
                <span>
                  <span className="block font-display text-lg text-ink">
                    {mod.title}
                  </span>
                  <span className="text-sm text-slate">
                    {mod.quiz.length} questions
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  {typeof score === "number" ? (
                    <>
                      <span className="block text-lg font-semibold text-teal-700">
                        {score}%
                      </span>
                      <span className="text-[11px] font-medium text-slate">
                        Best score
                      </span>
                    </>
                  ) : (
                    <span className="text-sm font-semibold text-teal-600">
                      Start →
                    </span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
