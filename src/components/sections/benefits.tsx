"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

const LEARNER_BENEFITS = [
  "Self-paced courses with lessons, readings and exercises",
  "A coding sandbox that runs in the browser",
  "Live classes, workshops and hackathons",
  "One-to-one guidance from instructors",
  "AI-assisted help when a concept will not click",
  "A community of learners working on the same problems",
];

const INSTRUCTOR_BENEFITS = [
  "Publish courses and structured learning paths",
  "Schedule live sessions and workshops",
  "Review submissions and give targeted feedback",
  "Message learners directly",
  "See how learners progress through your material",
];

const ORG_BENEFITS = [
  "Cohorted access to courses and learning paths",
  "Progress visibility across a team",
  "Private workshops and hiring-aligned tracks",
  "One place for onboarding and upskilling",
];

const GROUPS = [
  {
    title: "For learners",
    items: LEARNER_BENEFITS,
    href: "/for-students",
    label: "Start learning free",
  },
  {
    title: "For instructors",
    items: INSTRUCTOR_BENEFITS,
    href: "/for-instructors",
    label: "Teach on L-ARC",
  },
  {
    title: "For organizations",
    items: ORG_BENEFITS,
    href: "/for-business",
    label: "Talk to our team",
  },
];

export function Benefits() {
  return (
    <section className="bg-ink text-white">
      <div className="shell py-14 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <h2 className="display text-white">One platform. Three ways to grow.</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/75">
              Whether you are learning, teaching or running a team, L-ARC is
              designed to keep the work visible — progress, feedback and
              outcomes in the same place.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Courses built around outcomes, not watch time",
                "Practice in the same place you learn",
                "Instructors who are reachable, not just recorded",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.95rem] text-white/80">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/for-business"
                className="btn bg-white text-ink border-white hover:bg-transparent hover:text-white"
              >
                Discover L-ARC for Business
              </Link>
              <Link
                href="/for-business"
                className="link-arrow border-b border-white/50 pb-0.5 text-sm text-white no-underline hover:text-brand"
              >
                Talk to our team
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-lg">
              <Image
                src="/images/team.jpg"
                alt="Colleagues collaborating on a project with a laptop"
                width={1184}
                height={880}
                className="h-[280px] w-full object-cover sm:h-[360px]"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-3 md:gap-10">
          {GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08}>
              <h3 className="text-lg font-bold text-white">{group.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-white/70"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={group.href}
                className="link-arrow mt-5 inline-flex text-sm text-white hover:text-brand"
              >
                {group.label}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
