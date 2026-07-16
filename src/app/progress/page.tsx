"use client";

import Link from "next/link";
import { modules, totalTopicCount } from "@/lib/curriculum";
import { resetProgress } from "@/lib/progress";
import { useProgress } from "@/hooks/useProgress";
import { ContinueLearning } from "@/components/ContinueLearning";

export default function ProgressPage() {
  const progress = useProgress();
  const total = totalTopicCount();
  const completed = progress.completed.length;
  const overall = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="font-display text-3xl text-ink">Progress</h1>
        <p className="mt-1 text-sm text-slate">
          Tracked locally in your browser — no account needed.
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-paper/90 px-5 py-6">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
          Overall completion
        </p>
        <p className="mt-1 font-display text-4xl text-ink">{overall}%</p>
        <p className="mt-1 text-sm text-slate">
          {completed} of {total} topics marked learned
        </p>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-mist-deep">
          <div
            className="h-full rounded-full bg-teal-500 transition-all duration-500"
            style={{ width: `${overall}%` }}
          />
        </div>
      </div>

      <ContinueLearning />

      <section>
        <h2 className="mb-3 font-display text-xl text-ink">By module</h2>
        <ul className="space-y-3">
          {modules.map((mod) => {
            const done = mod.topics.filter((t) =>
              progress.completed.includes(`${mod.id}/${t.id}`),
            ).length;
            const pct = mod.topics.length
              ? Math.round((done / mod.topics.length) * 100)
              : 0;
            const quiz = progress.quizScores[mod.id];
            return (
              <li
                key={mod.id}
                className="rounded-2xl border border-line bg-paper/80 px-4 py-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/learn/${mod.id}`}
                      className="font-display text-lg text-ink hover:text-teal-700"
                    >
                      {mod.title}
                    </Link>
                    <p className="text-sm text-slate">
                      {done}/{mod.topics.length} topics
                      {typeof quiz === "number" ? ` · quiz ${quiz}%` : ""}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-teal-700">
                    {pct}%
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-mist-deep">
                  <div
                    className="h-full rounded-full bg-teal-500 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 font-display text-xl text-ink">Quiz scores</h2>
        <ul className="space-y-2">
          {modules.map((mod) => {
            const score = progress.quizScores[mod.id];
            return (
              <li
                key={mod.id}
                className="flex items-center justify-between rounded-xl border border-line bg-white px-4 py-3 text-sm"
              >
                <span className="font-medium text-ink">{mod.title}</span>
                <span className="font-semibold text-teal-700">
                  {typeof score === "number" ? `${score}%` : "—"}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <button
        type="button"
        onClick={() => {
          if (
            typeof window !== "undefined" &&
            window.confirm("Reset all progress on this device?")
          ) {
            resetProgress();
          }
        }}
        className="flex min-h-12 w-full items-center justify-center rounded-xl border border-coral/40 bg-coral/10 text-sm font-semibold text-coral hover:bg-coral/20"
      >
        Reset progress
      </button>
    </div>
  );
}
