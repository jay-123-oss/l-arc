"use client";

import * as React from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export function Resources() {
  return (
    <section className="border-b border-line bg-putty-100 py-14 sm:py-16">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="h2 text-ink">Resources for learners</h2>
          <Link href="/register" className="link-arrow shrink-0 text-base">
            Get new guides by email
          </Link>
        </div>

        <Reveal className="mt-7">
          <div className="rounded-lg border border-line bg-white p-7 sm:p-9">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-muted">
              Knowledge hub
            </p>
            <p className="mt-3 max-w-[56ch] text-[1.05rem] font-bold leading-snug text-ink">
              The first guides are being written now.
            </p>
            <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">
              Practical guides on learning programming, preparing for
              hackathons and presenting your work will be published here as they
              are ready. No placeholder articles.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
