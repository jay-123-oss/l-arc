"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { CourseCard } from "@/components/ui/course-card";
import { COURSES, COURSE_TABS, type CourseTab } from "@/lib/content/courses";

export function Hero() {
  const [tab, setTab] = useState<CourseTab>("Artificial Intelligence");
  const reduced = useReducedMotion();

  const courses = useMemo(() => COURSES.filter((c) => c.subject === tab), [tab]);

  return (
    <section className="border-b border-line bg-white pb-12 pt-8 sm:pt-10">
      <div className="shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="h2 max-w-[20ch] text-ink">Explore top courses</h2>
          <Link href="/courses" className="link-arrow shrink-0 text-sm md:text-base">
            Explore all courses and programs
          </Link>
        </div>

        <form action="/search" className="mt-6 flex max-w-[440px] items-center rounded-lg border border-ink/40 bg-white focus-within:border-ink">
          <span className="pl-3 text-muted">
            <Search className="h-4 w-4" />
          </span>
          <input
            name="q"
            placeholder="What do you want to learn?"
            aria-label="Search courses"
            className="w-full bg-transparent px-2.5 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <button type="submit" className="btn btn-ink btn-sm m-1">
            Search
          </button>
        </form>

        {/* Subject chips — edX's 12px-radius outlined chips */}
        <div
          role="tablist"
          aria-label="Course subjects"
          className="no-scrollbar mt-6 flex flex-wrap gap-2"
        >
          {COURSE_TABS.map((subject) => {
            const active = subject === tab;
            return (
              <button
                key={subject}
                role="tab"
                aria-selected={active}
                onClick={() => setTab(subject)}
                className={cn("chip", active && "chip-active")}
              >
                {subject}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {courses.map((course, i) => (
              <motion.div
                key={course.id}
                layout
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{
                  duration: 0.32,
                  delay: reduced ? 0 : i * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
