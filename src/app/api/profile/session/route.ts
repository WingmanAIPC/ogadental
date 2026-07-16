import { NextResponse } from "next/server";
import { getSessionUnlocked } from "@/lib/server/session";
import { isSupabaseConfigured } from "@/lib/server/supabase";

export async function GET() {
  const unlocked = await getSessionUnlocked();
  return NextResponse.json({
    unlocked,
    syncAvailable: isSupabaseConfigured(),
  });
}
