import { NextResponse } from "next/server";
import { verifyPassword, setSession, clearSession } from "@/lib/auth";
import { str, rateLimited, clientKey } from "@/lib/validate";

export async function POST(req: Request) {
  const key = `login:${clientKey(req)}`;
  if (rateLimited(key, 10, 15 * 60_000)) {
    return NextResponse.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = str(body.email);
  const password = str(body.password);
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 422 });
  }

  if (!verifyPassword(email, password)) {
    // Deliberately vague: never reveal which field was wrong.
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  await setSession(email);
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await clearSession();
  return NextResponse.json({ ok: true });
}
