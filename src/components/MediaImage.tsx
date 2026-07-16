"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type MediaImageProps = {
  src?: string | null;
  alt: string;
  className?: string;
  aspect?: string;
  /** Default for lessons: object-contain. Use cover for hero/grid thumbs. */
  fit?: "contain" | "cover";
  maxHeight?: string | number;
  compact?: boolean;
};

export function MediaImage({
  src,
  alt,
  className,
  aspect = "4/3",
  fit = "contain",
  maxHeight,
  compact = false,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  const maxH =
    maxHeight != null
      ? typeof maxHeight === "number"
        ? `${maxHeight}px`
        : maxHeight
      : compact
        ? "11rem"
        : undefined;

  const hasFixedSize =
    Boolean(className?.match(/\b(h-|w-|size-|max-w-|max-h-)/)) || compact;

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-teal-100 via-mist to-teal-50",
        !hasFixedSize && "w-full",
        compact && "rounded-xl",
        className,
      )}
      style={{
        aspectRatio: hasFixedSize && className?.includes("h-") ? undefined : aspect,
        maxHeight: maxH,
      }}
    >
      {showImage ? (
        // Local public assets; unoptimized avoids remote loader constraints
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src!}
          alt={alt}
          className={cn(
            "h-full w-full",
            fit === "contain" ? "object-contain" : "object-cover",
          )}
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="absolute inset-0 flex items-center justify-center"
          aria-hidden={!alt}
          role="img"
          aria-label={alt}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(14,124,134,0.18),transparent_55%),radial-gradient(ellipse_at_80%_80%,rgba(143,212,219,0.35),transparent_50%)]" />
          <svg
            width={compact ? 36 : 48}
            height={compact ? 36 : 48}
            viewBox="0 0 48 48"
            fill="none"
            className="relative text-teal-500/50"
          >
            <path
              d="M24 8c-3 0-5.5 2.8-5.5 6.2 0 2.4 1.2 4.5 3 5.7v2.6c-5.2 1.3-9 5.4-9 10.5v1h23v-1c0-5.1-3.8-9.2-9-10.5v-2.6c1.8-1.2 3-3.3 3-5.7C29.5 10.8 27 8 24 8Z"
              stroke="currentColor"
              strokeWidth="1.8"
              fill="rgba(14,124,134,0.08)"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
