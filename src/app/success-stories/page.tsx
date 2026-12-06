import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { stories } from "@/lib/seed";
import { formatDate } from "@/components/cards";
import { Shield, Check, ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Verified learner and instructor stories from L-ARC: real starting points, real activities and real outcomes. No fabricated testimonials.",
  alternates: { canonical: "/success-stories" },
};

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Success stories"
        title="Verified outcomes, told honestly"
        lede="Every story below states the starting point, what was actually done, and what changed. Placements, numbers and results are only published where they can be verified."
        trail={[{ label: "Success Stories" }]}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-[0.78rem] font-medium text-teal-800">
          <Shield width={14} height={14} />
          All stories on this page are verified
        </div>
      </PageHero>

      <Section tone="white">
        <div className="space-y-6">
          {stories.map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <article className="grid gap-6 rounded-3xl border border-[#e8e8e5] bg-white p-6 md:grid-cols-[9rem_1fr] md:p-8">
                <div>
                  <span
                    className="grid h-16 w-16 place-items-center rounded-full bg-ink-950 text-[1.15rem] font-semibold text-teal-300"
                    aria-hidden
                  >
                    {s.initials}
                  </span>
                  <p className="mt-4 text-[0.98rem] font-semibold leading-snug text-ink-950">{s.name}</p>
                  <p className="mt-1 text-[0.78rem] leading-snug text-[#6b6b6b]">{s.role}</p>
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2 py-0.5 text-[0.66rem] font-semibold text-teal-800">
                    <Check width={10} height={10} />
                    Verified
                  </p>
                  <p className="mt-2 text-[0.68rem] text-[#8f8f8f]">{formatDate(s.publishedAt)}</p>
                </div>

                <div className="space-y-4 border-t border-[#ebebe6] pt-5 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                  <div>
                    <p className="eyebrow text-[0.6rem] text-[#767676]">Starting point</p>
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-[#4a4a4a]">{s.context}</p>
                  </div>
                  <div>
                    <p className="eyebrow text-[0.6rem] text-[#767676]">What they did</p>
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-[#4a4a4a]">{s.journey}</p>
                  </div>
                  <div className="rounded-xl bg-teal-50/60 px-4 py-3">
                    <p className="eyebrow text-[0.6rem] text-teal-800">Outcome</p>
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-teal-950/85">{s.outcome}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="rounded-2xl border border-[#e8e8e5] bg-sand-50 p-6">
            <p className="text-[0.9rem] font-semibold text-ink-950">How verification works</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-3">
              {[
                "The story is written with the participant's consent",
                "The described activity is checked against platform records",
                "Claims that cannot be verified are left out, not softened",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2 text-[0.82rem] leading-relaxed text-[#5f5f5f]">
                  <Check width={13} height={13} className="mt-1 shrink-0 text-teal-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Section>

      <section className="bg-white pb-16">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-ink-950 p-8 text-white md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="text-[1.3rem] font-semibold">Write your own version</h2>
              <p className="mt-2 max-w-[50ch] text-[0.9rem] leading-relaxed text-white/60">
                Start with a free course. Everything else builds from there.
              </p>
            </div>
            <ButtonLink href="/courses" variant="onDark">
              Browse courses
              <ArrowRight width={14} height={14} />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
