"use client";

import { useRef, useState } from "react";
import type { ProcedureStep } from "@/lib/curriculum";
import { assetSrc } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { MediaImage } from "@/components/MediaImage";

type ProcedureStepperProps = {
  steps: ProcedureStep[];
};

export function ProcedureStepper({ steps }: ProcedureStepperProps) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const total = steps.length;
  const step = steps[index];

  if (!total || !step) {
    return (
      <p className="text-sm text-slate">No procedure steps available.</p>
    );
  }

  const go = (next: number) => {
    setIndex(Math.max(0, Math.min(total - 1, next)));
  };

  const stepImage = step.imageKey ? assetSrc(step.imageKey) : null;

  return (
    <div
      className="space-y-4 rounded-2xl border border-line bg-paper/80 p-4"
      onTouchStart={(e) => {
        touchX.current = e.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) < 40) return;
        if (dx < 0) go(index + 1);
        else go(index - 1);
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
          Procedure steps
        </p>
        <p className="text-sm font-medium text-slate">
          {index + 1} / {total}
        </p>
      </div>

      <div className="flex justify-center gap-1.5" aria-hidden>
        {steps.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            className={cn(
              "h-2.5 rounded-full transition-all",
              i === index ? "w-6 bg-teal-600" : "w-2.5 bg-line hover:bg-teal-300",
            )}
            aria-label={`Go to step ${i + 1}`}
          />
        ))}
      </div>

      <div className="min-h-[8rem]" aria-live="polite">
        {step.imageKey && (
          <MediaImage
            src={stepImage}
            alt={step.title}
            fit="contain"
            compact
            aspect="4/3"
            maxHeight="8rem"
            className="mb-3 rounded-xl border border-line"
          />
        )}
        <h3 className="font-display text-xl text-ink">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate">{step.body}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          className="min-h-12 rounded-xl border border-line bg-white text-sm font-semibold text-ink transition-colors enabled:hover:bg-mist disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === total - 1}
          className="min-h-12 rounded-xl bg-teal-600 text-sm font-semibold text-white transition-colors enabled:hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
