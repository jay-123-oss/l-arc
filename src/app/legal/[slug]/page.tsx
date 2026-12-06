import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { site } from "@/lib/site";

type LegalKey = "privacy" | "terms" | "cookies" | "refunds";

const CONTENT: Record<LegalKey, { title: string; eyebrow: string; updated: string; sections: { h: string; p: string[] }[] }> = {
  privacy: {
    title: "Privacy Policy",
    eyebrow: "Legal",
    updated: "10 November 2026",
    sections: [
      {
        h: "What this policy covers",
        p: [
          "This policy explains what personal information L-ARC collects through this website and the L-ARC mobile application, why we collect it, and what rights you have over it.",
        ],
      },
      {
        h: "Information we collect",
        p: [
          "Enquiry and application details: your name, email address, organisation where you provide one, and the content of your message. We collect this only when you submit a form.",
          "Account information: when you create an account in the app, we store your email address, a securely hashed password, and your course enrolments and progress.",
          "Technical data: standard server logs including request paths, timestamps and IP addresses used for security and rate limiting. We do not use third-party advertising trackers on this website.",
        ],
      },
      {
        h: "How we use it",
        p: [
          "To respond to your enquiry or application.",
          "To provide courses, exercises, events and progress tracking in the app.",
          "To keep the service secure, including detecting abuse and rate-limiting automated submissions.",
          "To improve courses where feedback and aggregate usage indicate something is unclear.",
        ],
      },
      {
        h: "What we do not do",
        p: [
          "We do not sell personal information.",
          "We do not publish learner names, contact details or outcomes without explicit consent.",
          "We do not use enquiry form data for marketing to third parties.",
        ],
      },
      {
        h: "Retention",
        p: [
          "Enquiry records are retained while the conversation is active and for a reasonable period afterwards for record-keeping. Account data is retained while your account exists. You can request deletion using the contact form, selecting the general category and noting 'data request' in the subject.",
        ],
      },
      {
        h: "Your rights",
        p: [
          "You can request access to, correction of, or deletion of your personal information. To exercise these rights, contact us at the address below. We will confirm what we hold and act on verified requests.",
        ],
      },
      {
        h: "Contact",
        p: [`Privacy questions: ${site.email}`],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    eyebrow: "Legal",
    updated: "10 November 2026",
    sections: [
      {
        h: "Agreement",
        p: [
          "By using the L-ARC website or application you agree to these terms. If you do not agree, do not use the service.",
        ],
      },
      {
        h: "Accounts",
        p: [
          "You are responsible for the accuracy of your account information and for keeping your credentials confidential. Accounts are personal and may not be shared. Instructor access is granted only through the review process described on the instructors page.",
        ],
      },
      {
        h: "Course content and access",
        p: [
          "Course materials are provided for your personal learning. You may not redistribute, resell, record or republish course videos, notes or exercises. Access is tied to your enrolment and terminates where access is withdrawn for breach of these terms.",
        ],
      },
      {
        h: "Acceptable use",
        p: [
          "Do not attempt to access other learners' accounts or data, disrupt the service, or use the sandbox for activity unrelated to course exercises. Security testing must be coordinated through the contact address on the security page.",
        ],
      },
      {
        h: "Events",
        p: [
          "Event registration is subject to the eligibility and rules published on each event page. Registration may be cancelled where rules are breached.",
        ],
      },
      {
        h: "Changes",
        p: [
          "These terms may be updated. Material changes will be reflected in the last-updated date above. Continued use after an update constitutes acceptance.",
        ],
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    eyebrow: "Legal",
    updated: "10 November 2026",
    sections: [
      {
        h: "Cookies we set",
        p: [
          "Strictly necessary: an administrative session cookie is set only after an authorised administrator signs in to the content management area. It is HTTP-only, same-site, and expires after eight hours.",
          "No advertising or cross-site tracking cookies are set on this website.",
        ],
      },
      {
        h: "Analytics",
        p: [
          "Page views are counted through a first-party endpoint that records the requested path and a timestamp. No cookie is required for this and no cross-site identifier is created.",
        ],
      },
      {
        h: "Managing cookies",
        p: [
          "You can block cookies in your browser settings. The public website continues to work without any cookies; only the administrative area requires the session cookie.",
        ],
      },
    ],
  },
  refunds: {
    title: "Refund Policy",
    eyebrow: "Legal",
    updated: "10 November 2026",
    sections: [
      {
        h: "Course purchases",
        p: [
          "Individual course purchases are eligible for a refund within seven days of purchase, provided less than 25 percent of the course's lessons have been accessed. Requests are made through the contact form under student support.",
        ],
      },
      {
        h: "After the window",
        p: [
          "Once the refund window has passed or a substantial portion of the course has been accessed, refunds are not issued by default. Where a course is materially different from its published description, contact us and we will review it case by case.",
        ],
      },
      {
        h: "Events",
        p: [
          "Free events have no charge and therefore no refund. Paid events follow the cancellation terms published on the event page, which state the deadline before which a refund is available.",
        ],
      },
      {
        h: "Processing",
        p: [
          "Approved refunds are returned to the original payment method. The time to appear depends on the payment provider and typically takes five to ten working days.",
        ],
      },
      {
        h: "Institutional plans",
        p: [
          "Institutional and college plans are governed by the agreement signed with each institution, not by this page.",
        ],
      },
    ],
  },
};

const links: { key: LegalKey; label: string }[] = [
  { key: "privacy", label: "Privacy Policy" },
  { key: "terms", label: "Terms of Service" },
  { key: "cookies", label: "Cookie Policy" },
  { key: "refunds", label: "Refund Policy" },
];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = CONTENT[slug as LegalKey];
  if (!c) return { title: "Not found" };
  return {
    title: c.title,
    description: `${c.title} for L-ARC — last updated ${c.updated}.`,
    alternates: { canonical: `/legal/${slug}` },
  };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = CONTENT[slug as LegalKey];
  if (!doc) notFound();

  return (
    <>
      <PageHero
        eyebrow={doc.eyebrow}
        title={doc.title}
        lede={`Last updated ${doc.updated}.`}
        trail={[{ label: doc.title }]}
      />

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[13rem_1fr] lg:gap-14">
          <nav aria-label="Legal documents" className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow mb-3 text-[0.62rem] text-[#767676]">Documents</p>
            <ul className="space-y-1 border-l border-[#ebebe6]">
              {links.map((l) => (
                <li key={l.key}>
                  <Link
                    href={`/legal/${l.key}`}
                    className={[
                      "-ml-px block border-l-2 px-3 py-1.5 text-[0.85rem] transition-colors",
                      l.key === slug
                        ? "border-teal-600 font-medium text-teal-800"
                        : "border-transparent text-[#5f5f5f] hover:border-teal-300 hover:text-teal-800",
                    ].join(" ")}
                    aria-current={l.key === slug ? "page" : undefined}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <article className="prose-larc max-w-[70ch]">
            {doc.sections.map((s) => (
              <div key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            ))}
          </article>
        </div>
      </Section>
    </>
  );
}
