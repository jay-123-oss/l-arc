import { NextResponse } from "next/server";
import {
  insertLead,
  runtimeEnv,
  sendLeadNotification,
} from "@/lib/leads";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort, per-isolate throttle. Not a guarantee, just a speed bump.
const RATE_LIMIT = 5;
const WINDOW_MS = 60_000;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const body = (payload ?? {}) as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";

  // Hidden field: a filled value means a bot. Accept silently, store nothing.
  if (company) return NextResponse.json({ ok: true, duplicate: false });

  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }
  if (name.length > 120) {
    return NextResponse.json({ error: "That name is too long." }, { status: 400 });
  }

  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again in a minute." },
      { status: 429 },
    );
  }

  const env = await runtimeEnv();
  if (!env.DB) {
    return NextResponse.json(
      { error: "Registration is not available right now." },
      { status: 503 },
    );
  }

  try {
    const { created } = await insertLead(env.DB, {
      name: name || null,
      email,
      source: "register",
    });

    if (created) {
      await sendLeadNotification(env, { name: name || null, email, source: "register" });
    }

    return NextResponse.json({ ok: true, duplicate: !created });
  } catch {
    return NextResponse.json(
      { error: "Could not save your details. Please try again." },
      { status: 500 },
    );
  }
}
