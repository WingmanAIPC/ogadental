"use client";

import type { ProgressState } from "@/lib/types";
import { mergeProgress, readProgress, writeProgress } from "@/lib/progress";

const VERSION_KEY = "ogadental-progress-version";

export type SyncStatus = {
  unlocked: boolean;
  syncAvailable: boolean;
  syncing: boolean;
  online: boolean;
  version: number;
  error: string | null;
};

export async function fetchSession() {
  const res = await fetch("/api/profile/session", { cache: "no-store" });
  if (!res.ok) return { unlocked: false, syncAvailable: false };
  return res.json() as Promise<{ unlocked: boolean; syncAvailable: boolean }>;
}

export async function unlockWithPin(pin: string) {
  const res = await fetch("/api/profile/unlock", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pin }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Unlock failed");
  }
  return data as { unlocked: boolean };
}

export async function logoutSession() {
  await fetch("/api/profile/logout", { method: "POST" });
}

export function getLocalVersion() {
  if (typeof window === "undefined") return 0;
  const raw = localStorage.getItem(VERSION_KEY);
  return raw ? Number(raw) || 0 : 0;
}

export function setLocalVersion(version: number) {
  localStorage.setItem(VERSION_KEY, String(version));
}

export async function pullAndMergeRemote() {
  const res = await fetch("/api/profile/progress", { cache: "no-store" });
  if (res.status === 401) return { unlocked: false as const };
  if (!res.ok) throw new Error("Could not load synced progress");
  const data = (await res.json()) as {
    progress: ProgressState;
    version: number;
    syncAvailable: boolean;
  };
  const local = readProgress();
  const merged = mergeProgress(local, data.progress);
  writeProgress(merged);
  setLocalVersion(data.version);
  return { unlocked: true as const, ...data, progress: merged };
}

export async function pushLocalProgress(progress?: ProgressState) {
  const body = progress ?? readProgress();
  const res = await fetch("/api/profile/progress", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      progress: body,
      baseVersion: getLocalVersion(),
    }),
  });
  if (res.status === 401) return { unlocked: false as const };
  if (!res.ok) throw new Error("Could not save synced progress");
  const data = (await res.json()) as {
    progress: ProgressState;
    version: number;
    merged?: boolean;
  };
  writeProgress(data.progress);
  setLocalVersion(data.version);
  return { unlocked: true as const, ...data };
}

let pushTimer: ReturnType<typeof setTimeout> | null = null;

export function queueProgressPush() {
  if (typeof window === "undefined") return;
  if (!navigator.onLine) return;
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    void pushLocalProgress().catch(() => {
      /* offline or locked — keep local */
    });
  }, 900);
}
