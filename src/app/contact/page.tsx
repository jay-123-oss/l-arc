import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { EnquiryForm } from "@/components/enquiry-form";
import { site } from "@/lib/site";
import { Users, Layers, Shield, Alert, ArrowRight } from "@/components/icons";



export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact L-ARC: student support, instructor enquiries, partnership requests, technical support and general enquiries.",
  alternates: { canonical: "/contact" },
};

const routes = [
  { kind: "student", t: "Student support", d: "Course access, enrolment and app questions.", icon: Users },
  { kind: "instructor-application", t: "Instructor enquiry", d: "Teaching on L-ARC or an application in progress.", icon: Layers },
  { kind: "partnership", t: "Partnership", d: "Colleges, institutions and organisations.", icon: Shield },
  { kind: "technical", t: "Technical support", d: "App installation, sign-in and sandbox problems.", icon: Alert },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string; subject?: string }>;
}) {
  const sp = await searchParams;
  const valid = ["general", "student", "partnership", "technical", "instructor-application"];
  const kind = sp.kind && valid.includes(sp.kind) ? sp.kind : "general";

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the right team"
        lede="Choose a category and your message is routed to the people who handle it. General enquiries get a human reply, not an autoresponder loop."
        trail={[{ label: "Contact" }]}
      />

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div>
            <div className="space-y-2.5">
              {routes.map((r) => {
                const Icon = r.icon;
                const active = kind === r.kind;
                return (
                  <Link
                    key={r.kind}
                    href={`/contact?kind=${r.kind}`}
                    className={[
                      "flex items-start gap-3 rounded-xl border p-4 transition-colors",
                      active ? "border-teal-400 bg-teal-50/70" : "border-[#e8e8e5] hover:border-teal-300 hover:bg-sand-50",
                    ].join(" ")}
                    aria-current={active ? "page" : undefined}
                  >
                    <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${active ? "bg-teal-600 text-white" : "bg-sand-100 text-ink-700"}`}>
                      <Icon width={15} height={15} />
                    </span>
                    <div>
                      <p className="text-[0.9rem] font-semibold text-ink-950">{r.t}</p>
                      <p className="mt-0.5 text-[0.79rem] leading-snug text-[#6b6b6b]">{r.d}</p>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-8 rounded-xl border border-[#e6e9ef] bg-sand-50 p-5">
              <p className="eyebrow text-[0.62rem] text-[#6b6b6b]">Email</p>
              <a href={`mailto:${site.email}`} className="mt-1.5 block text-[0.9rem] font-medium text-teal-700 underline underline-offset-2">
                {site.email}
              </a>
              <p className="mt-3 text-[0.78rem] leading-relaxed text-[#6b6b6b]">
                Looking for a quick answer instead? The{" "}
                <Link href="/help" className="font-medium text-teal-700 underline underline-offset-2">
                  Help Center
                </Link>{" "}
                covers most account, install and access questions.
              </p>
            </div>
          </div>

          <Reveal>
            <div className="rounded-2xl border border-[#e8e8e5] bg-sand-50/50 p-6 md:p-7">
              <EnquiryForm
                variant="contact"
                defaultKind={kind}
                defaultSubject={sp.subject ? decodeURIComponent(sp.subject) : undefined}
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <section className="bg-sand-50 py-14">
        <div className="container-page">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["Response time", "Two working days", "For enquiries submitted through this form."],
              ["Instructor applications", "Review queue", "Reviewed by the team; access follows approval."],
              ["Data requests", "Privacy request", "Use the general category and mention data in the subject."],
            ].map(([k, v, d]) => (
              <div key={k} className="rounded-xl border border-[#e8e8e5] bg-white p-5">
                <p className="eyebrow text-[0.6rem] text-[#767676]">{k}</p>
                <p className="mt-1.5 text-[0.95rem] font-semibold text-ink-950">{v}</p>
                <p className="mt-1 text-[0.79rem] leading-relaxed text-[#6b6b6b]">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4 text-[0.82rem]">
            <Link href="/security" className="inline-flex items-center gap-1.5 font-medium text-teal-700">
              Security & trust <ArrowRight width={12} height={12} />
            </Link>
            <Link href="/legal/privacy" className="font-medium text-teal-700 underline underline-offset-2">
              Privacy policy
            </Link>
            <Link href="/legal/terms" className="font-medium text-teal-700 underline underline-offset-2">
              Terms of service
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/** Reads live CMS state: render per request so edits appear immediately. */
export const dynamic = "force-dynamic";
