import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { features } from "@/lib/seed";
import { iconMap, type IconName, ArrowRight, Check, Users, Target, Sparkles } from "@/components/icons";
import { PhoneFrame, ScreenCourse, ScreenContest } from "@/components/ui/device";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const feature = features.find((f) => f.slug === slug);
  if (!feature) return { title: "Feature not found" };
  return {
    title: feature.title,
    description: feature.summary,
    alternates: { canonical: `/features/${feature.slug}` },
    openGraph: { title: `${feature.title} · L-ARC`, description: feature.summary },
  };
}

export default async function FeatureDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const feature = features.find((f) => f.slug === slug);
  if (!feature) notFound();

  const related = features.filter((f) => feature.related.includes(f.slug));
  const Icon = iconMap[feature.icon as IconName] ?? iconMap.book;

  const ld = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: feature.title,
    description: feature.summary,
    isPartOf: { "@type": "WebSite", name: "L-ARC" },
  };

  return (
    <>
      <PageHero
        eyebrow="Feature"
        title={feature.title}
        lede={feature.summary}
        trail={[{ label: "Features", href: "/features" }, { label: feature.title }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[0.78rem] font-medium text-teal-800 ring-1 ring-teal-200">
            <Icon width={14} height={14} />
            {feature.tagline}
          </span>
          <ButtonLink href="/mobile-app" size="sm">
            See it in the app
            <ArrowRight width={13} height={13} />
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            {/* Problem */}
            <Reveal>
              <h2 className="eyebrow mb-3 text-teal-700">The problem it solves</h2>
              <p className="max-w-[54ch] text-[1.06rem] leading-relaxed text-ink-900">{feature.problem}</p>
            </Reveal>

            {/* How it works */}
            <Reveal className="mt-12">
              <h2 className="eyebrow mb-4 text-teal-700">How it works</h2>
              <ol className="space-y-3">
                {feature.howItWorks.map((step, i) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink-950 text-[0.64rem] font-bold text-white">
                      {i + 1}
                    </span>
                    <p className="text-[0.94rem] leading-relaxed text-[#4a4a4a]">{step}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* Capabilities */}
            <Reveal className="mt-12">
              <h2 className="eyebrow mb-4 text-teal-700">Capabilities</h2>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {feature.capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 rounded-xl border border-[#ebebe6] bg-sand-50/60 px-3.5 py-3">
                    <Check width={14} height={14} className="mt-0.5 shrink-0 text-teal-600" />
                    <span className="text-[0.86rem] leading-snug text-ink-900">{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Benefits split */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-2xl border border-teal-200 bg-teal-50/60 p-5">
                  <p className="flex items-center gap-2 text-[0.88rem] font-semibold text-teal-900">
                    <Users width={15} height={15} /> For students
                  </p>
                  <ul className="mt-3 space-y-2">
                    {feature.studentBenefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-[0.84rem] leading-relaxed text-teal-900/80">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal-600" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={70}>
                <div className="h-full rounded-2xl border border-[#e8e8e5] bg-sand-50 p-5">
                  <p className="flex items-center gap-2 text-[0.88rem] font-semibold text-ink-950">
                    <Target width={15} height={15} className="text-ink-700" /> For instructors
                  </p>
                  <ul className="mt-3 space-y-2">
                    {feature.instructorBenefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-[0.84rem] leading-relaxed text-[#5f5f5f]">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-700" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Sidebar: product visual + related */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <div className="rounded-2xl border border-[#e8e8e5] bg-sand-50 p-5">
                <p className="eyebrow mb-4 text-[0.62rem] text-[#6b6b6b]">In the app</p>
                <div className="flex justify-center">
                  <PhoneFrame className="h-[21rem] w-[11rem]">
                    {feature.group === "practice" ? <ScreenContest /> : <ScreenCourse />}
                  </PhoneFrame>
                </div>
              </div>
            </Reveal>

            {related.length > 0 && (
              <Reveal delay={60}>
                <div className="rounded-2xl border border-[#e8e8e5] p-5">
                  <p className="eyebrow mb-3 text-[0.62rem] text-[#6b6b6b]">Related features</p>
                  <ul className="space-y-1">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link
                          href={`/features/${r.slug}`}
                          className="group flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-[0.86rem] text-ink-900 transition-colors hover:bg-teal-50"
                        >
                          <span>{r.title}</span>
                          <ArrowRight width={13} height={13} className="text-[#c4c4c4] transition-colors group-hover:text-teal-700" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            <Reveal delay={100}>
              <div className="rounded-2xl bg-ink-950 p-5 text-white">
                <Sparkles width={18} height={18} className="text-teal-300" />
                <p className="mt-3 text-[0.92rem] font-semibold leading-snug">Try it inside the app</p>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-white/55">
                  This capability lives in the L-ARC mobile application with your course.
                </p>
                <ButtonLink href="/mobile-app" variant="onDark" size="sm" className="mt-4 w-full">
                  Get the App
                </ButtonLink>
              </div>
            </Reveal>
          </aside>
        </div>
      </Section>

      <section className="border-t border-[#ebebe6] bg-white py-12">
        <div className="container-page flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <Link href="/features" className="inline-flex items-center gap-2 text-[0.86rem] font-medium text-[#5f5f5f] transition-colors hover:text-teal-700">
            <ArrowRight width={14} height={14} className="rotate-180" />
            All features
          </Link>
          <ButtonLink href="/courses" variant="secondary" size="sm">
            Browse courses
            <ArrowRight width={13} height={13} />
          </ButtonLink>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
