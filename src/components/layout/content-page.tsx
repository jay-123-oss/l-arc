import * as React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { Reveal } from "@/components/ui/reveal";
import { pageContent } from "@/lib/content/pages";
import { cn } from "@/lib/utils";

const VARIANTS: Record<string, string> = {
  ink: "btn btn-ink",
  red: "btn btn-red",
  outline: "btn btn-outline",
};

export function ContentPage({ slug }: { slug: string }) {
  const page = pageContent(slug);

  return (
    <SiteShell>
      <section className="border-b border-line bg-putty-100">
        <div className="shell py-12 sm:py-14 lg:py-16">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-teal">
            {page.eyebrow}
          </p>
          <h1 className="display mt-3 max-w-[22ch] text-ink">{page.title}</h1>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink/80 sm:text-[1.0625rem]">
            {page.lede}
          </p>

          {page.actions && page.actions.length > 0 && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {page.actions.map((action) => (
                <Link
                  key={`${action.href}-${action.label}`}
                  href={action.href}
                  className={VARIANTS[action.variant ?? "ink"]}
                >
                  {action.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="shell py-12 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="space-y-10">
              {page.sections.map((section, i) => (
                <Reveal key={section.heading} delay={i * 0.04}>
                  <section aria-labelledby={`section-${i}`}>
                    <h2
                      id={`section-${i}`}
                      className="text-[1.375rem] font-bold leading-snug tracking-[-0.01em] text-ink"
                    >
                      {section.heading}
                    </h2>
                    {section.body?.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-3 max-w-[68ch] text-[0.95rem] leading-relaxed text-ink/80"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="mt-4 space-y-2.5">
                        {section.bullets.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink/80"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                </Reveal>
              ))}
            </div>

            {page.faq && page.faq.length > 0 && (
              <section className="mt-12" aria-labelledby="faq-heading">
                <h2
                  id="faq-heading"
                  className="text-[1.375rem] font-bold tracking-[-0.01em] text-ink"
                >
                  Frequently asked
                </h2>
                <div className="mt-4 divide-y divide-line border-y border-line">
                  {page.faq.map((item) => (
                    <details key={item.q} className="group py-4">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.95rem] font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal">
                        {item.q}
                        <span className="text-lg leading-none text-teal transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-lg border border-line bg-putty-50 p-6 lg:sticky lg:top-24">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-muted">
                Next step
              </p>
              <p className="mt-2 text-base font-bold leading-snug text-ink">
                Start with one course and keep what you build.
              </p>
              <div className="mt-5 grid gap-2.5">
                <Link href="/courses" className={cn(VARIANTS.ink, "w-full justify-center")}>
                  Browse courses
                </Link>
                <Link href="/register" className={cn(VARIANTS.outline, "w-full justify-center")}>
                  Register your interest
                </Link>
              </div>
              {page.note && (
                <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                  {page.note}
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </SiteShell>
  );
}
