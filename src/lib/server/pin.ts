import { hash, verify } from "@node-rs/argon2";

const attempts = new Map<string, { count: number; resetAt: number }>();

export function isValidPin(pin: unknown): pin is string {
  return typeof pin === "string" && /^\d{4}$/.test(pin);
}

export async function hashPin(pin: string) {
  return hash(pin, {
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });
}

export async function verifyConfiguredPin(pin: string) {
  const configuredHash = process.env.LEARNER_PIN_HASH;
  if (configuredHash) {
    return verify(configuredHash, pin);
  }
  // Bootstrap: allow plain LEARNER_PIN for first deploy, compare constantly.
  const plain = process.env.LEARNER_PIN;
  if (!plain) return false;
  if (plain.length !== pin.length) return false;
  let ok = 0;
  for (let i = 0; i < plain.length; i++) {
    ok |= plain.charCodeAt(i) ^ pin.charCodeAt(i);
  }
  return ok === 0;
}

export function allowUnlockAttempt(ip: string) {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const max = 8;
  const entry = attempts.get(ip);
  if (!entry || entry.resetAt < now) {
    attempts.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= max) return false;
  entry.count += 1;
  return true;
}

export async function generatePinHash(pin: string) {
  return hashPin(pin);
}
