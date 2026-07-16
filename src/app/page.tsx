"use client";

import Link from "next/link";
import { modules, findTopicByKey, parseTopicKey } from "@/lib/curriculum";
import { moduleCover, assetSrc } from "@/lib/assets";
import { getTopicMedia } from "@/lib/enrichment";
import { getDueCards, getRecommendedTopicKey } from "@/lib/progress";
import { useProgress } from "@/hooks/useProgress";
import { MediaImage } from "@/components/MediaImage";
import { ContinueLearning } from "@/components/ContinueLearning";
import { StreakBadge } from "@/components/StreakBadge";

export default function HomePage() {
  const progress = useProgress();
  const recommendedKey = getRecommendedTopicKey(
    progress.completed,
    progress.visited,
  );
  const recommended = findTopicByKey(recommendedKey);
  const { moduleId: recMod, topicId: recTopic } =
    parseTopicKey(recommendedKey);
  const recMedia = getTopicMedia(recMod, recTopic);
  const recThumb =
    assetSrc(recMedia.hero ?? recommended?.topic.imageKey) ?? null;
  const dueCount = getDueCards(5, progress).length;

  return (
    <div className="space-y-8 pb-4">
      <section className="reveal relative overflow-hidden rounded-3xl border border-line/60">
        <div className="absolute inset-0">
          <MediaImage
            src="/images/brand/hero.jpg"
            alt="Modern dental operatory"
            aspect="16/9"
            fit="cover"
            className="h-full min-h-[14rem] rounded-none sm:min-h-[16rem]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/35 to-teal-800/20" />
        </div>
        <div className="relative flex min-h-[14rem] flex-col justify-end px-5 py-6 sm:min-h-[16rem] sm:px-8 sm:py-8">
          <p className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Ogadental
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
            Welcome back, Ogabek — keep building clinic-ready fluency.
          </p>
        </div>
      </section>

      {recommended && (
        <section className="reveal reveal-delay-1 rounded-2xl border border-teal-200/80 bg-teal-50/70 px-4 py-4 sm:px-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
            Next recommended lesson
          </p>
          <div className="mt-3 flex items-center gap-3">
            <MediaImage
              src={recThumb}
              alt=""
              fit="cover"
              aspect="1/1"
              className="h-16 w-16 shrink-0 rounded-xl"
            />
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg text-ink">
                {recommended.topic.title}
              </p>
              <p className="text-sm text-slate">{recommended.module.title}</p>
            </div>
          </div>
          <Link
            href={`/learn/${recMod}/${recTopic}`}
            className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
          >
            Open lesson
          </Link>
        </section>
      )}

      <section className="reveal reveal-delay-1 rounded-2xl border border-line bg-paper/90 px-4 py-4 sm:px-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
              Today’s review
            </p>
            <p className="mt-1 font-display text-lg text-ink">
              {dueCount > 0
                ? `${dueCount} card${dueCount === 1 ? "" : "s"} waiting`
                : "A quick refresh keeps you sharp"}
            </p>
            <p className="mt-0.5 text-sm text-slate">
              Five minutes — image-first flashcards.
            </p>
          </div>
          <StreakBadge streak={progress.streak} size="md" />
        </div>
        <Link
          href="/review"
          className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl border border-teal-300 bg-white px-4 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-50"
        >
          Start review
        </Link>
      </section>

      <ContinueLearning />

      <section className="reveal reveal-delay-2">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl text-ink">Explore modules</h2>
            <p className="mt-1 text-sm text-slate">
              Browse freely, or follow the path.
            </p>
          </div>
          <Link
            href="/path"
            className="text-sm font-semibold text-teal-700 hover:text-teal-600"
          >
            View path
          </Link>
        </div>
        <ul className="mt-4 space-y-2">
          {modules.map((mod) => (
            <li key={mod.id}>
              <Link
                href={`/learn/${mod.id}`}
                className="group flex items-center gap-3 rounded-xl border border-line bg-paper/80 px-3 py-2.5 transition-colors hover:border-teal-300"
              >
                <MediaImage
                  src={moduleCover[mod.id]}
                  alt=""
                  fit="cover"
                  aspect="1/1"
                  className="h-14 w-14 shrink-0 rounded-lg transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg text-ink group-hover:text-teal-700">
                    {mod.title}
                  </h3>
                  <p className="truncate text-sm text-slate">{mod.blurb}</p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-teal-600">
                  {mod.topics.length}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="text-center text-[11px] leading-relaxed text-slate/80">
        Ogadental is for educational use only and is not a substitute for
        professional training or clinical judgment.
      </p>
    </div>
  );
}
