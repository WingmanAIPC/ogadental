"use client";

import { useEffect, useRef, useState } from "react";
import { getAsset } from "@/lib/assets";
import { cn } from "@/lib/cn";

type LessonVideoProps = {
  videoKey: string;
  className?: string;
  autoPlayMuted?: boolean;
};

export function LessonVideo({
  videoKey,
  className,
  autoPlayMuted = false,
}: LessonVideoProps) {
  const asset = getAsset(videoKey);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !autoPlayMuted || reducedMotion) return;
    el.muted = true;
    void el.play().catch(() => {
      /* autoplay blocked — user can press play */
    });
  }, [autoPlayMuted, reducedMotion, videoKey]);

  if (!asset || asset.kind !== "video" || !asset.src || failed) {
    return (
      <div
        className={cn(
          "flex aspect-video items-center justify-center rounded-2xl border border-line bg-mist-deep text-sm text-slate",
          className,
        )}
      >
        Video unavailable
      </div>
    );
  }

  const captions = asset.captions ?? [];
  const activeCaption = captions.find((c) => time >= c.start && time < c.end);
  const useTrackOverlay = captions.length > 0;

  return (
    <div className={cn("space-y-2", className)}>
      <div className="relative overflow-hidden rounded-2xl border border-line bg-ink/5">
        <video
          ref={videoRef}
          className="aspect-video w-full bg-ink/10"
          controls
          playsInline
          poster={asset.poster ?? undefined}
          muted={autoPlayMuted && !reducedMotion}
          preload="metadata"
          onTimeUpdate={() => setTime(videoRef.current?.currentTime ?? 0)}
          onError={() => setFailed(true)}
        >
          <source src={asset.src} type="video/mp4" />
          {captions.length > 0 && (
            <track
              kind="captions"
              srcLang="en"
              label="English"
              default
              src={buildVttDataUrl(captions)}
            />
          )}
        </video>

        {useTrackOverlay && activeCaption && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-12 flex justify-center px-3"
            aria-live="polite"
          >
            <p className="max-w-[90%] rounded-lg bg-ink/75 px-3 py-1.5 text-center text-sm font-medium text-white">
              {activeCaption.text}
            </p>
          </div>
        )}
      </div>
      <p className="text-xs text-slate">{asset.alt}</p>
    </div>
  );
}

function buildVttDataUrl(
  captions: { start: number; end: number; text: string }[],
): string {
  const lines = ["WEBVTT", ""];
  captions.forEach((c, i) => {
    lines.push(String(i + 1));
    lines.push(`${formatVtt(c.start)} --> ${formatVtt(c.end)}`);
    lines.push(c.text);
    lines.push("");
  });
  return `data:text/vtt;charset=utf-8,${encodeURIComponent(lines.join("\n"))}`;
}

function formatVtt(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const whole = Math.floor(s);
  const ms = Math.round((s - whole) * 1000);
  return `${pad(h)}:${pad(m)}:${pad(whole)}.${String(ms).padStart(3, "0")}`;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}
