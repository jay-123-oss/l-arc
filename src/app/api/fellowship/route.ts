import { NextResponse } from "next/server";
import { newId } from "@/lib/store";
import { getDb } from "@/lib/db";
import { isEmail, str, stripDangerous, rateLimited, clientKey } from "@/lib/validate";

const TIER_PRICES: Record<string, number> = {
  silver: 9999,
  gold: 29999,
  diamond: 49999,
};

export async function POST(req: Request) {
  if (rateLimited(`fellowship:${clientKey(req)}`, 8)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const tier = str(body.tier).toLowerCase();
  if (!(tier in TIER_PRICES)) {
    return NextResponse.json({ error: "Select Silver, Gold, or Diamond tier." }, { status: 400 });
  }

  const name = stripDangerous(str(body.name)).slice(0, 120);
  const email = str(body.email).toLowerCase();
  const goal = stripDangerous(str(body.goal)).slice(0, 500);

  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 422 });
  }
  if (!email || !isEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  }

  const id = newId("flw");
  const price = TIER_PRICES[tier];
  const createdAt = new Date().toISOString();

  const sql = getDb();
  if (sql) {
    try {
      await sql`
        INSERT INTO fellowship_applications (id, tier, price, name, email, goal, status, created_at)
        VALUES (${id}, ${tier}, ${price}, ${name}, ${email}, ${goal || null}, 'pending', ${createdAt})
      `;
    } catch (err) {
      console.warn("Neon fellowship insert skipped:", err instanceof Error ? err.message : err);
    }
  }

  return NextResponse.json({ ok: true, id, tier, price }, { status: 201 });
}
