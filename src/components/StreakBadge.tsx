"use client";

import { cn } from "@/lib/cn";

type StreakBadgeProps = {
  streak: number;
  className?: string;
  size?: "sm" | "md";
};

export function StreakBadge({
  streak,
  className,
  size = "sm",
}: StreakBadgeProps) {
  if (streak <= 0) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 text-slate",
          size === "sm" ? "text-xs" : "text-sm",
          className,
        )}
      >
        <span aria-hidden className="text-teal-500/70">
          ○
        </span>
        Start a review streak
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-semibold text-teal-800",
        size === "sm" ? "text-xs" : "text-sm",
        className,
      )}
      title={`${streak}-day review streak`}
    >
      <span
        aria-hidden
        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-teal-100 text-[11px] text-teal-700"
      >
        {streak}
      </span>
      day streak
    </span>
  );
}
