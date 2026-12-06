import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronDown } from "../icons";
import { HeroFade, TitleReveal } from "../motion/hero";

/**
 * Shared page hero. Paper ground, large dark type, teal eyebrow, quiet
 * breadcrumb chips and an optional facts rail — the same light language as the
 * homepage rather than a dark band on every page.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  trail = [],
  children,
  meta,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  trail?: { label: string; href?: string }[];
  children?: ReactNode;
  /** Real numbers only — invented figures are never shown. */
  meta?: { k: string; v: string }[];
  tone?: "light" | "dark";
}) {
  const items = [{ label: "Home", href: "/" }, ...trail];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.label,
      ...(t.href ? { item: t.href } : {}),
    })),
  };

  return (
    <section className="relative isolate overflow-hidden border-b border-[#dfd7c9] bg-[#f2efe9]">
      <div className="container-page relative pb-14 pt-28 md:pb-18 md:pt-32">
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex flex-wrap items-center gap-2 text-[0.72rem]">
            {items.map((t, i) => {
              const last = i === items.length - 1;
              return (
                <li key={`${t.label}-${i}`} className="flex items-center gap-2">
                  {t.href && !last ? (
                    <Link
                      href={t.href}
                      className="rounded-full border border-[#e4e0d6] px-2.5 py-1 text-[#6b6a63] transition-colors hover:border-teal-600/40 hover:text-teal-700"
                    >
                      {t.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="rounded-full bg-ink-950 px-2.5 py-1 text-white/85">
                      {t.label}
                    </span>
                  )}
                  {!last && <ChevronDown width={10} height={10} className="-rotate-90 text-[#b5b1a6]" />}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className={meta?.length ? "grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]" : "grid gap-10"}>
          <div className="max-w-[54rem]">
            {eyebrow && (
              <HeroFade delay={0.02}>
                <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#57564f]">
                  <span className="inline-block h-[1px] w-6 bg-[#242424]" />
                  {eyebrow}
                </p>
              </HeroFade>
            )}

            <h1 className="display-xl mt-6 text-ink-950">
              <TitleReveal>{title}</TitleReveal>
            </h1>

            {lede && (
              <HeroFade delay={0.22}>
                <p className="mt-6 max-w-[58ch] text-[1.04rem] leading-[1.72] text-[#57564f]">{lede}</p>
              </HeroFade>
            )}

            {children && (
              <HeroFade delay={0.3}>
                <div className="mt-9">{children}</div>
              </HeroFade>
            )}
          </div>

          {meta?.length ? (
            <div className="hidden lg:block">
              <HeroFade delay={0.35}>
                <div className="border-t border-[#d8d3c6] pt-5">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#8b877c]">
                    On this page
                  </p>
                  <dl className="mt-3 space-y-2">
                    {meta.map((m, i) => (
                      <div key={i} className="flex items-baseline justify-between gap-3 text-[0.8rem]">
                        <dt className="text-[#6b6a63]">{m.k}</dt>
                        <dd className="font-mono text-[0.72rem] text-teal-700">{m.v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </HeroFade>
            </div>
          ) : null}
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
