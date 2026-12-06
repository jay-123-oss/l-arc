import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHead } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { DesktopFrame, PhoneFrame, ScreenProgress } from "@/components/ui/device";
import { ArrowRight, Check, Shield, X, Phone } from "@/components/icons";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "How the L-ARC platform works: roles, architecture, and the deliberate split between the public website and the protected learning app.",
  alternates: { canonical: "/platform" },
};

const roles = [
  {
    role: "Learners",
    access: "Mobile app (after enrolment)",
    does: "Access lessons, run sandbox exercises, join live sessions, take contests, track progress.",
    cant: "Cannot manage content or see other learners' private work.",
  },
  {
    role: "Instructors",
    access: "App + instructor tools (after approval)",
    does: "Build and run courses, schedule sessions, answer doubts, review learner progress.",
    cant: "Cannot approve other instructors or change platform-wide settings.",
  },
  {
    role: "Admin",
    access: "Website CMS + app admin",
    does: "Publish pages, manage the catalogue, review instructor applications, handle enquiries.",
    cant: "Cannot read private learner work outside what an instructor role legitimately needs.",
  },
];

const websiteVsApp = [
  { item: "Course catalogue and details", website: true, app: true },
  { item: "Preview lessons", website: "Limited", app: "Full" },
  { item: "Protected videos and notes", website: false, app: true },
  { item: "Practical sandbox", website: "Public demo only", app: true },
  { item: "Coding contests", website: "Schedule and results", app: true },
  { item: "Live classes", website: "Public schedule", app: true },
  { item: "AI doubt solving", website: false, app: true },
  { item: "One-to-one sessions", website: false, app: true },
  { item: "Progress dashboard", website: false, app: true },
  { item: "Enrolment and payment", website: false, app: true },
];

