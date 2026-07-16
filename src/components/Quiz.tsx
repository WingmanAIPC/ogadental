"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/curriculum";
import { cn } from "@/lib/cn";

type QuizProps = {
  questions: QuizQuestion[];
  onComplete?: (percent: number) => void;
};

export function Quiz({ questions, onComplete }: QuizProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finishedPercent, setFinishedPercent] = useState<number | null>(null);

  const total = questions.length;
  const question = questions[index];

  if (!total || !question) {
    return <p className="text-sm text-slate">No quiz questions yet.</p>;
  }

  if (finishedPercent !== null) {
    const percent = finishedPercent;
    return (
      <div className="rounded-2xl border border-line bg-paper/90 px-5 py-8 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
          Quiz complete
        </p>
        <p className="mt-2 font-display text-4xl text-ink">{percent}%</p>
        <p className="mt-2 text-sm text-slate">
          You got {correctCount} of {total} correct.
        </p>
        <button
          type="button"
          onClick={() => {
            setIndex(0);
            setSelected(null);
            setCorrectCount(0);
            setFinishedPercent(null);
          }}
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Retake quiz
        </button>
      </div>
    );
  }

  const answered = selected !== null;
  const isCorrect = selected === question.answerIndex;

  return (
    <div className="space-y-4 rounded-2xl border border-line bg-paper/90 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
          Question {index + 1} of {total}
        </p>
        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-mist-deep">
          <div
            className="h-full rounded-full bg-teal-500 transition-all"
            style={{
              width: `${((index + (answered ? 1 : 0)) / total) * 100}%`,
            }}
          />
        </div>
      </div>

      <h2 className="font-display text-xl leading-snug text-ink sm:text-2xl">
        {question.prompt}
      </h2>

      <div className="space-y-2">
        {question.choices.map((choice, i) => {
          const showState = answered;
          const correct = i === question.answerIndex;
          const picked = i === selected;
          return (
            <button
              key={i}
              type="button"
              disabled={answered}
              onClick={() => {
                if (answered) return;
                setSelected(i);
                setCorrectCount(
                  (c) => c + (i === question.answerIndex ? 1 : 0),
                );
              }}
              className={cn(
                "flex min-h-12 w-full items-center rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors",
                !showState &&
                  "border-line bg-white text-ink hover:border-teal-300 hover:bg-teal-50",
                showState && correct && "border-success bg-success/10 text-ink",
                showState &&
                  picked &&
                  !correct &&
                  "border-coral bg-coral/10 text-ink",
                showState &&
                  !picked &&
                  !correct &&
                  "border-line bg-mist/60 text-slate",
              )}
            >
              {choice}
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          className={cn(
            "rounded-xl px-4 py-3 text-sm leading-relaxed",
            isCorrect
              ? "border border-success/30 bg-success/10 text-ink"
              : "border border-coral/30 bg-coral/10 text-ink",
          )}
          aria-live="polite"
        >
          <p className="font-semibold">
            {isCorrect ? "Correct" : "Not quite"}
          </p>
          <p className="mt-1 text-slate">{question.explain}</p>
        </div>
      )}

      {answered && (
        <button
          type="button"
          onClick={() => {
            if (index >= total - 1) {
              const percent = Math.round((correctCount / total) * 100);
              setFinishedPercent(percent);
              onComplete?.(percent);
            } else {
              setIndex((i) => i + 1);
              setSelected(null);
            }
          }}
          className="flex min-h-12 w-full items-center justify-center rounded-xl bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700"
        >
          {index >= total - 1 ? "See score" : "Next question"}
        </button>
      )}
    </div>
  );
}
