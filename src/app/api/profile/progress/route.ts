import { NextRequest, NextResponse } from "next/server";
import type { ProgressState } from "@/lib/types";
import { emptyProgress, mergeProgress } from "@/lib/progress-merge";
import {
  getRemoteProgress,
  saveRemoteProgress,
} from "@/lib/server/progress-db";
import { getSessionUnlocked } from "@/lib/server/session";
import { isSupabaseConfigured } from "@/lib/server/supabase";

export async function GET() {
  if (!(await getSessionUnlocked())) {
    return NextResponse.json({ error: "Locked" }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      progress: emptyProgress,
      version: 0,
      syncAvailable: false,
    });
  }
  try {
    const remote = await getRemoteProgress();
    return NextResponse.json({
      progress: remote?.progress ?? emptyProgress,
      version: remote?.version ?? 0,
      syncAvailable: true,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Sync failed" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  if (!(await getSessionUnlocked())) {
    return NextResponse.json({ error: "Locked" }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Sync not configured" }, { status: 503 });
  }

  let body: { progress?: ProgressState; baseVersion?: number | null };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.progress || typeof body.progress !== "object") {
    return NextResponse.json({ error: "Missing progress" }, { status: 400 });
  }

  try {
    const saved = await saveRemoteProgress(
      body.progress,
      body.baseVersion ?? null,
    );
    return NextResponse.json(saved);
  } catch (error) {
    const conflict = error as Error & {
      code?: string;
      remote?: { progress: ProgressState; version: number };
    };
    if (conflict.code === "VERSION_CONFLICT" && conflict.remote) {
      const merged = mergeProgress(conflict.remote.progress, body.progress);
      try {
        const saved = await saveRemoteProgress(
          merged,
          conflict.remote.version,
        );
        return NextResponse.json({ ...saved, merged: true });
      } catch (retryError) {
        console.error(retryError);
        return NextResponse.json({ error: "Sync conflict" }, { status: 409 });
      }
    }
    console.error(error);
    return NextResponse.json({ error: "Sync failed" }, { status: 500 });
  }
}
