import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Minimal D1 surface used by this module. Cloudflare's Worker types are not
 * installed in this project, so the binding is described structurally.
 */
type D1Result<T> = { results?: T[]; meta?: { changes?: number } };
type D1Statement = {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<D1Result<unknown>>;
  all<T>(): Promise<D1Result<T>>;
};
export type D1Like = { prepare(sql: string): D1Statement };

export type LeadEnv = {
  DB?: D1Like;
  ADMIN_KEY?: string;
  RESEND_API_KEY?: string;
  LEAD_NOTIFY_EMAIL?: string;
  RESEND_FROM?: string;
};

export type Lead = {
  id: number;
  name: string | null;
  email: string;
  source: string;
  created_at: string;
};

const SCHEMA = `CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  source TEXT NOT NULL DEFAULT 'register',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
)`;

let schemaReady: Promise<void> | null = null;

export async function runtimeEnv(): Promise<LeadEnv> {
  const { env } = await getCloudflareContext({ async: true });
  return env as unknown as LeadEnv;
}

async function ensureSchema(db: D1Like): Promise<void> {
  if (!schemaReady) {
    schemaReady = db
      .prepare(SCHEMA)
      .run()
      .then(() => undefined)
      .catch((error) => {
        schemaReady = null;
        throw error;
      });
  }
  return schemaReady;
}

export async function insertLead(
  db: D1Like,
  input: { name: string | null; email: string; source: string },
): Promise<{ created: boolean }> {
  await ensureSchema(db);
  const result = await db
    .prepare(
      "INSERT INTO leads (name, email, source) VALUES (?, ?, ?) ON CONFLICT(email) DO NOTHING",
    )
    .bind(input.name, input.email, input.source)
    .run();
  return { created: (result.meta?.changes ?? 0) > 0 };
}

export async function listLeads(db: D1Like, limit = 200): Promise<Lead[]> {
  await ensureSchema(db);
  const result = await db
    .prepare(
      "SELECT id, name, email, source, created_at FROM leads ORDER BY id DESC LIMIT ?",
    )
    .bind(limit)
    .all<Lead>();
  return result.results ?? [];
}

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/**
 * Best-effort notification to the site owner. A failure here must never make
 * the visitor's submission look failed, so callers ignore the result.
 */
export async function sendLeadNotification(
  env: LeadEnv,
  lead: { name: string | null; email: string; source: string },
): Promise<boolean> {
  if (!env.RESEND_API_KEY || !env.LEAD_NOTIFY_EMAIL) return false;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.RESEND_FROM || "L-ARC <onboarding@resend.dev>",
        to: [env.LEAD_NOTIFY_EMAIL],
        subject: `New L-ARC registration: ${lead.email}`,
        html: `<h2>New registration</h2>
<p><strong>Name:</strong> ${escapeHtml(lead.name ?? "—")}</p>
<p><strong>Email:</strong> ${escapeHtml(lead.email)}</p>
<p><strong>Source:</strong> ${escapeHtml(lead.source)}</p>`,
      }),
    });
    if (!response.ok) {
      // Visible in the Worker logs so a delivery rejection is diagnosable.
      console.error("Resend rejected the notification", response.status, await response.text());
    }
    return response.ok;
  } catch (error) {
    console.error("Resend notification failed", error);
    return false;
  }
}
