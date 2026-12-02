"use client";

import * as React from "react";
import Link from "next/link";
import {
  Brain,
  Code2,
  LineChart,
  Briefcase,
  Palette,
  HeartPulse,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const SUBJECTS = [
  { title: "Artificial Intelligence", count: "Python, ML foundations, applied AI", icon: Brain },
  { title: "Computer Science", count: "Programming, algorithms, systems", icon: Code2 },
  { title: "Data Science", count: "Statistics, analysis, visualisation", icon: LineChart },
  { title: "Business", count: "Strategy, product, operations", icon: Briefcase },
  { title: "Design", count: "Research, interfaces, design systems", icon: Palette },
  { title: "Healthcare", count: "Health data and applied technology", icon: HeartPulse },
];

export function LearningCategories() {
  return (
    <section className="border-b border-line bg-white py-14 sm:py-16">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="h2 text-ink">Popular topics</h2>
          <Link href="/courses/subjects" className="link-arrow text-base">
            View all subjects
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((subject, i) => (
            <Reveal key={subject.title} delay={(i % 3) * 0.05}>
              <Link
                href="/courses/subjects"
                className="group flex h-full items-center gap-4 rounded-lg border border-line bg-putty-100 p-5 transition-colors hover:border-ink"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white text-ink">
                  <subject.icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <span>
                  <span className="block text-[1.05rem] font-bold leading-snug text-ink group-hover:underline">
                    {subject.title}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted">
                    {subject.count}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
