import { NextRequest, NextResponse } from "next/server";
import {
  allowUnlockAttempt,
  isValidPin,
  verifyConfiguredPin,
} from "@/lib/server/pin";
import { createSessionToken, setSessionCookie } from "@/lib/server/session";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (!allowUnlockAttempt(ip)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again in a few minutes." },
      { status: 429 },
    );
  }

  let body: { pin?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!isValidPin(body.pin)) {
    return NextResponse.json(
      { error: "Enter your 4-digit PIN." },
      { status: 400 },
    );
  }

  const ok = await verifyConfiguredPin(body.pin);
  if (!ok) {
    return NextResponse.json({ error: "Incorrect PIN." }, { status: 401 });
  }

  const token = await createSessionToken();
  await setSessionCookie(token);
  return NextResponse.json({ unlocked: true });
}
