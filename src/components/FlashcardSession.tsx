"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Flashcard } from "@/lib/types";
import { assetSrc } from "@/lib/assets";
import {
  getDueCards,
  rateCard,
  recordDailyReviewComplete,
} from "@/lib/progress";
import { useProgress } from "@/hooks/useProgress";
import { MediaImage } from "@/components/MediaImage";
import { StreakBadge } from "@/components/StreakBadge";

const SESSION_SIZE = 5;

export function FlashcardSession() {
  const progress = useProgress();
  const [started, setStarted] = useState(false);
  const [deck, setDeck] = useState<Flashcard[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);
  const [answered, setAnswered] = useState(0);

  const duePreview = useMemo(
    () => getDueCards(SESSION_SIZE, progress),
    [progress],
  );

  const start = () => {
    const cards = getDueCards(SESSION_SIZE);
    setDeck(cards);
    setIndex(0);
    setRevealed(false);
    setDone(false);
    setAnswered(0);
    setStarted(true);
  };

  const finish = () => {
    recordDailyReviewComplete();
    setDone(true);
  };

  const rate = (result: "again" | "got-it") => {
    const card = deck[index];
    if (!card) return;
    rateCard(card.id, result);
    const nextAnswered = answered + 1;
    setAnswered(nextAnswered);
    setRevealed(false);
    if (index + 1 >= deck.length) {
      finish();
    } else {
      setIndex(index + 1);
    }
  };

  if (!started) {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-line bg-paper/90 px-5 py-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
                Daily review
              </p>
              <h2 className="mt-1 font-display text-2xl text-ink">
                Five quick cards
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                Image-first flashcards to keep clinic knowledge sticky. No
                grades — just honest practice.
              </p>
            </div>
            <StreakBadge streak={progress.streak} size="md" />
          </div>
          <p className="mt-4 text-sm text-slate">
            {duePreview.length > 0
              ? `${duePreview.length} card${duePreview.length === 1 ? "" : "s"} ready for you.`
              : "You’re caught up — a short refresh still helps."}
          </p>
          <button
            type="button"
            onClick={start}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 sm:w-auto"
          >
            Start today’s review
          </button>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50/80 px-5 py-8 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
          Nice work
        </p>
        <h2 className="mt-2 font-display text-3xl text-ink">
          Review complete
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate">
          You practiced {answered} card{answered === 1 ? "" : "s"}. Come back
          tomorrow — consistency beats cramming every time.
        </p>
        <div className="mt-4 flex justify-center">
          <StreakBadge streak={progress.streak} size="md" />
        </div>
        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/path"
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Continue on your path
          </Link>
          <button
            type="button"
            onClick={start}
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line bg-white px-5 text-sm font-semibold text-ink hover:bg-mist"
          >
            Review again
          </button>
        </div>
      </div>
    );
  }

  const card = deck[index];
  if (!card) {
    return (
      <div className="rounded-2xl border border-line bg-paper px-5 py-8 text-center">
        <p className="font-display text-xl text-ink">Nothing due right now</p>
        <p className="mt-2 text-sm text-slate">
          Explore a lesson, then come back for a quick review.
        </p>
        <Link
          href="/path"
          className="mt-5 inline-flex min-h-12 items-center justify-center rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Open learning path
        </Link>
      </div>
    );
  }

  const imageSrc = card.imageKey ? assetSrc(card.imageKey) : null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate">
          Card {index + 1} of {deck.length}
        </p>
        <StreakBadge streak={progress.streak} />
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-paper/95">
        {card.imageKey && (
          <MediaImage
            src={imageSrc}
            alt=""
            fit="contain"
            aspect="4/3"
            maxHeight="14rem"
            className="rounded-none border-b border-line"
          />
        )}
        <div className="space-y-4 px-5 py-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
            Prompt
          </p>
          <p className="font-display text-2xl leading-snug text-ink">
            {card.front}
          </p>

          {revealed ? (
            <div
              className="rounded-xl border border-teal-200 bg-teal-50/80 px-4 py-4"
              aria-live="polite"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
                Answer
              </p>
              <p className="mt-1 text-base leading-relaxed text-ink">
                {card.back}
              </p>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-teal-600 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
            >
              Reveal answer
            </button>
          )}
        </div>
      </div>

      {revealed && (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => rate("again")}
            className="min-h-14 rounded-xl border border-coral/40 bg-coral/10 text-sm font-semibold text-coral transition-colors hover:bg-coral/20"
          >
            Again
          </button>
          <button
            type="button"
            onClick={() => rate("got-it")}
            className="min-h-14 rounded-xl bg-teal-600 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
          >
            Got it
          </button>
        </div>
      )}
    </div>
  );
}
