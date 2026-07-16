"use client";

import Link from "next/link";
import { getTopic, parseTopicKey } from "@/lib/curriculum";
import { useProgress } from "@/hooks/useProgress";

export function ContinueLearning() {
  const progress = useProgress();
  if (!progress.lastTopicId) return null;

  const { moduleId, topicId } = parseTopicKey(progress.lastTopicId);
  const result = getTopic(moduleId, topicId);
  if (!result) return null;

  const { module, topic } = result;

  return (
    <div className="reveal rounded-2xl border border-teal-200/80 bg-teal-50/70 px-4 py-4 sm:px-5">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
        Continue learning
      </p>
      <p className="mt-1 font-display text-lg text-ink">{topic.title}</p>
      <p className="mt-0.5 text-sm text-slate">{module.title}</p>
      <Link
        href={`/learn/${moduleId}/${topicId}`}
        className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
      >
        Resume lesson
      </Link>
    </div>
  );
}