function Mark({ v }: { v: boolean | string }) {
  if (v === true) return <Check width={15} height={15} className="text-teal-600" aria-label="Yes" />;
  if (v === false) return <X width={15} height={15} className="text-[#c4c4c4]" aria-label="No" />;
  return <span className="text-[0.74rem] text-[#6b6b6b]">{v}</span>;
}

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="The platform"
        title="One product, two surfaces, three roles"
        lede="The website is public and informative. The app is protected and hands-on. Neither tries to do the other's job — that is the whole design."
        trail={[{ label: "Platform" }]}
        meta={[{ k: "Surfaces", v: "2" }, { k: "Roles", v: String(roles.length) }, { k: "Capabilities", v: "10" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/features">
            Explore features
            <ArrowRight width={15} height={15} />
          </ButtonLink>
          <ButtonLink href="/mobile-app" variant="secondary">
            Get the app
          </ButtonLink>
        </div>
      </PageHero>

      {/* Architecture */}
      <Section tone="white">
        <SectionHead
          eyebrow="Architecture"
          title="How the services connect"
          lede="Learners see one app. Underneath, a small number of clearly separated services keep content, identity and learning activity independent."
        />

        <Reveal className="mt-12">
          <div className="grid gap-3 lg:grid-cols-3">
            {[
              {
                title: "Public website",
                sub: "Responsive · SEO · Accessible",
                items: ["Catalogue and events", "Company information", "Enquiries and applications"],
                tone: "light",
              },
              {
                title: "Platform services",
                sub: "Validated APIs · Roles · Content",
                items: ["Authentication and sessions", "Content and publishing", "Forms and business logic"],
                tone: "dark",
              },
              {
                title: "Mobile application",
                sub: "Protected learning experience",
                items: ["Lessons and sandbox", "Live sessions and contests", "Progress and certificates"],
                tone: "teal",
              },
            ].map((card, i) => (
              <div key={card.title} className="relative">
                <div
                  className={[
                    "h-full rounded-2xl border p-6",
                    card.tone === "dark"
                      ? "border-ink-800 bg-ink-950 text-white"
                      : card.tone === "teal"
                        ? "border-teal-200 bg-teal-50"
                        : "border-[#e8e8e5] bg-white",
                  ].join(" ")}
                >
                  <p
                    className={[
                      "eyebrow text-[0.62rem]",
                      card.tone === "dark" ? "text-teal-300" : "text-teal-700",
                    ].join(" ")}
                  >
                    {card.sub}
                  </p>
                  <h3
                    className={[
                      "mt-2 text-[1.15rem] font-semibold",
                      card.tone === "dark" ? "text-white" : "text-ink-950",
                    ].join(" ")}
                  >
                    {card.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {card.items.map((it) => (
                      <li
                        key={it}
                        className={[
                          "flex items-start gap-2 text-[0.85rem]",
                          card.tone === "dark" ? "text-white/65" : "text-[#5f5f5f]",
                        ].join(" ")}
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
                {i < 2 && (
                  <span className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 text-teal-400 lg:block">
                    <ArrowRight width={16} height={16} />
                  </span>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-6">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-[#e8e8e5] bg-sand-50 px-6 py-5 text-[0.82rem] text-[#5f5f5f]">
            <span className="inline-flex items-center gap-2 font-medium text-ink-900">
              <Shield width={15} height={15} className="text-teal-700" /> Supporting layers
            </span>
            {["Content database", "Media storage", "Email and analytics", "App deep links"].map((l) => (
              <span key={l} className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-teal-500" />
                {l}
              </span>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Roles */}
      <Section tone="sand">
        <SectionHead eyebrow="Who can do what" title="Three roles, clearly scoped" />
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#e8e8e5] bg-white">
          <div className="grid grid-cols-1 divide-y divide-[#ebebe6] md:grid-cols-3 md:divide-x md:divide-y-0">
            {roles.map((r) => (
              <div key={r.role} className="p-6">
                <h3 className="text-[1.02rem] font-semibold text-ink-950">{r.role}</h3>
                <p className="mt-1 text-[0.74rem] font-medium text-teal-700">{r.access}</p>
                <p className="mt-4 text-[0.86rem] leading-relaxed text-[#5f5f5f]">{r.does}</p>
                <p className="mt-3 flex items-start gap-2 text-[0.8rem] leading-relaxed text-[#6b6b6b]">
                  <X width={13} height={13} className="mt-0.5 shrink-0 text-[#c4c4c4]" />
                  {r.cant}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Website vs app */}
      <Section tone="white">
        <SectionHead
          eyebrow="Website vs app"
          title="What lives where"
          lede="The most common question we get. This table is the answer."
        />
        <Reveal className="mt-10 overflow-x-auto rounded-2xl border border-[#e8e8e5] scroll-thin">
          <table className="w-full min-w-[34rem] border-collapse text-left">
            <thead>
              <tr className="bg-sand-50">
                <th scope="col" className="px-5 py-3.5 text-[0.72rem] font-semibold uppercase tracking-wider text-[#6b6b6b]">
                  Capability
                </th>
                <th scope="col" className="w-32 px-5 py-3.5 text-[0.72rem] font-semibold uppercase tracking-wider text-[#6b6b6b]">
                  Website
                </th>
                <th scope="col" className="w-32 px-5 py-3.5 text-[0.72rem] font-semibold uppercase tracking-wider text-teal-800">
                  App
                </th>
              </tr>
            </thead>
            <tbody>
              {websiteVsApp.map((row) => (
                <tr key={row.item} className="border-t border-[#ebebe6]">
                  <th scope="row" className="px-5 py-3 text-left text-[0.88rem] font-normal text-ink-900">
                    {row.item}
                  </th>
                  <td className="px-5 py-3">
                    <Mark v={row.website} />
                  </td>
                  <td className="bg-teal-50/40 px-5 py-3">
                    <Mark v={row.app} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Section>

      {/* Screens */}
      <Section tone="sand">
        <SectionHead
          eyebrow="Inside the app"
          title="What learners actually see"
          lede="These are rendered product UI components, not stock photography."
        />
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <DesktopFrame label="app.l-arc / instructor · course builder">
              <div className="grid grid-cols-[10rem_1fr] min-h-[19rem] text-[0.7rem]">
                <div className="border-r border-[#ebebe6] bg-sand-50/60 p-3">
                  <p className="mb-2 text-[0.6rem] font-semibold uppercase tracking-wider text-[#767676]">Course</p>
                  {["Overview", "Modules", "Lessons", "Exercises", "Live sessions", "Contest link", "Learners"].map((m, i) => (
                    <p
                      key={m}
                      className={`rounded-md px-2 py-1.5 ${i === 2 ? "bg-teal-600 text-white" : "text-[#5f5f5f]"}`}
                    >
                      {m}
                    </p>
                  ))}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.78rem] font-semibold text-ink-950">Module 2 · Feature engineering</span>
                    <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[0.58rem] font-semibold text-teal-800">
                      Published
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {[
                      ["Leakage patterns in tabular data", "12:40", true],
                      ["Time-aware splits", "09:12", true],
                      ["Feature stores in miniature", "15:03", false],
                    ].map(([t, d, done]) => (
                      <div key={t as string} className="flex items-center gap-2 rounded-lg border border-[#ebebe6] bg-white px-2.5 py-2">
                        <span className={`h-4 w-4 rounded-full ${done ? "bg-teal-500" : "border border-[#e8e8e5]"}`} />
                        <span className="flex-1 text-[0.72rem] text-ink-900">{t}</span>
                        <span className="text-[0.62rem] text-[#6b6b6b]">{d}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      ["Completion", "62%"],
                      ["Avg. score", "78%"],
                      ["Open doubts", "4"],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-lg bg-sand-50 px-2.5 py-2">
                        <p className="text-[0.55rem] text-[#6b6b6b]">{k}</p>
                        <p className="mt-0.5 text-[0.85rem] font-semibold text-ink-950">{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </DesktopFrame>
          </Reveal>

          <Reveal delay={80} className="flex justify-center lg:justify-end">
            <PhoneFrame className="h-[26rem] w-[13.4rem]" tilt={2}>
              <ScreenProgress />
            </PhoneFrame>
          </Reveal>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#e8e8e5] bg-sand-50 p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="display-md text-ink-950">Ready to look inside?</h2>
              <p className="mt-3 max-w-[44ch] text-[0.92rem] leading-relaxed text-[#4a4a4a]">
                Install the app to see the learning experience for yourself, or dig into each capability first.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink href="/mobile-app">
                <Phone width={15} height={15} />
                Get the App
              </ButtonLink>
              <ButtonLink href="/features" variant="secondary">
                Features
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
