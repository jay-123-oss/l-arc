"use client";

import * as React from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export function Testimonials() {
  return (
    <section className="border-b border-line bg-white py-14 sm:py-16">
      <div className="shell">
        <Reveal className="mx-auto max-w-[62ch] text-center">
          <h2 className="h2-sm text-ink">Built with learners, in the open</h2>
          <p className="mt-4 text-base leading-relaxed text-ink/75">
            We are onboarding our first cohorts now. Learner stories will be
            published here as they are completed — with permission, and in the
            learner&apos;s own words.
          </p>
          <Link href="/register" className="link-arrow mt-7 inline-flex text-base">
            Join the first cohort
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
