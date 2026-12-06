import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHead } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { FaqAccordion } from "@/components/faq-accordion";
import { CourseCard } from "@/components/cards";
import { getPublishedCourses } from "@/lib/store";
import { ArrowRight, Compass, Layers, Terminal, AI, Video, Trophy, Users, Phone, Check } from "@/components/icons";

export const metadata: Metadata = {
  title: "For Students",
  description:
    "What L-ARC offers students: structured courses, a practical sandbox, AI doubt solving, live classes, contests, hackathons and direct instructor guidance.",
  alternates: { canonical: "/students" },
};

const journey = [
  {
    step: "Before you join",
    title: "Discover what fits",
    body: "Browse the catalogue on this website. Every course lists prerequisites honestly — if a course assumes Python, it says so.",
    icon: Compass,
    where: "Website",
  },
  {
    step: "Joining",
    title: "Install the app and enrol",
    body: "Download the L-ARC app, create your account and enrol in a course. Free courses need no card.",
    icon: Phone,
    where: "App",
  },
  {
    step: "Learning",
    title: "Work through structured modules",
    body: "Lessons build in order. Progress is tracked per lesson and per outcome, so you always know what is next.",
    icon: Layers,
    where: "App",
  },
  {
    step: "Practising",
    title: "Run, break and fix code",
    body: "The sandbox is prepared for each exercise. No environment setup, no version mismatches.",
    icon: Terminal,
    where: "App",
  },
  {
    step: "Getting unstuck",
    title: "Ask, and get a real answer",
    body: "AI doubt solving answers inside the lesson. When it is not enough, escalate to your instructor or ask the community.",
    icon: AI,
    where: "App",
  },
  {
    step: "Showing what you built",
    title: "Contests, events and projects",
    body: "Enter timed contests, join hackathons, and finish with work you can show — not just a certificate.",
    icon: Trophy,
    where: "App + Events",
  },
];

const benefits = [
  { t: "Free entry-level course", d: "Application Security Foundations is free, in full — not a preview.", icon: Check },
  { t: "No setup tax", d: "Every exercise runs in a prepared environment. You never lose a session to a broken install.", icon: Terminal },
  { t: "Honest structure", d: "Prerequisites and outcomes are published before you commit.", icon: Layers },
  { t: "Real instructors", d: "Live sessions and one-to-one time with people who do the work professionally.", icon: Users },
  { t: "Fast answers", d: "AI doubt solving inside the lesson, with human escalation when it is not enough.", icon: AI },
  { t: "Evidence, not just certificates", d: "Contests, hackathons and capstone work produce something you can point to.", icon: Trophy },
];

const faqs = [
  {
    q: "Do I need my own laptop?",
    a: "Yes for the app, but the practical side runs on our infrastructure — the sandbox provides the compute your exercises need, so a modest laptop is fine.",
  },
  {
    q: "Are lessons available on the website?",
    a: "No. The website shows the catalogue, previews and public events. Protected lessons, sandbox exercises and progress live in the app, where access is tied to your enrolment.",
  },
  {
    q: "What if I cannot commit many hours a week?",
    a: "Each course states its weekly commitment. Courses are structured so a smaller commitment extends the duration rather than breaking the sequence.",
  },
  {
    q: "Do I get a certificate?",
    a: "Where a course offers certification, completion records are issued on completion. The course page states whether certification is included.",
  },
  {
    q: "Can I talk to an instructor before enrolling?",
    a: "You can send a course question through student support. One-to-one instructor time is available once you are enrolled in a course.",
  },
];

