"use client";

import * as React from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export function CTA() {
  return (
    <section className="bg-ink">
      <div className="shell flex flex-col gap-7 py-12 md:flex-row md:items-center md:justify-between md:py-14">
        <Reveal>
          <h2 className="display max-w-[24ch] text-white">
            Start with one course. Keep what you build.
          </h2>
          <p className="mt-3 max-w-lg text-base text-white/70">
            Create a free account to explore the catalogue, join a live session
            and see how L-ARC fits the way you learn.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link href="/register" className="btn btn-red">
            Join for free
          </Link>
          <Link href="/courses" className="btn btn-outline-light">
            Explore courses
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
