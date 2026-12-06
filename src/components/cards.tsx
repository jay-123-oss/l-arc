import Link from "next/link";
import type { Article, Course, EventItem } from "@/lib/types";
import { ArrowRight, Calendar, Clock, Layers, MapPin } from "./icons";
import { getInstructor } from "@/lib/store";
import { CourseCover } from "./course-cover";

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  return new Date(iso).toLocaleDateString("en-IN", { ...opts, timeZone: "Asia/Kolkata" });
}

export function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
}

const catAccent: Record<string, string> = {
  "Machine Learning": "#0b877d",
  "Artificial Intelligence": "#14504f",
  "Web Development": "#35c4b2",
  Cybersecurity: "#0d3438",
  "Data Science": "#0c6b65",
  "Cloud Computing": "#14a89a",
  "Computer Science": "#0e5552",
};

/* ── Course ─────────────────────────────────────────────── */
export function CourseCard({ course }: { course: Course }) {
  const instructor = getInstructor(course.instructorId);

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl bg-white ring-1 ring-[#e8e8e5] shadow-[0_1px_2px_rgba(8,8,8,.04)] transition-all duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(8,8,8,.28)]"
    >
      <div className="relative">
        <CourseCover course={course} height="h-[9.5rem]" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="rounded-full bg-white/12 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md ring-1 ring-white/20">
            {course.category}
          </span>
          <span className="rounded-full bg-white px-2.5 py-1 text-[0.7rem] font-semibold text-ink-950">
            {course.price === null ? "Free" : `₹${course.price.toLocaleString("en-IN")}`}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/25 to-transparent" />
        <span className="absolute bottom-3 left-4 rounded-full bg-ink-950/55 px-2 py-0.5 text-[0.62rem] font-medium text-white/85 backdrop-blur-sm ring-1 ring-white/10">
          {course.level}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[1.04rem] font-semibold leading-snug tracking-[-0.015em] text-ink-950 transition-colors group-hover:text-teal-800">
          {course.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.88rem] leading-relaxed text-[#636f6b]">{course.summary}</p>

        <div className="mt-4 flex items-center gap-3 text-[0.74rem] text-[#6b6b6b]">
          <span className="inline-flex items-center gap-1.5">
            <Clock width={11} height={11} className="text-teal-600" />
            {course.duration}
          </span>
          <span className="h-1 w-1 rounded-full bg-[#d8d8d3]" />
          <span>{course.language}</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#eeeeea] pt-4">
          {instructor ? (
            <span className="flex min-w-0 items-center gap-2">
              <span
                className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[0.54rem] font-semibold text-white"
                style={{ background: instructor.accent }}
                aria-hidden
              >
                {instructor.initials}
              </span>
              <span className="truncate text-[0.77rem] text-[#5f5f5f]">{instructor.name}</span>
            </span>
          ) : (
            <span className="text-[0.77rem] text-[#6b6b6b]">{course.certification ? "Certificate" : "No certificate"}</span>
          )}
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cream text-ink-900 transition-colors group-hover:bg-ink-950 group-hover:text-white">
            <ArrowRight width={12} height={12} />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ── Event ──────────────────────────────────────────────── */
export function EventCard({ event }: { event: EventItem }) {
  const d = new Date(event.startsAt);
  const upcoming = d.getTime() > Date.now();
  const month = d.toLocaleDateString("en-IN", { month: "short", timeZone: "Asia/Kolkata" }).toUpperCase();
  const day = d.toLocaleDateString("en-IN", { day: "2-digit", timeZone: "Asia/Kolkata" });

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex flex-col gap-5 rounded-xl bg-white p-5 ring-1 ring-[#e8e8e5] shadow-[0_1px_2px_rgba(8,8,8,.04)] transition-all duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(8,8,8,.26)] sm:flex-row sm:items-center sm:gap-6 sm:p-6"
    >
      {/* Date rail */}
      <div className="flex shrink-0 items-center gap-3 sm:w-[4.75rem] sm:flex-col sm:gap-0 sm:border-r sm:border-[#eeeeea] sm:pr-5">
        <span className="text-[0.66rem] font-bold tracking-[0.18em] text-[var(--color-signal)]">{month}</span>
        <span className="text-[1.6rem] font-normal leading-none tracking-tight text-ink-950">{day}</span>
        <span className="text-[0.66rem] text-[#767676] sm:mt-1">{formatTime(event.startsAt)}</span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-ink-950 px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-white">
            {event.type}
          </span>
          <span className="rounded-full px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-[#5c5c5c] ring-1 ring-[#e8e8e5]">
            {upcoming ? "Open" : "Completed"}
          </span>
          {event.teamBased && (
            <span className="inline-flex items-center gap-1 text-[0.68rem] text-[#6b6b6b]">
              <Layers width={11} height={11} />
              Teams of {event.teamSize}
            </span>
          )}
        </div>

        <h3 className="text-[1.06rem] font-semibold leading-snug tracking-[-0.01em] text-ink-950 transition-colors group-hover:text-teal-800">
          {event.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 max-w-[62ch] text-[0.88rem] leading-relaxed text-[#636f6b]">
          {event.description}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.75rem] text-[#6b6b6b]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar width={12} height={12} className="text-teal-700" />
            {formatDate(event.startsAt, { weekday: "short", day: "numeric", month: "long" })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin width={12} height={12} className="text-teal-700" />
            {event.mode === "Online" ? "Online" : event.location}
          </span>
        </div>
      </div>

      <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-full bg-cream text-ink-900 transition-colors group-hover:bg-ink-950 group-hover:text-white sm:grid">
        <ArrowRight width={14} height={14} />
      </span>
    </Link>
  );
}

/* ── Article ────────────────────────────────────────────── */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/knowledge-hub/${article.slug}`}
      className="group flex h-full flex-col rounded-xl bg-white p-6 ring-1 ring-[#e8e8e5] shadow-[0_1px_2px_rgba(8,8,8,.04)] transition-all duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(8,38,42,.07),0_28px_50px_-28px_rgba(8,38,42,.38)]"
    >
      <div className="mb-4 flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
        <span className="h-[2px] w-4 bg-[var(--color-signal)]" />
        <span className="text-[#5c5c5c]">{article.category}</span>
      </div>

      <h3 className="text-[1.1rem] font-medium leading-[1.35] tracking-[-0.015em] text-ink-950 transition-colors group-hover:text-teal-800">
        {article.title}
      </h3>
      <p className="mt-2.5 line-clamp-3 text-[0.89rem] leading-relaxed text-[#636f6b]">{article.excerpt}</p>

      <div className="mt-auto flex items-center gap-2.5 pt-6 text-[0.75rem] text-[#6b6b6b]">
        <span className="font-medium text-ink-800">{article.author}</span>
        <span className="h-1 w-1 rounded-full bg-[#d8d8d3]" />
        <span>{article.readingMinutes} min read</span>
      </div>
    </Link>
  );
}
