"use client";

import * as React from "react";
import {
  Brain,
  Code2,
  LineChart,
  Briefcase,
  Palette,
  HeartPulse,
} from "lucide-react";
import type { Course } from "@/lib/content/courses";

const ICONS = {
  brain: Brain,
  code: Code2,
  chart: LineChart,
  briefcase: Briefcase,
  palette: Palette,
  pulse: HeartPulse,
};

/**
 * edX course card anatomy: 332px tall white card, 12px radius,
 * 104px image strip with a white logo tile, 18px/700 title,
 * institution line, and a putty "program type" pill.
 */
export function CourseCard({ course }: { course: Course }) {
  const Icon = ICONS[course.icon] ?? Brain;

  return (
    <a
      href={`/courses/${course.id}`}
      className="card card-hover group flex h-[332px] flex-col overflow-hidden"
    >
      <div
        className="relative h-[104px] shrink-0 overflow-hidden rounded-t-lg"
        style={{
          backgroundImage: `linear-gradient(120deg, ${course.from} 0%, ${course.to} 100%)`,
        }}
      >
        <Icon
          aria-hidden
          className="absolute -bottom-6 left-2 h-28 w-28 text-white/10"
          strokeWidth={1}
        />
        <span className="absolute left-5 top-4 grid h-[58px] w-[58px] place-items-center rounded bg-white px-1 text-center text-[0.6rem] font-extrabold uppercase leading-tight tracking-[0.06em] text-ink">
          L-ARC
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 pt-4 sm:px-6">
        <h3 className="line-clamp-3 text-[1.0625rem] font-bold leading-[1.35] text-ink group-hover:underline">
          {course.title}
        </h3>
        <p className="mt-2 line-clamp-1 text-sm text-ink/75">{course.org}</p>

        <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pb-5">
          <span className="type-pill">{course.type}</span>
          <span className="text-xs text-muted">{course.meta}</span>
        </div>
      </div>
    </a>
  );
}
