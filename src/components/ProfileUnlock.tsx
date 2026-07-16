"use client";

import { useEffect, useState } from "react";
import {
  fetchSession,
  logoutSession,
  pullAndMergeRemote,
  pushLocalProgress,
  unlockWithPin,
} from "@/lib/sync";

export function ProfileUnlock() {
  const [unlocked, setUnlocked] = useState(false);
  const [syncAvailable, setSyncAvailable] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const refresh = async () => {
    const session = await fetchSession();
    setUnlocked(session.unlocked);
    setSyncAvailable(session.syncAvailable);
  };

  useEffect(() => {
    void refresh();
  }, []);

  const onUnlock = async () => {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      await unlockWithPin(pin);
      await pullAndMergeRemote();
      await pushLocalProgress();
      setUnlocked(true);
      setOpen(false);
      setPin("");
      setMessage("Synced across your devices. Nice work, Ogabek.");
      window.dispatchEvent(new Event("ogadental-progress"));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unlock failed");
    } finally {
      setBusy(false);
    }
  };

  const onLogout = async () => {
    setBusy(true);
    try {
      await logoutSession();
      setUnlocked(false);
      setMessage("Signed out of sync. Lessons still work on this device.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="rounded-2xl border border-line bg-paper/90 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg text-ink">Device sync</h2>
          <p className="mt-1 text-sm text-slate">
            {unlocked
              ? syncAvailable
                ? "Unlocked — progress syncs when you’re online."
                : "Unlocked — sync service is not configured yet."
              : "Enter the private PIN to sync Ogabek’s progress across phone and computer."}
          </p>
          {message ? (
            <p className="mt-2 text-sm font-medium text-teal-700">{message}</p>
          ) : null}
        </div>
        <div className="flex gap-2">
          {unlocked ? (
            <button
              type="button"
              onClick={() => void onLogout()}
              disabled={busy}
              className="min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-ink hover:bg-mist"
            >
              Lock sync
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="min-h-11 rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Unlock sync
            </button>
          )}
        </div>
      </div>

      {open && !unlocked ? (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="flex-1 text-sm font-medium text-ink">
            4-digit PIN
            <input
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={4}
              value={pin}
              onChange={(e) =>
                setPin(e.target.value.replace(/\D/g, "").slice(0, 4))
              }
              className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3 text-lg tracking-[0.4em]"
              placeholder="••••"
            />
          </label>
          <button
            type="button"
            disabled={busy || pin.length !== 4}
            onClick={() => void onUnlock()}
            className="min-h-12 rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
          >
            {busy ? "Unlocking…" : "Unlock"}
          </button>
        </div>
      ) : null}
      {error ? <p className="mt-2 text-sm text-coral">{error}</p> : null}
    </section>
  );
}
