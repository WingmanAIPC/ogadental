"use client";

import { useState } from "react";
import Link from "next/link";
import { resolveRelated, type Spec } from "@/lib/curriculum";
import { cn } from "@/lib/cn";

type TopicExplorerProps = {
  title: string;
  specs: Spec[];
  related?: string[];
  moduleId: string;
};

export function TopicExplorer({
  title,
  specs,
  related = [],
  moduleId,
}: TopicExplorerProps) {
  const [open, setOpen] = useState<number | null>(specs.length ? 0 : null);

  return (
    <div className="space-y-4 rounded-2xl border border-line bg-paper/80 p-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
          Explorer
        </p>
        <h3 className="mt-1 font-display text-xl text-ink">{title}</h3>
        <p className="mt-1 text-sm text-slate">
          Tap a spec chip to expand clinical detail.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {specs.map((spec, i) => {
          const active = open === i;
          return (
            <button
              key={`${spec.label}-${i}`}
              type="button"
              onClick={() => setOpen(active ? null : i)}
              className={cn(
                "min-h-11 rounded-xl border px-3.5 py-2 text-left text-sm font-semibold transition-colors",
                active
                  ? "border-teal-600 bg-teal-600 text-white"
                  : "border-line bg-mist text-ink hover:border-teal-300 hover:bg-teal-50",
              )}
              aria-expanded={active}
            >
              {spec.label}
            </button>
          );
        })}
      </div>

      {open !== null && specs[open] && (
        <div
          className="rounded-xl border border-teal-200 bg-teal-50/70 px-4 py-3"
          aria-live="polite"
        >
          <p className="text-sm font-semibold text-teal-800">
            {specs[open].label}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate">
            {specs[open].value}
          </p>
        </div>
      )}

      {related.length > 0 && (
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate">
            Related topics
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {related.map((ref) => {
              const hit = resolveRelated(moduleId, ref);
              if (!hit) return null;
              return (
                <li key={`${hit.moduleId}/${hit.topicId}`}>
                  <Link
                    href={`/learn/${hit.moduleId}/${hit.topicId}`}
                    className="inline-flex min-h-10 items-center rounded-lg border border-line bg-white px-3 text-sm font-medium text-teal-700 transition-colors hover:border-teal-300 hover:bg-teal-50"
                  >
                    {hit.topic.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
