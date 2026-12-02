"use client";

import * as React from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

const PILLARS = [
  {
    title: "Structured paths",
    body: "Courses organised from fundamentals through to portfolio-level work.",
  },
  {
    title: "Practice built in",
    body: "A coding sandbox inside the lesson, not a separate tool to set up.",
  },
  {
    title: "Human support",
    body: "Instructors and mentors you can reach when a concept will not click.",
  },
  {
    title: "Learning on the move",
    body: "The same courses and practice on web and mobile.",
  },
];

export function Stats() {
  return (
    <section className="bg-putty-300">
      <div className="shell py-10 md:py-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="h2 h2-xl max-w-[26ch] text-ink">
            Learning that fits how you actually build skills
          </h2>
          <Link href="/courses" className="link-arrow shrink-0 text-base">
            See what you can study
          </Link>
        </div>

        <dl className="mt-9 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-4">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.05}>
              <div>
                <dt className="text-[1.25rem] font-black leading-snug tracking-[-0.02em] text-ink">
                  {pillar.title}
                </dt>
                <dd className="mt-2 max-w-[30ch] text-sm leading-relaxed text-ink/75">
                  {pillar.body}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
