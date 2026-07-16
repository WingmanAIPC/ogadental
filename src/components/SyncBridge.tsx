"use client";

import { useEffect } from "react";
import { fetchSession, pushLocalProgress, queueProgressPush } from "@/lib/sync";

/** Keeps offline-first local progress pushing when unlocked + online. */
export function SyncBridge() {
  useEffect(() => {
    let unlocked = false;

    const boot = async () => {
      const session = await fetchSession();
      unlocked = session.unlocked;
      if (unlocked && navigator.onLine) {
        void pushLocalProgress().catch(() => undefined);
      }
    };
    void boot();

    const onProgress = () => {
      if (unlocked) queueProgressPush();
    };
    const onOnline = () => {
      if (unlocked) void pushLocalProgress().catch(() => undefined);
    };

    window.addEventListener("ogadental-progress", onProgress);
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener("ogadental-progress", onProgress);
      window.removeEventListener("online", onOnline);
    };
  }, []);

  return null;
}
