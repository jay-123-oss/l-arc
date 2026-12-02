# L-ARC — Infrastructure & Data

_Last updated: 2 December 2026_

This document records what actually runs in production code. Anything not listed
here is not implemented.

## Hosting

| Piece | Service | Status |
|---|---|---|
| Site runtime | Cloudflare Workers (Next.js 16.4.6 via `@opennextjs/cloudflare` 1.20.12) | Build verified locally; preview deploy blocked by a Sites connection error |
| Database | Cloudflare D1, binding `DB` | Provisioned for the **preview** environment |
| File storage | Cloudflare R2, binding `FILES` | Binding present in local config, unused by the app |
| Email | Resend (transactional HTTP API) | Key configured; delivery restricted until a domain is verified |

Deployment is prepared by `sites_prepare_next`, which writes
`freebuff.wrangler.jsonc` (local) and `freebuff-sites-build/manifest.json`
(deployment manifest). Both are generated; do not hand-edit them for publishing.

## Data model

One table, created on first write from `src/lib/leads.ts`:

```sql
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  source TEXT NOT NULL DEFAULT 'register',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

- Emails are stored lower-cased and unique case-insensitively.
- No passwords, no course progress, no session data is stored yet.
- The schema is created lazily by the application because the hosting platform
  does not expose arbitrary SQL writes.

## Endpoints

| Route | Method | Auth | Behaviour |
|---|---|---|---|
| `/api/register` | POST | None (public) | Validates name/email, inserts a lead, returns `{ ok, duplicate }`. Hidden `company` field silently drops bots; in-memory throttle of 5 requests per minute per IP. |
| `/api/leads` | GET | `x-admin-key` header must equal `ADMIN_KEY` | Returns up to 200 leads, newest first, `Cache-Control: no-store`. |
| `/admin/leads` | GET | Admin key entered in the page | Client-rendered list of registrations; excluded from search engines and not linked from the site. |

## Environment variables / secrets

| Name | Required for | Notes |
|---|---|---|
| `DB` | Registration | Binding, not a variable. Attached on deploy. |
| `ADMIN_KEY` | `/api/leads`, `/admin/leads` | Without it the admin routes answer 503. Set as a secret. |
| `RESEND_API_KEY` | Owner notification email | From the Resend dashboard. Without it, registrations are still stored, no email is sent. |
| `LEAD_NOTIFY_EMAIL` | Owner notification email | Inbox that receives "New L-ARC registration". |
| `RESEND_FROM` | Optional | Defaults to `L-ARC <onboarding@resend.dev>`, which only delivers to the Resend account's own address until a domain is verified. |

Secrets belong in Sites → Secrets (or `wrangler secret put`), never in the repo.

### Configured secrets (preview)

`RESEND_API_KEY`, `ADMIN_KEY` and `LEAD_NOTIFY_EMAIL` are set for the preview
environment. They are not repeated here.

### Email delivery limitation

Without a verified sending domain, Resend (403 `validation_error`) only delivers
to the address that owns the API key's account. A notification to any other
inbox is rejected; the registration is still stored and the rejection is written
to the Worker log. To deliver to `LEAD_NOTIFY_EMAIL` either:

1. verify a domain at resend.com/domains and set `RESEND_FROM` to an address on
   that domain, or
2. point `LEAD_NOTIFY_EMAIL` at the Resend account's own address.

The API key supplied is send-only (`restricted_api_key`), so it cannot read
domains or other account data.

## Local development

`next.config.ts` calls `initOpenNextCloudflareForDev({ configPath:
"./freebuff.wrangler.jsonc" })`, so `npm run dev` provides a local D1 database
and the vars declared in that config. The local database lives under
`.wrangler/` (git-ignored).

Verification performed against a local workerd instance:

- valid registration → `200 {"ok":true,"duplicate":false}`
- same email, different case → `200 {"ok":true,"duplicate":true}`
- invalid email → `400`
- `/api/leads` without a key → `401`
- `/api/leads` with the admin key → `200` plus the stored row
- `/admin/leads` → `200`

## Not implemented

- User accounts, passwords, sessions, course progress
- Payments
- R2 uploads
- Owner notification to a non-account inbox (blocked by the unverified domain)
- Production deployment
