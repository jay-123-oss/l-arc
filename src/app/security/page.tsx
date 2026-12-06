import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Shield, Check, Alert, ArrowRight } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security & Trust",
  description:
    "How L-ARC protects learner and instructor data: authentication, role-based access, transport and storage practices, and how to report a security issue.",
  alternates: { canonical: "/security" },
};

const practices = [
  {
    t: "Authentication",
    d: "Accounts require a verified email. Sessions use short-lived, HTTP-only, same-site cookies. Administrative sessions expire after eight hours and are rate-limited at sign-in.",
  },
  {
    t: "Role-based access control",
    d: "Learners, instructors and administrators have separate, explicitly scoped permissions. Instructor access is granted only after review; public website actions never grant platform access.",
  },
  {
    t: "Input validation",
    d: "Every public form is validated on the server, not just in the browser. Free-text input is sanitised, and submissions are rate-limited per client.",
  },
  {
    t: "Transport and storage",
    d: "All traffic is served over TLS. Passwords are never stored in plain text. Media uploads are restricted by role and served through controlled paths.",
  },
  {
    t: "Logging and monitoring",
    d: "Authentication events, administrative changes and publishing actions are recorded so that an incident can be reconstructed from records.",
  },
  {
    t: "Backups",
    d: "Content and enquiry data are backed up on a defined schedule, with restores tested rather than assumed.",
  },
];

const policies = [
  { t: "Privacy Policy", href: "/legal/privacy", d: "What we collect and why." },
  { t: "Terms of Service", href: "/legal/terms", d: "The agreement for using L-ARC." },
  { t: "Cookie Policy", href: "/legal/cookies", d: "Cookies we set and what for." },
  { t: "Refund Policy", href: "/legal/refunds", d: "When and how refunds apply." },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security & trust"
        title="What we actually do, stated plainly"
        lede="Nothing on this page is a certification we do not hold or a control we have not implemented. Where a practice is still being built, it is marked as such."
        trail={[{ label: "Security" }]}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-[0.78rem] font-medium text-teal-800">
          <Shield width={14} height={14} />
          Report a vulnerability: {site.email}
        </div>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {practices.map((p, i) => (
            <Reveal key={p.t} delay={i * 50}>
              <div className="h-full rounded-2xl border border-[#e8e8e5] p-5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-50 text-teal-700">
                  <Check width={15} height={15} />
                </span>
                <h3 className="mt-3.5 text-[0.94rem] font-semibold text-ink-950">{p.t}</h3>
                <p className="mt-1.5 text-[0.84rem] leading-relaxed text-[#5f5f5f]">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <div className="flex items-start gap-3 rounded-2xl border border-[#f0e0c0] bg-[#fffbf2] p-5">
            <Alert width={16} height={16} className="mt-0.5 shrink-0 text-[#b8862f]" />
            <div>
              <p className="text-[0.88rem] font-semibold text-[#8a6d2f]">Honesty about scope</p>
              <p className="mt-1 max-w-[75ch] text-[0.82rem] leading-relaxed text-[#8a6d2f]/85">
                L-ARC does not currently display third-party certification badges. When an audit or
                certification is completed, it will be listed here with the auditor and date. We do
                not publish security claims that cannot be verified on request.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="display-md text-ink-950">Policies</h2>
            <p className="mt-4 max-w-[38ch] text-[0.92rem] leading-relaxed text-[#5f5f5f]">
              The legal documents that govern how L-ARC handles your data and your use of the platform.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {policies.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#e8e8e5] bg-white p-4 transition-colors hover:border-teal-300"
              >
                <div>
                  <p className="text-[0.9rem] font-semibold text-ink-950">{p.t}</p>
                  <p className="mt-0.5 text-[0.78rem] text-[#6b6b6b]">{p.d}</p>
                </div>
                <ArrowRight width={14} height={14} className="shrink-0 text-[#c4c4c4] transition-colors group-hover:text-teal-700" />
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#e8e8e5] bg-sand-50 p-6 md:p-8">
          <h2 className="text-[1.15rem] font-semibold text-ink-950">Reporting a security issue</h2>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-[#5f5f5f]">
            If you believe you have found a vulnerability, email{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-teal-700 underline underline-offset-2">
              {site.email}
            </a>{" "}
            with enough detail to reproduce it. Please do not test against other learners' accounts
            or data. We acknowledge reports and will tell you what we do with them.
          </p>
          <p className="mt-3 text-[0.85rem] leading-relaxed text-[#6b6b6b]">
            For account or access problems rather than vulnerabilities,{" "}
            <Link href="/help" className="font-medium text-teal-700 underline underline-offset-2">
              the Help Center
            </Link>{" "}
            is faster.
          </p>
        </div>
      </Section>
    </>
  );
}
