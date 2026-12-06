import { cookies } from "next/headers";
import { createHmac, randomUUID, timingSafeEqual } from "crypto";

const COOKIE = "larc_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours

function secret(): string {
  return process.env.ADMIN_SECRET ?? "l-arc-dev-secret-do-not-use-in-production";
}

/** Demo credentials — override with ADMIN_EMAIL / ADMIN_PASSWORD env vars. */
export function credentials() {
  return {
    email: process.env.ADMIN_EMAIL ?? "admin@l-arc.example.com",
    password: process.env.ADMIN_PASSWORD ?? "larc-admin-demo",
  };
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

export function verifyPassword(email: string, password: string): boolean {
  const c = credentials();
  return safeEqual(email.trim().toLowerCase(), c.email.toLowerCase()) && safeEqual(password, c.password);
}

export function createToken(email: string): string {
  const issued = Date.now().toString();
  const nonce = randomUUID();
  const payload = `${email}|${issued}|${nonce}`;
  return `${Buffer.from(payload).toString("base64url")}.${sign(payload)}`;
}

export function readToken(token: string | undefined): { email: string } | null {
  if (!token) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const payload = Buffer.from(encoded, "base64url").toString();
  if (!safeEqual(sign(payload), sig)) return null;
  const [email, issued] = payload.split("|");
  if (!email || !issued) return null;
  if (Date.now() - Number(issued) > MAX_AGE * 1000) return null;
  return { email };
}

export async function currentAdmin(): Promise<{ email: string } | null> {
  const jar = await cookies();
  return readToken(jar.get(COOKIE)?.value);
}

export async function setSession(email: string) {
  const jar = await cookies();
  jar.set(COOKIE, createToken(email), {
    httpOnly: true,
    sameSite: "lax",
    // Tie Secure to the actual deployment scheme, not to NODE_ENV: `next start`
    // over plain HTTP (local review, internal staging) would otherwise drop the
    // cookie silently and the admin would appear logged out.
    secure: (process.env.NEXT_PUBLIC_SITE_URL ?? "").startsWith("https://"),
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export const ADMIN_COOKIE = COOKIE;
