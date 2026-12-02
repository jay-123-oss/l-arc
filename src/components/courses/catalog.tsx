"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { CourseCard } from "@/components/ui/course-card";
import { COURSES, COURSE_TABS } from "@/lib/content/courses";
import { cn } from "@/lib/utils";

export function Catalog({
  initialQuery = "",
  initialSubject = "",
}: {
  initialQuery?: string;
  initialSubject?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [subject, setSubject] = useState(initialSubject);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesSubject = !subject || course.subject === subject;
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.subject.toLowerCase().includes(q) ||
        course.meta.toLowerCase().includes(q);
      return matchesSubject && matchesQuery;
    });
  }, [query, subject]);

  const reset = () => {
    setQuery("");
    setSubject("");
  };

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full max-w-[420px] items-center rounded-lg border border-ink/40 bg-white focus-within:border-ink">
          <span className="pl-3 text-muted">
            <Search className="h-4 w-4" />
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses"
            aria-label="Search courses"
            className="w-full bg-transparent px-2.5 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="mr-2 grid h-6 w-6 place-items-center rounded-full text-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <p className="text-sm text-muted" aria-live="polite">
          {results.length} {results.length === 1 ? "course" : "courses"}
          {subject ? ` in ${subject}` : ""}
        </p>
      </div>

      <div role="tablist" aria-label="Filter by subject" className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          role="tab"
          aria-selected={!subject}
          onClick={() => setSubject("")}
          className={cn("chip", !subject && "chip-active")}
        >
          All subjects
        </button>
        {COURSE_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={subject === tab}
            onClick={() => setSubject(tab)}
            className={cn("chip", subject === tab && "chip-active")}
          >
            {tab}
          </button>
        ))}
      </div>

      {results.length > 0 ? (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="mt-7 rounded-lg border border-line bg-putty-50 p-8">
          <p className="text-base font-bold text-ink">No courses match that yet.</p>
          <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-muted">
            Courses are added as they are ready, so this subject may be in
            preparation. Clear the filters to see the full catalogue.
          </p>
          <button type="button" onClick={reset} className="btn btn-ink btn-sm mt-5">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
