import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { EcosystemGrid } from "@/components/ecosystem-grid";
import { features } from "@/lib/seed";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Every L-ARC capability: online courses, live classes, workshops, hackathons, AI doubt solving, practical sandbox, coding contests, community and one-to-one interaction.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "L-ARC platform features",
    itemListElement: features.map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: f.title,
      description: f.summary,
      url: `/features/${f.slug}`,
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Nine capabilities that work as one"
        lede="Each feature below has a dedicated page covering the problem it solves, how it works, what learners and instructors get from it, and what it connects to."
        trail={[{ label: "Features" }]}
        meta={[{ k: "Capabilities", v: String(features.length) }, { k: "Groups", v: "3" }, { k: "Detail pages", v: String(features.length) }]}
      >
        <div className="flex flex-wrap gap-2">
          {features.map((f) => (
            <Link
              key={f.slug}
              href={`/features/${f.slug}`}
              className="rounded-full border border-[#e8e8e5] bg-white px-3 py-1.5 text-[0.78rem] font-medium text-ink-800 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
            >
              {f.title}
            </Link>
          ))}
        </div>
      </PageHero>

      <Section tone="white">
        <EcosystemGrid />
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-4 text-teal-700">How to read a feature page</p>
            <h2 className="display-md text-ink-950">Same structure, every capability</h2>
            <p className="mt-4 max-w-[42ch] text-[0.94rem] leading-relaxed text-[#5f5f5f]">
              Consistency is not decoration — it lets you compare features honestly instead of
              reading marketing copy.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {[
              "What the feature is for",
              "Which problem it actually solves",
              "How the experience works, step by step",
              "Its concrete capabilities",
              "What learners gain",
              "What instructors gain",
              "Related features and next steps",
            ].map((s, i) => (
              <Reveal key={s} delay={i * 40}>
                <li className="flex items-start gap-3 rounded-xl border border-[#e8e8e5] bg-white p-4">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-50 text-[0.66rem] font-bold text-teal-700">
                    {i + 1}
                  </span>
                  <span className="text-[0.87rem] leading-snug text-ink-900">{s}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <section className="bg-white py-16">
        <div className="container-page text-center">
          <h2 className="display-md text-ink-950">Not sure where to start?</h2>
          <p className="mx-auto mt-4 max-w-[44ch] text-[0.94rem] leading-relaxed text-[#4a4a4a]">
            The platform page shows how these features connect into a single journey.
          </p>
          <Link
            href="/platform"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink-950 px-6 py-3 text-[0.88rem] font-medium text-white transition-colors hover:bg-ink-800"
          >
            Platform overview
            <ArrowRight width={15} height={15} />
          </Link>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