export default function StudentsPage() {
  const courses = getPublishedCourses().slice(0, 3);
  const freeCourse = getPublishedCourses().find((c) => c.price === null);

  return (
    <>
      <PageHero
        eyebrow="For students"
        title="Learn by doing, with someone available when it breaks"
        lede="L-ARC is built for learners who want to be able to do the thing, not just describe it. Here is exactly what that looks like from your side."
        trail={[{ label: "For Students" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/courses">
            Explore courses
            <ArrowRight width={15} height={15} />
          </ButtonLink>
          <ButtonLink href="/mobile-app" variant="secondary">
            Get the app
          </ButtonLink>
        </div>
      </PageHero>

      {/* Benefits */}
      <Section tone="white">
        <SectionHead eyebrow="What you get" title="Six things that change the experience" />
        <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <Reveal key={b.t} delay={i * 50}>
                <div className="flex gap-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                    <Icon width={16} height={16} />
                  </span>
                  <div>
                    <h3 className="text-[0.96rem] font-semibold text-ink-950">{b.t}</h3>
                    <p className="mt-1 max-w-[34ch] text-[0.85rem] leading-relaxed text-[#5f5f5f]">{b.d}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Journey */}
      <Section tone="sand">
        <SectionHead
          eyebrow="Your learning journey"
          title="Six stages, in order"
          lede="Each stage tells you where it happens — the website or the app — so there are no surprises."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {journey.map((j, i) => {
            const Icon = j.icon;
            return (
              <Reveal key={j.title} delay={i * 60}>
                <div className="flex h-full flex-col rounded-2xl border border-[#e8e8e5] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink-950 text-white">
                      <Icon width={16} height={16} />
                    </span>
                    <span
                      className={[
                        "rounded-full px-2.5 py-0.5 text-[0.66rem] font-semibold uppercase tracking-wider",
                        j.where === "Website" ? "bg-sand-100 text-ink-700" : "bg-teal-50 text-teal-800",
                      ].join(" ")}
                    >
                      {j.where}
                    </span>
                  </div>
                  <p className="mt-4 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[#767676]">
                    {String(i + 1).padStart(2, "0")} · {j.step}
                  </p>
                  <h3 className="mt-1.5 text-[1rem] font-semibold leading-snug text-ink-950">{j.title}</h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-[#5f5f5f]">{j.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Free course highlight */}
      {freeCourse && (
        <Section tone="white">
          <div className="grid items-center gap-8 rounded-3xl border border-teal-200 bg-teal-50/60 p-7 sm:grid-cols-[1fr_auto] md:p-10">
            <div>
              <span className="rounded-full bg-white px-2.5 py-1 text-[0.66rem] font-bold uppercase tracking-wider text-teal-800 ring-1 ring-teal-200">
                Free course
              </span>
              <h2 className="mt-4 text-[1.4rem] font-semibold leading-snug text-ink-950">{freeCourse.title}</h2>
              <p className="mt-2 max-w-[56ch] text-[0.92rem] leading-relaxed text-[#4a4a4a]">{freeCourse.summary}</p>
              <p className="mt-3 text-[0.8rem] text-teal-800">
                {freeCourse.duration} · {freeCourse.level} · no card required
              </p>
            </div>
            <ButtonLink href={`/courses/${freeCourse.slug}`} size="lg" className="w-fit">
              Start here
              <ArrowRight width={15} height={15} />
            </ButtonLink>
          </div>
        </Section>
      )}

      {/* Courses */}
      <Section tone="sand">
        <SectionHead
          eyebrow="Popular starting points"
          title="Courses you can begin this week"
          action={
            <ButtonLink href="/courses" variant="secondary" size="sm">
              All courses
            </ButtonLink>
          }
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="Questions" title="The things students ask first" />
          <Reveal>
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </Section>

      <section className="bg-white pb-16">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-ink-950 p-8 text-white md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="text-[1.3rem] font-semibold">Still deciding?</h2>
              <p className="mt-2 max-w-[48ch] text-[0.9rem] leading-relaxed text-white/60">
                Tell us your background and what you want to be able to do. We will suggest a starting point — no sales pitch.
              </p>
            </div>
            <Link
              href="/contact?kind=student&subject=Course+guidance"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal-400 px-6 py-3 text-[0.88rem] font-medium text-ink-950 hover:bg-teal-300"
            >
              Ask for guidance
              <ArrowRight width={15} height={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
