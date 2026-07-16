"use client";

import Link from "next/link";
import { findTopicByKey, parseTopicKey } from "@/lib/curriculum";
import { getTopicMedia } from "@/lib/enrichment";
import { pathStages } from "@/lib/path";
import { assetSrc } from "@/lib/assets";
import { getRecommendedTopicKey } from "@/lib/progress";
import { useProgress } from "@/hooks/useProgress";
import { MediaImage } from "@/components/MediaImage";
import { cn } from "@/lib/cn";

export default function PathPage() {
  const progress = useProgress();
  const recommended = getRecommendedTopicKey(
    progress.completed,
    progress.visited,
  );
  const recHit = findTopicByKey(recommended);
  const { moduleId: recMod, topicId: recTopic } = parseTopicKey(recommended);

  return (
    <div className="space-y-8 pb-4">
      <div>
        <h1 className="font-display text-3xl text-ink">Learning path</h1>
        <p className="mt-1 text-sm text-slate">
          A suggested order for beginners — everything stays open. Jump anywhere.
        </p>
      </div>

      {recHit && (
        <section className="rounded-2xl border border-teal-200/80 bg-teal-50/70 px-4 py-5 sm:px-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
            Recommended next
          </p>
          <p className="mt-1 font-display text-xl text-ink">
            {recHit.topic.title}
          </p>
          <p className="mt-0.5 text-sm text-slate">{recHit.module.title}</p>
          <Link
            href={`/learn/${recMod}/${recTopic}`}
            className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Start lesson
          </Link>
        </section>
      )}

      <div className="space-y-8">
        {pathStages.map((stage) => {
          const done = stage.keys.filter((k) =>
            progress.completed.includes(k),
          ).length;
          const total = stage.keys.length;
          const pct = total ? Math.round((done / total) * 100) : 0;

          return (
            <section key={stage.id}>
              <div className="mb-3 flex items-start gap-4">
                <CompletionRing percent={pct} />
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-2xl text-ink">
                    {stage.title}
                  </h2>
                  <p className="mt-0.5 text-sm text-slate">{stage.blurb}</p>
                  <p className="mt-1 text-xs font-semibold text-teal-700">
                    {done}/{total} complete
                  </p>
                </div>
              </div>

              <ul className="space-y-2">
                {stage.keys.map((key) => {
                  const hit = findTopicByKey(key);
                  if (!hit) return null;
                  const { moduleId, topicId } = parseTopicKey(key);
                  const media = getTopicMedia(moduleId, topicId);
                  const thumb =
                    assetSrc(media.hero ?? hit.topic.imageKey) ?? null;
                  const completed = progress.completed.includes(key);
                  const visited = progress.visited.includes(key);
                  const isRec = key === recommended;

                  return (
                    <li key={key}>
                      <Link
                        href={`/learn/${moduleId}/${topicId}`}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border bg-paper/90 px-3 py-2.5 transition-colors hover:border-teal-300",
                          isRec
                            ? "border-teal-400 ring-1 ring-teal-200"
                            : "border-line",
                        )}
                      >
                        <MediaImage
                          src={thumb}
                          alt=""
                          fit="cover"
                          aspect="1/1"
                          className="h-12 w-12 shrink-0 rounded-lg"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-ink">
                            {hit.topic.title}
                          </p>
                          <p className="truncate text-xs text-slate">
                            {hit.topic.summary}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "shrink-0 text-[11px] font-semibold",
                            completed
                              ? "text-success"
                              : visited
                                ? "text-teal-700"
                                : "text-slate/70",
                          )}
                        >
                          {completed ? "Done" : visited ? "Started" : "Open"}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function CompletionRing({ percent }: { percent: number }) {
  const r = 18;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;

  return (
    <div
      className="relative h-12 w-12 shrink-0"
      aria-label={`${percent}% complete`}
    >
      <svg width="48" height="48" viewBox="0 0 48 48" className="-rotate-90">
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke="currentColor"
          className="text-mist-deep"
          strokeWidth="4"
        />
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke="currentColor"
          className="text-teal-500 transition-[stroke-dashoffset] duration-500"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-teal-800">
        {percent}%
      </span>
    </div>
  );
}
