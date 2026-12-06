/** Server-side validation used by every API route. No external deps on purpose. */

export type Errors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

export function isEmail(v: string): boolean {
  return v.length <= 254 && EMAIL_RE.test(v);
}

export function validate(
  data: Record<string, unknown>,
  rules: { field: string; label: string; required?: boolean; min?: number; max?: number; email?: boolean }[],
): { ok: boolean; errors: Errors } {
  const errors: Errors = {};
  for (const r of rules) {
    const value = str(data[r.field]);
    if (r.required && !value) {
      errors[r.field] = `${r.label} is required.`;
      continue;
    }
    if (!value) continue;
    if (r.email && !isEmail(value)) errors[r.field] = "Enter a valid email address.";
    if (r.min && value.length < r.min) errors[r.field] = `${r.label} must be at least ${r.min} characters.`;
    if (r.max && value.length > r.max) errors[r.field] = `${r.label} must be under ${r.max} characters.`;
  }
  return { ok: Object.keys(errors).length === 0, errors };
}

/** Rejects stored XSS vectors in user-submitted free text. */
export function stripDangerous(v: string): string {
  return v
    .replace(/<\/?(script|iframe|object|embed|style|link|meta)[^>]*>/gi, "")
    .replace(/on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
}

const buckets = new Map<string, { count: number; resetAt: number }>();

/** Naive in-memory rate limiter, per key, 8 requests / 10 minutes. */
export function rateLimited(key: string, limit = 8, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || now > b.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  b.count += 1;
  return b.count > limit;
}

export function clientKey(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0] : req.headers.get("x-real-ip")) ?? "local";
}
