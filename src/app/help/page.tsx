import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { FaqAccordion } from "@/components/faq-accordion";
import { ArrowRight, Phone, Users, Layers, Alert } from "@/components/icons";

export const metadata: Metadata = {
  title: "Help Center",
  description:
    "L-ARC help: app installation, account and access, course questions, instructor support, technical troubleshooting.",
  alternates: { canonical: "/help" },
};

const groups = [
  {
    t: "Getting started",
    items: [
      {
        q: "How do I access my course after enrolling?",
        a: "Course content lives in the L-ARC app. Enrol, then sign in to the app with the same account. If lessons do not appear after a few minutes, send a student support request with your account email and course name.",
      },
      {
        q: "Is there a free course?",
        a: "Yes. Application Security Foundations is free in full, with lessons, exercises and the sandbox included. No card is required.",
      },
      {
        q: "Do I need to install anything for the sandbox?",
        a: "No. Every exercise runs in a prepared environment on our infrastructure. You open it from the lesson and press run.",
      },
    ],
  },
  {
    t: "App and installation",
    items: [
      {
        q: "The app says the install is blocked.",
        a: "This is usually a device policy on managed phones, or insufficient storage. Free at least 250 MB and check whether your device allows installing apps from the source you used. If it persists, contact technical support with your device model and OS version.",
      },
      {
        q: "I cannot sign in.",
        a: "Confirm you are using the email you enrolled with. Use the password reset option first; if the reset email does not arrive, check spam and then contact technical support.",
      },
      {
        q: "Does progress sync across devices?",
        a: "Yes. Lesson progress and exercise outcomes sync to your account, so you can continue on another device.",
      },
    ],
  },
  {
    t: "Courses and events",
    items: [
      {
        q: "How do I register for a workshop or hackathon?",
        a: "Open the event page and use the registration form. Team-based events require a team name. You will receive a confirmation and joining instructions by email.",
      },
      {
        q: "I registered for an event but did not get the link.",
        a: "Joining instructions are sent before the session. If they have not arrived by the morning of the event, contact student support with the event name and your registration email.",
      },
      {
        q: "Can I get a certificate?",
        a: "Only for courses where certification is offered — each course page states whether it is included. Certificates are issued on completion of the course requirements.",
      },
    ],
  },
  {
    t: "Instructors",
    items: [
      {
        q: "I applied as an instructor — what now?",
        a: "Your application is in the review queue. The team reviews it and replies by email. Platform access is granted only after approval; submitting the form does not grant access.",
      },
      {
        q: "How do I add a live session to my course?",
        a: "Instructor tools include live class scheduling. Sessions you publish appear in the app for enrolled learners and on the public events page where appropriate.",
      },
    ],
  },
];

const routes = [
  { t: "Technical support", d: "Installation, sign-in and sandbox issues.", href: "/contact?kind=technical", icon: Alert },
  { t: "Student support", d: "Access, enrolment and course questions.", href: "/contact?kind=student", icon: Users },
  { t: "Instructor help", d: "Applications and teaching tools.", href: "/contact?kind=instructor-application", icon: Layers },
  { t: "Institution", d: "Partnerships and institutional programmes.", href: "/partnerships", icon: Phone },
];

export default function HelpPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      g.items.map((i) => ({
        "@type": "Question",
        name: i.q,
        acceptedAnswer: { "@type": "Answer", text: i.a },
      })),
    ),
  };

  return (
    <>
      <PageHero
        eyebrow="Help Center"
        title="Answers to what people actually ask"
        lede="Grouped by where you are in the product. If your question is not here, the support route below goes to a person."
        trail={[{ label: "Help Center" }]}
      />

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[14rem_1fr] lg:gap-14">
          <nav aria-label="Help topics" className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow mb-3 text-[0.62rem] text-[#767676]">Topics</p>
            <ul className="space-y-1 border-l border-[#ebebe6]">
              {groups.map((g) => (
                <li key={g.t}>
                  <a
                    href={`#${g.t.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                    className="-ml-px block border-l-2 border-transparent px-3 py-1.5 text-[0.85rem] text-[#5f5f5f] transition-colors hover:border-teal-400 hover:text-teal-800"
                  >
                    {g.t}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#support"
                  className="-ml-px block border-l-2 border-transparent px-3 py-1.5 text-[0.85rem] font-medium text-teal-700 transition-colors hover:border-teal-400"
                >
                  Still stuck?
                </a>
              </li>
            </ul>
          </nav>

          <div className="min-w-0 space-y-12">
            {groups.map((g) => (
              <div key={g.t} id={g.t.toLowerCase().replace(/[^a-z]+/g, "-")} className="scroll-mt-24">
                <h2 className="display-md mb-4 text-ink-950">{g.t}</h2>
                <FaqAccordion items={g.items} defaultOpen={null} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="sand" id="support">
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="display-md text-ink-950">Still stuck?</h2>
            <p className="mt-4 max-w-[40ch] text-[0.92rem] leading-relaxed text-[#5f5f5f]">
              Pick the route that matches your problem. Include your account email and device/OS
              where relevant — it halves the time to a fix.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-teal-700 underline underline-offset-2"
            >
              Open the contact form
              <ArrowRight width={12} height={12} />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {routes.map((r, i) => {
              const Icon = r.icon;
              return (
                <Reveal key={r.t} delay={i * 50}>
                  <Link
                    href={r.href}
                    className="group flex h-full items-start gap-3 rounded-xl border border-[#e8e8e5] bg-white p-4 transition-colors hover:border-teal-300"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-sand-100 text-ink-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                      <Icon width={15} height={15} />
                    </span>
                    <div>
                      <p className="text-[0.88rem] font-semibold text-ink-950">{r.t}</p>
                      <p className="mt-0.5 text-[0.78rem] leading-snug text-[#6b6b6b]">{r.d}</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
