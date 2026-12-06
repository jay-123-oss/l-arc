import { NextResponse } from "next/server";
import { isEmail, str, rateLimited, clientKey } from "@/lib/validate";

/* Newsletter subscribers are kept in memory alongside other demo data. */
const g = globalThis as unknown as { __larc_news?: Set<string> };
const subs = (g.__larc_news ??= new Set<string>());

export async function POST(req: Request) {
  if (rateLimited(`news:${clientKey(req)}`, 5)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  const email = str(body.email).toLowerCase();
  if (!email || !isEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 422 });
  }
  subs.add(email);
  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function GET() {
  return NextResponse.json({ count: subs.size });
}
