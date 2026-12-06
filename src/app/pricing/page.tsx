import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { FaqAccordion } from "@/components/faq-accordion";
import { plans } from "@/lib/seed";
import { Check, X, Alert, ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "L-ARC plans: free access, individual course purchase, premium learning, event access and institutional plans. No invented prices — everything published here is what the platform charges.",
  alternates: { canonical: "/pricing" },
};

const faqs = [
  {
    q: "Why is there no large discount banner?",
    a: "Because the prices are what they are. Course prices are published per course on the catalogue, and nothing on this page is a countdown.",
  },
  {
    q: "What happens to my access if I pay per course?",
    a: "Permanent access to that course's materials. Live classes and one-to-one sessions are included for the duration the course defines.",
  },
  {
    q: "Can I switch from a single course to premium?",
    a: "Yes. Contact the team and the difference is calculated against what you already paid. No double charging.",
  },
  {
    q: "Are certificates included?",
    a: "Only where the course offers certification — that is stated on every course page. Certificates are never sold separately.",
  },
  {
    q: "What is your refund policy?",
    a: "Refunds follow the published refund policy: eligible within a defined window if a substantial portion of the course has not been accessed. The full terms are on the refund policy page.",
  },
  {
    q: "Do institutional plans include everything on this page?",
    a: "Institutional plans are scoped by agreement — seats, term and programme. They are set up with the partnerships team, not purchased online.",
  },
];

export default function PricingPage() {
  const main = plans.filter((p) => p.id !== "plan-institution");
  const institution = plans.find((p) => p.id === "plan-institution")!;

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Transparent, and only as complicated as it needs to be"
        lede="Free entry-level learning, per-course purchase for depth, and custom plans for institutions. What you see is what the platform charges."
        trail={[{ label: "Pricing" }]}
        meta={[{ k: "Plans", v: String(plans.length) }, { k: "Free tier", v: "yes" }, { k: "From", v: "₹2,900" }, { k: "Institutional", v: "custom" }]}
      />

      <Section tone="white">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {main.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <div
                className={[
                  "relative flex h-full flex-col rounded-2xl border p-6",
                  p.featured
                    ? "border-teal-500 bg-white shadow-[0_24px_50px_-30px_rgba(11,135,125,.45)] ring-1 ring-teal-500/20"
                    : "border-[#e8e8e5] bg-white",
                ].join(" ")}
              >
                {p.featured && (
                  <span className="absolute -top-2.5 left-5 rounded-full bg-teal-600 px-2.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-wider text-white">
                    Most common
                  </span>
                )}
                <p className="text-[0.95rem] font-semibold text-ink-950">{p.name}</p>
                <p className="mt-1 text-[0.76rem] leading-snug text-[#6b6b6b]">{p.target}</p>

                <div className="mt-5">
                  <p className="text-[1.5rem] font-semibold leading-tight tracking-tight text-ink-950">{p.price}</p>
                  <p className="mt-0.5 text-[0.74rem] text-[#6b6b6b]">{p.cadence}</p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#ebebe6] pt-5">
                  {p.included.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-[0.82rem] leading-relaxed text-[#4a4a4a]">
                      <Check width={13} height={13} className="mt-1 shrink-0 text-teal-600" />
                      {inc}
                    </li>
                  ))}
                  {p.limits.map((lim) => (
                    <li key={lim} className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-[#767676]">
                      <X width={13} height={13} className="mt-1 shrink-0" />
                      {lim}
                    </li>
                  ))}
                </ul>

                {p.statusNote && (
                  <p className="mt-4 flex items-start gap-1.5 rounded-lg bg-[#fffbf2] px-2.5 py-2 text-[0.72rem] leading-relaxed text-[#8a6d2f]">
                    <Alert width={12} height={12} className="mt-0.5 shrink-0" />
                    {p.statusNote}
                  </p>
                )}

                <div className="mt-auto pt-5">
                  <ButtonLink
                    href={p.id === "plan-free" ? "/courses?level=Beginner" : p.id === "plan-event" ? "/events" : p.id === "plan-individual" ? "/courses" : "/contact?kind=general&subject=Premium+access"}
                    variant={p.featured ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {p.cta}
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Institutional */}
        <Reveal className="mt-6">
          <div className="grid items-center gap-6 rounded-2xl border border-[#e8e8e5] bg-sand-50 p-6 md:grid-cols-[1fr_1fr_auto] md:p-8">
            <div>
              <p className="text-[1rem] font-semibold text-ink-950">{institution.name}</p>
              <p className="mt-1 text-[0.8rem] text-[#6b6b6b]">{institution.target}</p>
              <p className="mt-3 text-[1.3rem] font-semibold text-ink-950">
                {institution.price} <span className="text-[0.78rem] font-normal text-[#6b6b6b]">{institution.cadence}</span>
              </p>
            </div>
            <ul className="space-y-1.5">
              {institution.included.map((i) => (
                <li key={i} className="flex items-start gap-2 text-[0.82rem] leading-relaxed text-[#4a4a4a]">
                  <Check width={13} height={13} className="mt-1 shrink-0 text-teal-600" />
                  {i}
                </li>
              ))}
            </ul>
            <ButtonLink href="/partnerships" className="w-fit shrink-0">
              {institution.cta}
              <ArrowRight width={14} height={14} />
            </ButtonLink>
          </div>
        </Reveal>

        <p className="mt-8 max-w-[70ch] text-[0.8rem] leading-relaxed text-[#6b6b6b]">
          Prices are listed in INR and include applicable platform charges. Course-level prices
          appear on each course page. No figure on this page is a placeholder — if a plan is not
          available, it says so instead of being shown as available.
        </p>
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-4 text-teal-700">Questions</p>
            <h2 className="display-md text-ink-950">Pricing questions, answered plainly</h2>
            <p className="mt-4 max-w-[40ch] text-[0.9rem] leading-relaxed text-[#5f5f5f]">
              If something here is unclear, that is a documentation bug — tell us and we will fix it.
            </p>
            <Link
              href="/contact?kind=general&subject=Pricing+question"
              className="mt-5 inline-flex items-center gap-1.5 text-[0.84rem] font-medium text-teal-700 underline underline-offset-2"
            >
              Ask about pricing
              <ArrowRight width={13} height={13} />
            </Link>
          </div>
          <Reveal>
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
