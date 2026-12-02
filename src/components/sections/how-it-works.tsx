"use client";

import * as React from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

const STEPS = [
  {
    title: "Explore",
    body: "Browse courses, certificates and programs by subject, level or goal. No account needed to look around.",
  },
  {
    title: "Register",
    body: "Register your interest and we will tell you when enrolment opens for the course or program that fits your schedule.",
  },
  {
    title: "Learn & practise",
    body: "Watch lessons, join live classes, write code in the sandbox and get help whenever you get stuck.",
  },
  {
    title: "Show your work",
    body: "Finish the assessments, keep the projects, and carry a record of what you completed.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-b border-line bg-putty-100 py-14 sm:py-16">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="h2 text-ink">Your learning journey in four steps</h2>
          <Link href="/platform/how-it-works" className="link-arrow shrink-0 text-base">
            See the full journey
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-lg bg-white p-5">
                <span className="text-[2.25rem] font-black leading-none tracking-[-0.03em] text-ink/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
