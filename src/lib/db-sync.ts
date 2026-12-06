import { getDb } from "./db";
import * as seed from "./seed";
import { store } from "./store";
import type {
  Article,
  Course,
  Enquiry,
  EventItem,
  EventRegistration,
  Instructor,
  PageRecord,
} from "./types";

const g = globalThis as unknown as { __larc_neon_seeded?: boolean };

/**
 * Seeds Neon Postgres from seed.ts if the database is empty (runs once per process).
 */
export async function ensureNeonSeeded(): Promise<void> {
  const sql = getDb();
  if (!sql || g.__larc_neon_seeded) return;

  const existing = await sql`SELECT COUNT(*)::int AS cnt FROM courses`;
  const count = Number(existing[0]?.cnt ?? 0);

  if (count === 0) {
    for (const i of seed.instructors) {
      await sql`
        INSERT INTO instructors (id, name, headline, bio, expertise, status, email, links, initials, accent)
        VALUES (${i.id}, ${i.name}, ${i.headline}, ${i.bio}, ${JSON.stringify(i.expertise)}::jsonb, ${i.status}, ${i.email}, ${JSON.stringify(i.links ?? [])}::jsonb, ${i.initials}, ${i.accent})
        ON CONFLICT (id) DO NOTHING
      `;
    }
    for (const c of seed.courses) {
      await sql`
        INSERT INTO courses (id, slug, title, category, level, summary, description, outcomes, prerequisites, modules, instructor_id, language, duration, certification, price, status, featured, faqs, updated_at)
        VALUES (${c.id}, ${c.slug}, ${c.title}, ${c.category}, ${c.level}, ${c.summary}, ${c.description}, ${JSON.stringify(c.outcomes)}::jsonb, ${JSON.stringify(c.prerequisites)}::jsonb, ${JSON.stringify(c.modules)}::jsonb, ${c.instructorId}, ${c.language}, ${c.duration}, ${c.certification}, ${c.price}, ${c.status}, ${c.featured}, ${JSON.stringify(c.faqs)}::jsonb, ${c.updatedAt})
        ON CONFLICT (id) DO NOTHING
      `;
    }
    for (const e of seed.events) {
      await sql`
        INSERT INTO events (id, slug, title, type, description, starts_at, ends_at, mode, location, eligibility, registration_deadline, organizer, agenda, team_based, team_size, seats, status, results)
        VALUES (${e.id}, ${e.slug}, ${e.title}, ${e.type}, ${e.description}, ${e.startsAt}, ${e.endsAt}, ${e.mode}, ${e.location}, ${e.eligibility}, ${e.registrationDeadline}, ${e.organizer}, ${JSON.stringify(e.agenda)}::jsonb, ${e.teamBased}, ${e.teamSize ?? null}, ${e.seats ?? null}, ${e.status}, ${e.results ?? null})
        ON CONFLICT (id) DO NOTHING
      `;
    }
    for (const a of seed.articles) {
      await sql`
        INSERT INTO articles (id, slug, title, excerpt, body, category, author, author_role, published_at, updated_at, reading_minutes, status, featured)
        VALUES (${a.id}, ${a.slug}, ${a.title}, ${a.excerpt}, ${a.body}, ${a.category}, ${a.author}, ${a.authorRole}, ${a.publishedAt}, ${a.updatedAt}, ${a.readingMinutes}, ${a.status}, ${a.featured})
        ON CONFLICT (id) DO NOTHING
      `;
    }
    for (const p of seed.pages) {
      await sql`
        INSERT INTO pages (id, slug, title, summary, body, status, updated_at)
        VALUES (${p.id}, ${p.slug}, ${p.title}, ${""}, ${JSON.stringify(p.sections)}, ${p.status}, ${p.updatedAt})
        ON CONFLICT (id) DO NOTHING
      `;
    }
    for (const q of seed.enquiries) {
      await sql`
        INSERT INTO enquiries (id, kind, name, email, phone, organisation, subject, message, status, created_at)
        VALUES (${q.id}, ${q.kind}, ${q.name}, ${q.email}, ${q.meta ? JSON.stringify(q.meta) : null}, ${q.organisation ?? null}, ${q.subject}, ${q.message}, ${q.status}, ${q.createdAt})
        ON CONFLICT (id) DO NOTHING
      `;
    }
    for (const r of seed.registrations) {
      await sql`
        INSERT INTO registrations (id, event_id, name, email, team_name, members, created_at)
        VALUES (${r.id}, ${r.eventId}, ${r.name}, ${r.email}, ${r.teamName ?? null}, ${JSON.stringify(r.organisation ? [r.organisation] : [])}::jsonb, ${r.createdAt})
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  g.__larc_neon_seeded = true;
}

/**
 * Hydrates the process store from Neon Postgres so all SSR pages see persisted DB state.
 */
export async function syncStoreFromNeon(): Promise<void> {
  const sql = getDb();
  if (!sql) return;

  try {
    await ensureNeonSeeded();
  } catch (err) {
    console.warn("Neon sync skipped (falling back to local store):", err instanceof Error ? err.message : err);
    return;
  }
  const s = store();

  const [insRows, crsRows, evtRows, artRows, pgRows, enqRows, regRows] = await Promise.all([
    sql`SELECT * FROM instructors`,
    sql`SELECT * FROM courses`,
    sql`SELECT * FROM events`,
    sql`SELECT * FROM articles`,
    sql`SELECT * FROM pages`,
    sql`SELECT * FROM enquiries ORDER BY created_at DESC`,
    sql`SELECT * FROM registrations ORDER BY created_at DESC`,
  ]);

  if (insRows.length) {
    s.instructors = insRows.map((r) => ({
      id: r.id as string,
      name: r.name as string,
      headline: r.headline as string,
      bio: r.bio as string,
      expertise: r.expertise as string[],
      status: r.status as Instructor["status"],
      email: r.email as string,
      links: (r.links as Instructor["links"]) ?? [],
      initials: r.initials as string,
      accent: r.accent as string,
    }));
  }

  if (crsRows.length) {
    s.courses = crsRows.map((r) => ({
      id: r.id as string,
      slug: r.slug as string,
      title: r.title as string,
      category: r.category as string,
      level: r.level as Course["level"],
      summary: r.summary as string,
      description: r.description as string,
      outcomes: r.outcomes as string[],
      prerequisites: r.prerequisites as string[],
      modules: r.modules as Course["modules"],
      instructorId: r.instructor_id as string,
      language: r.language as string,
      duration: r.duration as string,
      certification: Boolean(r.certification),
      price: r.price === null ? null : Number(r.price),
      status: r.status as Course["status"],
      featured: Boolean(r.featured),
      faqs: r.faqs as Course["faqs"],
      updatedAt: r.updated_at as string,
    }));
  }

  if (evtRows.length) {
    s.events = evtRows.map((r) => ({
      id: r.id as string,
      slug: r.slug as string,
      title: r.title as string,
      type: r.type as EventItem["type"],
      description: r.description as string,
      startsAt: r.starts_at as string,
      endsAt: r.ends_at as string,
      mode: r.mode as EventItem["mode"],
      location: r.location as string,
      eligibility: r.eligibility as string,
      registrationDeadline: r.registration_deadline as string,
      organizer: r.organizer as string,
      agenda: r.agenda as string[],
      teamBased: Boolean(r.team_based),
      teamSize: (r.team_size as string | null) ?? undefined,
      seats: r.seats === null ? undefined : Number(r.seats),
      status: r.status as EventItem["status"],
      results: (r.results as string | null) ?? undefined,
    }));
  }

  if (artRows.length) {
    s.articles = artRows.map((r) => ({
      id: r.id as string,
      slug: r.slug as string,
      title: r.title as string,
      excerpt: r.excerpt as string,
      body: r.body as string,
      category: r.category as string,
      author: r.author as string,
      authorRole: r.author_role as string,
      publishedAt: r.published_at as string,
      updatedAt: r.updated_at as string,
      readingMinutes: Number(r.reading_minutes),
      status: r.status as Article["status"],
      featured: Boolean(r.featured),
    }));
  }

  if (pgRows.length) {
    s.pages = pgRows.map((r) => {
      let sections: string[] = [];
      try {
        sections = JSON.parse(String(r.body || "[]")) as string[];
      } catch {
        sections = [];
      }
      return {
        id: r.id as string,
        slug: r.slug as string,
        title: r.title as string,
        status: r.status as PageRecord["status"],
        updatedAt: r.updated_at as string,
        sections,
      };
    });
  }

  s.enquiries = enqRows.map((r) => {
    let meta: Record<string, string> | undefined;
    if (r.phone) {
      try {
        meta = JSON.parse(String(r.phone)) as Record<string, string>;
      } catch {
        meta = undefined;
      }
    }
    return {
      id: r.id as string,
      kind: r.kind as Enquiry["kind"],
      name: r.name as string,
      email: r.email as string,
      organisation: (r.organisation as string | null) ?? undefined,
      subject: (r.subject as string | null) ?? "",
      message: r.message as string,
      meta,
      status: r.status as Enquiry["status"],
      createdAt: r.created_at as string,
    };
  });

  s.registrations = regRows.map((r) => {
    const arr = (r.members as string[] | null) ?? [];
    return {
      id: r.id as string,
      eventId: r.event_id as string,
      name: r.name as string,
      email: r.email as string,
      teamName: (r.team_name as string | null) ?? undefined,
      organisation: arr[0] ?? undefined,
      createdAt: r.created_at as string,
    };
  });
}

export async function insertEnquiryNeon(q: Enquiry): Promise<void> {
  const sql = getDb();
  if (!sql) return;
  try {
    await sql`
      INSERT INTO enquiries (id, kind, name, email, phone, organisation, subject, message, status, created_at)
      VALUES (${q.id}, ${q.kind}, ${q.name}, ${q.email}, ${q.meta ? JSON.stringify(q.meta) : null}, ${q.organisation ?? null}, ${q.subject}, ${q.message}, ${q.status}, ${q.createdAt})
    `;
  } catch (err) {
    console.warn("Neon insertEnquiryNeon skipped:", err instanceof Error ? err.message : err);
  }
}

export async function insertRegistrationNeon(r: EventRegistration): Promise<void> {
  const sql = getDb();
  if (!sql) return;
  try {
    await sql`
      INSERT INTO registrations (id, event_id, name, email, team_name, members, created_at)
      VALUES (${r.id}, ${r.eventId}, ${r.name}, ${r.email}, ${r.teamName ?? null}, ${JSON.stringify(r.organisation ? [r.organisation] : [])}::jsonb, ${r.createdAt})
    `;
  } catch (err) {
    console.warn("Neon insertRegistrationNeon skipped:", err instanceof Error ? err.message : err);
  }
}

export async function insertNewsletterNeon(id: string, email: string, createdAt: string): Promise<void> {
  const sql = getDb();
  if (!sql) return;
  try {
    await sql`
      INSERT INTO newsletter_subscribers (id, email, created_at)
      VALUES (${id}, ${email}, ${createdAt})
      ON CONFLICT (email) DO NOTHING
    `;
  } catch (err) {
    console.warn("Neon insertNewsletterNeon skipped:", err instanceof Error ? err.message : err);
  }
}
