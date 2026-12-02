"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const PILLARS = [
  "Courses built around outcomes, not watch time.",
  "Practice in the same place you learn, with a browser-based sandbox.",
  "Instructors who are reachable, not just recorded.",
  "Events that turn knowledge into something you have shipped.",
  "Progress you can see, and work you can show.",
];

export function PlatformIntro() {
  return (
    <section className="border-b border-line bg-white py-14 sm:py-16">
      <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <h2 className="h2 max-w-[22ch] text-ink">
            More than a course library — a place to practise.
          </h2>

          <ul className="mt-6 space-y-3.5">
            {PILLARS.map((pillar) => (
              <li key={pillar} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink">
                <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-ink" />
                {pillar}
              </li>
            ))}
          </ul>

          <Link href="/about" className="link-arrow mt-7 inline-flex text-base">
            More about L-ARC
          </Link>
        </Reveal>

        <Reveal delay={0.08} className="relative">
          <div className="overflow-hidden rounded-lg">
            <Image
              src="/images/learner.jpg"
              alt="A learner studying online at a laptop in a library"
              width={1184}
              height={880}
              className="h-[300px] w-full object-cover sm:h-[400px]"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>

          <div className="absolute bottom-4 right-4 w-[220px] rounded-lg bg-white p-4 shadow-[0_18px_40px_-28px_rgba(0,38,43,0.7)]">
            <div className="flex items-center gap-1 text-ink">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <p className="mt-2 text-sm font-semibold leading-snug text-ink">
              Learn by doing
            </p>
            <p className="mt-1 text-xs text-muted">
              Every course is designed to end with something you built.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
