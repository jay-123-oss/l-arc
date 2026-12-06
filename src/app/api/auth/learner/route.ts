import { NextResponse } from "next/server";
import { createHash, randomUUID } from "crypto";
import { getDb } from "@/lib/db";

function hashPassword(pw: string) {
  return createHash("sha256").update(pw).digest("hex");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      mode?: "login" | "signup";
      name?: string;
      email?: string;
      password?: string;
    };

    const email = (body.email ?? "").trim().toLowerCase();
    const password = body.password ?? "";
    const mode = body.mode === "signup" ? "signup" : "login";

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const sql = getDb();
    if (!sql) {
      return NextResponse.json({ ok: true, email, mode, storage: "demo" });
    }

    const pwHash = hashPassword(password);

    if (mode === "signup") {
      const existing = await sql`SELECT id FROM users WHERE email = ${email}`;
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "An account with this email already exists. Please log in." },
          { status: 409 }
        );
      }
      const id = `usr-${randomUUID().slice(0, 8)}`;
      const name = (body.name ?? "").trim() || email.split("@")[0];
      const createdAt = new Date().toISOString();
      await sql`
        INSERT INTO users (id, name, email, password_hash, role, created_at)
        VALUES (${id}, ${name}, ${email}, ${pwHash}, 'learner', ${createdAt})
      `;
      return NextResponse.json({ ok: true, id, name, email, role: "learner" }, { status: 201 });
    }

    const rows = await sql`SELECT id, name, email, password_hash, role FROM users WHERE email = ${email}`;
    if (rows.length === 0 || rows[0].password_hash !== pwHash) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    return NextResponse.json({
      ok: true,
      id: rows[0].id,
      name: rows[0].name,
      email: rows[0].email,
      role: rows[0].role,
    });
  } catch (err) {
    console.error("Learner auth error:", err);
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}
