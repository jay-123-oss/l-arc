import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHead } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { EnquiryForm } from "@/components/enquiry-form";
import { instructors } from "@/lib/seed";
import { Check, Alert, Layers, Users, Calendar, AI, Terminal, Shield } from "@/components/icons";

export const metadata: Metadata = {
  title: "For Instructors",
  description:
    "Teach on L-ARC: build courses, schedule live sessions, run workshops and mentor learners. Applications are reviewed — access is granted after approval.",
  alternates: { canonical: "/instructors" },
};

const steps = [
  {
    n: "01",
    t: "Apply",
    d: "Submit the form with your expertise, experience and portfolio. Nothing is automated — a person reads it.",
  },
  {
    n: "02",
    t: "Review",
    d: "The team reviews the application against the catalogue's gaps and the quality bar. You may be asked for a short sample.",
  },
  {
    n: "03",
    t: "Approval",
    d: "On approval you get instructor access. Access is granted through this review, not self-service.",
  },
  {
    n: "04",
    t: "Build",
    d: "Structure your course into modules and lessons with explicit outcomes, then prepare exercises for the sandbox.",
  },
  {
    n: "05",
    t: "Teach",
    d: "Run live sessions, answer doubts, hold one-to-one time, and mentor at workshops and hackathons.",
  },
  {
    n: "06",
    t: "Improve",
    d: "See where learners stall and adjust. Instructor feedback shapes the next version of every course.",
  },
];

const tools = [
  { t: "Course builder", d: "Modules, lessons, outcomes and prerequisites — structured, not a file upload.", icon: Layers },
  { t: "Live class scheduling", d: "Publish sessions learners see in the app and on the public events page.", icon: Calendar },
  { t: "Doubt queues", d: "Answer learner questions, including those escalated from AI doubt solving.", icon: AI },
  { t: "Exercise authoring", d: "Design sandbox exercises with prepared environments.", icon: Terminal },
  { t: "Progress visibility", d: "See completion and where learners drop off — not private learner work.", icon: Shield },
  { t: "Community participation", d: "Answer in course spaces where answers stay searchable.", icon: Users },
];

export default function InstructorsPage() {
  return (
    <>
      <PageHero
        eyebrow="For instructors"
        title="Teach the way you wish you had been taught"
        lede="L-ARC gives practitioners the structure and tooling to teach properly — and gives learners the practice environment that makes teaching stick."
        trail={[{ label: "For Instructors" }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#apply"
            className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-[0.9rem] font-medium text-white transition-colors hover:bg-teal-700"
          >
            Become an Instructor
          </a>
          <span className="text-[0.8rem] text-[#6b6b6b]">Reviewed applications · not instant access</span>
        </div>
      </PageHero>

      {/* Why teach */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionHead
            eyebrow="Why teach here"
            title="Structure you do not have to invent"
            lede="Most practitioners can teach. What they cannot do is build a learning platform around their material. That part is ours."
          />
          <div className="space-y-4">
            {[
              ["You keep working in the field", "Teaching is designed around a full-time role: asynchronous lessons, scheduled live sessions, and doubt queues you answer on your own time."],
              ["The practice layer is built", "Sandbox environments, exercise authoring and progress tracking exist so you are not grading setup problems."],
              ["Your material stays yours", "You control the content, the sequencing and the updates. The platform handles delivery and access."],
              ["Feedback is real", "You see where learners stall, which questions repeat, and which exercises are unclear — signals most platforms hide from instructors."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 60}>
                <div className="rounded-2xl border border-[#e8e8e5] bg-sand-50/60 p-5">
                  <p className="flex items-start gap-2.5 text-[0.96rem] font-semibold text-ink-950">
                    <Check width={16} height={16} className="mt-0.5 shrink-0 text-teal-600" />
                    {t}
                  </p>
                  <p className="mt-2 pl-[1.6rem] text-[0.86rem] leading-relaxed text-[#5f5f5f]">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Process */}
      <Section tone="sand">
        <SectionHead
          eyebrow="How it works"
          title="From application to a running course"
          lede="Approval is a gate, not a formality: public website access never grants platform access on its own."
        />
        <ol className="mt-11 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 50}>
              <li>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.72rem] font-medium tracking-wider text-[#8f8f8f]">{s.n}</span>
                  <span className="h-px flex-1 bg-[#e8e8e5]" />
                </div>
                <h3 className="mt-3 text-[1.02rem] font-semibold text-ink-950">{s.t}</h3>
                <p className="mt-1.5 max-w-[36ch] text-[0.86rem] leading-relaxed text-[#5f5f5f]">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Tools */}
      <Section tone="white">
        <SectionHead eyebrow="Your toolbox" title="What instructors get access to" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t, i) => {
            const Icon = t.icon;
            return (
              <Reveal key={t.t} delay={i * 45}>
                <div className="h-full rounded-xl border border-[#e8e8e5] p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-50 text-teal-700">
                    <Icon width={16} height={16} />
                  </span>
                  <h3 className="mt-3.5 text-[0.94rem] font-semibold text-ink-950">{t.t}</h3>
                  <p className="mt-1 text-[0.83rem] leading-relaxed text-[#5f5f5f]">{t.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Current instructors */}
      <Section tone="sand">
        <SectionHead
          eyebrow="Teaching at L-ARC"
          title="Instructors on the platform"
          lede="Practising professionals who still work in their field."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {instructors.map((ins) => (
            <Reveal key={ins.id}>
              <div className="flex h-full gap-3.5 rounded-2xl border border-[#e8e8e5] bg-white p-5">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[0.82rem] font-semibold text-white"
                  style={{ background: ins.accent }}
                  aria-hidden
                >
                  {ins.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-[0.92rem] font-semibold text-ink-950">{ins.name}</p>
                  <p className="mt-0.5 text-[0.76rem] leading-snug text-[#6b6b6b]">{ins.headline}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {ins.expertise.map((e) => (
                      <span key={e} className="rounded-full bg-sand-100 px-2 py-0.5 text-[0.66rem] text-ink-700">
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Application */}
      <Section tone="white" id="apply">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHead eyebrow="Apply" title="Become an instructor" />
            <div className="mt-6 rounded-2xl border border-[#f0e0c0] bg-[#fffbf2] p-5">
              <p className="flex items-start gap-2 text-[0.86rem] font-semibold text-[#8a6d2f]">
                <Alert width={15} height={15} className="mt-0.5 shrink-0" />
                What happens after you submit
              </p>
              <ul className="mt-2.5 space-y-1.5 text-[0.83rem] leading-relaxed text-[#8a6d2f]/85">
                <li>· Your application appears in the admin review queue</li>
                <li>· The team reviews and approves or rejects it</li>
                <li>· Only approved instructors receive platform access</li>
              </ul>
            </div>
            <p className="mt-5 max-w-[42ch] text-[0.86rem] leading-relaxed text-[#5f5f5f]">
              Compensation, course ownership and review timelines are discussed directly after an
              application is shortlisted. Nothing about your terms is decided by a form.
            </p>
          </div>

          <Reveal>
            <div className="rounded-2xl border border-[#e8e8e5] bg-sand-50/50 p-6 md:p-7">
              <EnquiryForm variant="instructor" />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
