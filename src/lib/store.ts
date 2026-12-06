import { randomUUID } from "crypto";
import * as seed from "./seed";
import type {
  Article,
  Course,
  Enquiry,
  EventItem,
  EventRegistration,
  Instructor,
  PageRecord,
} from "./types";
import type { ReviewItem } from "./review";

/**
 * In-memory store.
 *
 * Deliberately process-local: this is the demo layer described in the brief
 * (Phase 6-7 CMS arrives with a database). It survives client navigations and
 * route handlers for the lifetime of the server process, and reseeds on restart.
 *
 * A globalThis guard keeps a single instance alive across HMR in development,
 * which would otherwise reset state on every edit.
 */

interface Store {
  courses: Course[];
  events: EventItem[];
  articles: Article[];
  instructors: Instructor[];
  pages: PageRecord[];
  enquiries: Enquiry[];
  registrations: EventRegistration[];
  sessions: Map<string, { email: string; createdAt: number }>;
}

const g = globalThis as unknown as { __larc_store?: Store };

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T;
}

function createStore(): Store {
  return {
    courses: clone(seed.courses),
    events: clone(seed.events),
    articles: clone(seed.articles),
    instructors: clone(seed.instructors),
    pages: clone(seed.pages),
    enquiries: clone(seed.enquiries),
    registrations: clone(seed.registrations),
    sessions: new Map(),
  };
}

export function store(): Store {
  if (!g.__larc_store) g.__larc_store = createStore();
  return g.__larc_store;
}

export function resetStore() {
  g.__larc_store = createStore();
}

export const newId = (prefix: string) => `${prefix}-${randomUUID().slice(0, 8)}`;

/* ── Read helpers (used by server components) ─────────────── */

export const getPublishedCourses = () => store().courses.filter((c) => c.status === "published");
export const getCourseBySlug = (slug: string) => store().courses.find((c) => c.slug === slug);
export const getInstructor = (id: string) => store().instructors.find((i) => i.id === id);

export const getPublishedEvents = () => store().events.filter((e) => e.status !== "draft");
export const getEventBySlug = (slug: string) => store().events.find((e) => e.slug === slug);

export const getPublishedArticles = () => store().articles.filter((a) => a.status === "published");
export const getArticleBySlug = (slug: string) => store().articles.find((a) => a.slug === slug);

/* ── Derived helpers ─────────────────────────────────────── */

export function eventPhase(e: EventItem): "upcoming" | "past" {
  return new Date(e.startsAt).getTime() > Date.now() ? "upcoming" : "past";
}

export function sortByStart(events: EventItem[]) {
  return [...events].sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
}

export function registrationCount(eventId: string) {
  return store().registrations.filter((r) => r.eventId === eventId).length;
}

export type { ReviewItem };
