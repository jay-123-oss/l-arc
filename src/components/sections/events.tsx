"use client";

import * as React from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export function Events() {
  return (
    <section className="border-b border-line bg-white py-14 sm:py-16">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="h2 text-ink">Upcoming events</h2>
          <Link href="/register" className="link-arrow shrink-0 text-base">
            Get event announcements
          </Link>
        </div>

        <Reveal className="mt-7">
          <div className="rounded-lg border border-line bg-putty-50 p-7 sm:p-9">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-muted">
              Calendar
            </p>
            <p className="mt-3 max-w-[56ch] text-[1.05rem] font-bold leading-snug text-ink">
              No events are scheduled right now.
            </p>
            <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">
              Workshops, hackathons and live classes are announced to registered
              learners first. Register your interest and we will tell you about
              the next one.
            </p>
            <Link href="/register" className="btn btn-ink btn-sm mt-6 inline-flex">
              Register your interest
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
