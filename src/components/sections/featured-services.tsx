"use client";

import * as React from "react";
import Link from "next/link";
import {
  PlayCircle,
  Monitor,
  Code2,
  Trophy,
  Brain,
  Users,
  Award,
  CalendarDays,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const SERVICES = [
  {
    title: "Online courses",
    description: "Self-paced courses with video lessons, readings and hands-on exercises.",
    icon: PlayCircle,
    href: "/features/online-courses",
  },
  {
    title: "Live classes",
    description: "Instructor-led sessions with Q&A, schedules and recordings for learners.",
    icon: Monitor,
    href: "/features/live-classes",
  },
  {
    title: "Coding sandbox",
    description: "Write, run and share code in the browser — no setup, from lesson one.",
    icon: Code2,
    href: "/features/coding-sandbox",
  },
  {
    title: "Hackathons & contests",
    description: "Time-boxed building challenges with leaderboards, prizes and rankings.",
    icon: Trophy,
    href: "/features/contests",
  },
  {
    title: "AI doubt assistance",
    description: "Instant, course-aware help with concepts, debugging and practice.",
    icon: Brain,
    href: "/features/ai-doubt",
  },
  {
    title: "Mentorship",
    description: "One-to-one guidance and feedback from experienced instructors.",
    icon: Users,
    href: "/features/mentorship",
  },
  {
    title: "Certificates",
    description: "A record of what you completed and what you built.",
    icon: Award,
    href: "/features",
  },
  {
    title: "Workshops",
    description: "Practical, project-based sessions led by practitioners in the field.",
    icon: CalendarDays,
    href: "/features/workshops-hackathons",
  },
];

export function FeaturedServices() {
  return (
    <section className="border-b border-line bg-white py-14 sm:py-16">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="h2 max-w-[26ch] text-ink">
            Everything you need to learn and grow
          </h2>
          <Link href="/features" className="link-arrow shrink-0 text-base">
            Explore all features
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={(i % 4) * 0.05}>
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded-lg border border-line bg-putty-50 p-5 transition-colors hover:border-ink"
              >
                <service.icon className="h-6 w-6 text-ink" strokeWidth={1.6} />
                <h3 className="mt-5 text-base font-bold leading-snug text-ink group-hover:underline">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
