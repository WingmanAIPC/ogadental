import type { ProgressState } from "@/lib/types";
import { emptyProgress, mergeProgress } from "@/lib/progress-merge";
import { getAdminClient, getSyncSecret } from "@/lib/server/supabase";

export async function getRemoteProgress(): Promise<{
  progress: ProgressState;
  version: number;
} | null> {
  const supabase = getAdminClient();
  const { data, error } = await supabase.rpc("get_learner_progress", {
    sync_secret: getSyncSecret(),
  });
  if (error) throw error;
  if (!data) return null;
  const payload = data as { progress?: ProgressState; version?: number };
  return {
    progress: { ...emptyProgress, ...(payload.progress ?? {}) },
    version: payload.version ?? 0,
  };
}

export async function saveRemoteProgress(
  progress: ProgressState,
  baseVersion: number | null,
) {
  const supabase = getAdminClient();
  const existing = await getRemoteProgress();

  if (!existing || existing.version === 0) {
    const { data, error } = await supabase.rpc("save_learner_progress", {
      sync_secret: getSyncSecret(),
      payload: progress,
      base_version: null,
    });
    if (error) throw error;
    const saved = data as { progress: ProgressState; version: number };
    return {
      progress: { ...emptyProgress, ...saved.progress },
      version: saved.version,
    };
  }

  if (baseVersion != null && baseVersion !== existing.version) {
    const conflict = new Error("VERSION_CONFLICT") as Error & {
      code: string;
      remote: { progress: ProgressState; version: number };
    };
    conflict.code = "VERSION_CONFLICT";
    conflict.remote = existing;
    throw conflict;
  }

  const merged = mergeProgress(existing.progress, progress);
  const { data, error } = await supabase.rpc("save_learner_progress", {
    sync_secret: getSyncSecret(),
    payload: merged,
    base_version: existing.version,
  });
  if (error) {
    if (error.message?.includes("version_conflict")) {
      const conflict = new Error("VERSION_CONFLICT") as Error & {
        code: string;
        remote: { progress: ProgressState; version: number };
      };
      conflict.code = "VERSION_CONFLICT";
      conflict.remote = existing;
      throw conflict;
    }
    throw error;
  }
  const saved = data as { progress: ProgressState; version: number };
  return {
    progress: { ...emptyProgress, ...saved.progress },
    version: saved.version,
  };
}
