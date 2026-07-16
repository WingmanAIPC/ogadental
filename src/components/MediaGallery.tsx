"use client";

import { useEffect, useState } from "react";
import { assetSrc, getAsset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { MediaImage } from "@/components/MediaImage";

type MediaGalleryProps = {
  heroKey?: string;
  detailKeys?: string[];
  alt: string;
  compact?: boolean;
  className?: string;
};

export function MediaGallery({
  heroKey,
  detailKeys = [],
  alt,
  compact = false,
  className,
}: MediaGalleryProps) {
  const keys = [heroKey, ...detailKeys].filter(
    (k): k is string => Boolean(k),
  );
  const unique = Array.from(new Set(keys));
  const [selected, setSelected] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    setSelected(0);
  }, [heroKey, detailKeys.join("|")]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  if (unique.length === 0) {
    return (
      <MediaImage
        src={null}
        alt={alt}
        fit="contain"
        compact={compact}
        maxHeight={compact ? "12rem" : "18rem"}
        className={cn("rounded-2xl border border-line", className)}
      />
    );
  }

  const activeKey = unique[Math.min(selected, unique.length - 1)]!;
  const activeAsset = getAsset(activeKey);
  const activeSrc = assetSrc(activeKey);
  const activeAlt = activeAsset?.alt ?? alt;

  return (
    <div className={cn("space-y-2", className)}>
      <button
        type="button"
        onClick={() => setLightbox(true)}
        className="group block w-full text-left"
        aria-label={`Enlarge ${activeAlt}`}
      >
        <MediaImage
          src={activeSrc}
          alt={activeAlt}
          fit="contain"
          compact={compact}
          maxHeight={compact ? "12rem" : "18rem"}
          className="rounded-2xl border border-line transition-opacity group-hover:opacity-95"
        />
        <p className="mt-1.5 text-center text-[11px] text-slate/80">
          Tap to enlarge
        </p>
      </button>

      {unique.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {unique.map((key, i) => {
            const src = assetSrc(key);
            const thumbAlt = getAsset(key)?.alt ?? `${alt} ${i + 1}`;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelected(i)}
                className={cn(
                  "h-14 w-14 shrink-0 overflow-hidden rounded-lg border transition-colors",
                  i === selected
                    ? "border-teal-600 ring-2 ring-teal-200"
                    : "border-line hover:border-teal-300",
                )}
                aria-label={`Show ${thumbAlt}`}
                aria-pressed={i === selected}
              >
                <MediaImage
                  src={src}
                  alt={thumbAlt}
                  fit="cover"
                  aspect="1/1"
                  className="h-full rounded-none"
                />
              </button>
            );
          })}
        </div>
      )}

      {lightbox && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeAlt}
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 min-h-11 rounded-xl bg-white/15 px-4 text-sm font-semibold text-white hover:bg-white/25"
            onClick={() => setLightbox(false)}
          >
            Close
          </button>
          <div
            className="max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-paper"
            onClick={(e) => e.stopPropagation()}
          >
            <MediaImage
              src={activeSrc}
              alt={activeAlt}
              fit="contain"
              aspect="4/3"
              maxHeight="80vh"
              className="rounded-none bg-mist"
            />
            <p className="px-4 py-3 text-sm text-slate">{activeAlt}</p>
          </div>
        </div>
      )}
    </div>
  );
}
