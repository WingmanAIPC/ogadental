"use client";

import Link from "next/link";
import type { Topic } from "@/lib/curriculum";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/cn";

type TopicListProps = {
  moduleId: string;
  topics: Topic[];
};

export function TopicList({ moduleId, topics }: TopicListProps) {
  const progress = useProgress();

  return (
    <ul className="space-y-2">
      {topics.map((topic, i) => {
        const key = `${moduleId}/${topic.id}`;
        const completed = progress.completed.includes(key);
        const visited = progress.visited.includes(key);
        return (
          <li key={topic.id}>
            <Link
              href={`/learn/${moduleId}/${topic.id}`}
              className={cn(
                "flex min-h-14 items-start gap-3 rounded-xl border px-4 py-3 transition-colors",
                completed
                  ? "border-success/30 bg-success/5"
                  : "border-line bg-paper/80 hover:border-teal-300 hover:bg-teal-50/50",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                  completed
                    ? "bg-success text-white"
                    : visited
                      ? "bg-teal-100 text-teal-700"
                      : "bg-mist-deep text-slate",
                )}
              >
                {completed ? "✓" : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-ink">{topic.title}</span>
                <span className="mt-0.5 block text-sm text-slate">
                  {topic.summary}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
