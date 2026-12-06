import { NextResponse } from "next/server";
import { currentAdmin } from "@/lib/auth";
import { store, newId } from "@/lib/store";
import { str, stripDangerous } from "@/lib/validate";
import type { Course, CourseLevel, Article, EventItem, EventType, Enquiry } from "@/lib/types";

type Resource = "courses" | "articles" | "events" | "enquiries" | "pages" | "instructors";
const RESOURCES: Resource[] = ["courses", "articles", "events", "enquiries", "pages", "instructors"];

async function guard() {
  const admin = await currentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  return null;
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

export async function GET(req: Request) {
  const denied = await guard();
  if (denied) return denied;

  const { searchParams } = new URL(req.url);
  const resource = searchParams.get("resource") as Resource | null;
  if (!resource || !RESOURCES.includes(resource)) {
    return NextResponse.json({ error: "Unknown resource." }, { status: 400 });
  }

  // Read-only view of the CMS state: same shape the table screens render.
  const rows = store()[resource] as unknown[];
  return NextResponse.json({ resource, count: rows.length, rows });
}

export async function POST(req: Request) {
  const denied = await guard();
  if (denied) return denied;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const resource = str(body.resource) as Resource;
  const action = str(body.action);
  if (!RESOURCES.includes(resource)) {
    return NextResponse.json({ error: "Unknown resource." }, { status: 400 });
  }

  const s = store();
  const payload = (body.data ?? {}) as Record<string, unknown>;

  /* ── Delete ─────────────────────────────────────────────── */
  if (action === "delete") {
    const id = str(body.id);
    const list = s[resource] as { id: string }[];
    const idx = list.findIndex((x) => x.id === id);
    if (idx === -1) return NextResponse.json({ error: "Not found." }, { status: 404 });
    list.splice(idx, 1);
    return NextResponse.json({ ok: true });
  }

  /* ── Status transitions (publish / archive / review) ────── */
  if (action === "status") {
    const id = str(body.id);
    const status = str(body.status);
    const list = s[resource] as { id: string; status?: string }[];
    const row = list.find((x) => x.id === id);
    if (!row) return NextResponse.json({ error: "Not found." }, { status: 404 });
    const valid: Record<Resource, string[]> = {
      courses: ["published", "draft", "archived"],
      articles: ["published", "draft"],
      events: ["published", "draft", "completed"],
      enquiries: ["new", "in-review", "resolved", "rejected"],
      pages: ["published", "draft"],
      instructors: ["approved", "pending", "rejected"],
    };
    if (!valid[resource].includes(status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 422 });
    }
    row.status = status;
    return NextResponse.json({ ok: true, status });
  }

  /* ── Create ─────────────────────────────────────────────── */
  if (action === "create" || action === "update") {
    const title = str(payload.title);
    if (!title) return NextResponse.json({ errors: { title: "Title is required." } }, { status: 422 });

    if (resource === "courses") {
      const list = s.courses;
      const slug = str(payload.slug) || slugify(title);
      if (action === "create" && list.some((c) => c.slug === slug)) {
        return NextResponse.json({ errors: { slug: "A course with this slug already exists." } }, { status: 409 });
      }
      const base: Omit<Course, "id"> = {
        slug,
        title: stripDangerous(title).slice(0, 140),
        category: str(payload.category) || "General",
        level: (str(payload.level) || "Beginner") as CourseLevel,
        summary: stripDangerous(str(payload.summary)).slice(0, 300),
        description: stripDangerous(str(payload.description)).slice(0, 4000),
        outcomes: str(payload.outcomes).split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 12),
        prerequisites: str(payload.prerequisites).split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 12),
        modules: [],
        instructorId: str(payload.instructorId) || s.instructors[0]?.id || "ins-1",
        language: str(payload.language) || "English",
        duration: str(payload.duration) || "—",
        certification: payload.certification === true || payload.certification === "true",
        price: str(payload.price) === "" ? null : Number(payload.price) || null,
        status: (str(payload.status) || "draft") as Course["status"],
        featured: payload.featured === true || payload.featured === "true",
        faqs: [],
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      if (action === "create") {
        list.unshift({ id: newId("crs"), ...base });
      } else {
        const row = list.find((c) => c.id === str(body.id));
        if (!row) return NextResponse.json({ error: "Not found." }, { status: 404 });
        Object.assign(row, base);
      }
      return NextResponse.json({ ok: true, slug });
    }

    if (resource === "articles") {
      const list = s.articles;
      const slug = str(payload.slug) || slugify(title);
      const bodyText = stripDangerous(str(payload.body)).slice(0, 40000);
      const words = bodyText.split(/\s+/).filter(Boolean).length;
      const base: Omit<Article, "id"> = {
        slug,
        title: stripDangerous(title).slice(0, 160),
        excerpt: stripDangerous(str(payload.excerpt)).slice(0, 300),
        body: bodyText,
        category: str(payload.category) || "Announcements",
        author: str(payload.author) || "L-ARC Team",
        authorRole: str(payload.authorRole) || "Editorial",
        publishedAt: str(payload.publishedAt) || new Date().toISOString().slice(0, 10),
        updatedAt: new Date().toISOString().slice(0, 10),
        readingMinutes: Math.max(1, Math.round(words / 220)),
        status: (str(payload.status) || "draft") as Article["status"],
        featured: payload.featured === true || payload.featured === "true",
      };
      if (action === "create") {
        list.unshift({ id: newId("art"), ...base });
      } else {
        const row = list.find((a) => a.id === str(body.id));
        if (!row) return NextResponse.json({ error: "Not found." }, { status: 404 });
        Object.assign(row, base);
      }
      return NextResponse.json({ ok: true, slug });
    }

    if (resource === "events") {
      const list = s.events;
      const slug = str(payload.slug) || slugify(title);
      const base: Omit<EventItem, "id"> = {
        slug,
        title: stripDangerous(title).slice(0, 160),
        type: (str(payload.type) || "Workshop") as EventType,
        description: stripDangerous(str(payload.description)).slice(0, 3000),
        startsAt: str(payload.startsAt) || new Date().toISOString(),
        endsAt: str(payload.endsAt) || str(payload.startsAt) || new Date().toISOString(),
        mode: (str(payload.mode) || "Online") as EventItem["mode"],
        location: str(payload.location) || "L-ARC Live",
        eligibility: str(payload.eligibility) || "Open to all learners",
        registrationDeadline: str(payload.registrationDeadline) || str(payload.startsAt) || new Date().toISOString(),
        organizer: str(payload.organizer) || "L-ARC Team",
        agenda: str(payload.agenda).split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 20),
        teamBased: payload.teamBased === true || payload.teamBased === "true",
        teamSize: str(payload.teamSize) || undefined,
        seats: str(payload.seats) ? Number(payload.seats) : undefined,
        status: (str(payload.status) || "draft") as EventItem["status"],
      };
      if (action === "create") {
        list.unshift({ id: newId("evt"), ...base });
      } else {
        const row = list.find((e) => e.id === str(body.id));
        if (!row) return NextResponse.json({ error: "Not found." }, { status: 404 });
        Object.assign(row, base);
      }
      return NextResponse.json({ ok: true, slug });
    }

    if (resource === "pages") {
      const list = s.pages;
      if (action === "create") {
        list.push({
          id: newId("pg"),
          slug: str(payload.slug) || "/" + slugify(title),
          title: stripDangerous(title).slice(0, 120),
          status: (str(payload.status) || "draft") as "draft" | "published",
          updatedAt: new Date().toISOString().slice(0, 10),
          sections: str(payload.sections).split("\n").map((x) => x.trim()).filter(Boolean),
        });
      } else {
        const row = list.find((p) => p.id === str(body.id));
        if (!row) return NextResponse.json({ error: "Not found." }, { status: 404 });
        row.title = stripDangerous(title).slice(0, 120);
        row.sections = str(payload.sections).split("\n").map((x) => x.trim()).filter(Boolean);
        row.updatedAt = new Date().toISOString().slice(0, 10);
      }
      return NextResponse.json({ ok: true });
    }

    if (resource === "enquiries") {
      const row = s.enquiries.find((q) => q.id === str(body.id));
      if (!row) return NextResponse.json({ error: "Not found." }, { status: 404 });
      if (payload.status) row.status = str(payload.status) as Enquiry["status"];
      return NextResponse.json({ ok: true });
    }
  }

  return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
}
