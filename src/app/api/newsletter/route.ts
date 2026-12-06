import { NextResponse } from "next/server";
import { newId } from "@/lib/store";
import { insertNewsletterNeon } from "@/lib/db-sync";
import { getDb } from "@/lib/db";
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
  await insertNewsletterNeon(newId("sub"), email, new Date().toISOString());
  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function GET() {
  const sql = getDb();
  if (sql) {
    const rows = await sql`SELECT COUNT(*)::int AS cnt FROM newsletter_subscribers`;
    return NextResponse.json({ count: Number(rows[0]?.cnt ?? subs.size) });
  }
  return NextResponse.json({ count: subs.size });
}
