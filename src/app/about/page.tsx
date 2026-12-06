import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHead } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight, Check, Target, Compass, Layers, Users } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About L-ARC",
  description:
    "Why L-ARC exists: a learning ecosystem built around practical application, expert guidance and collaboration rather than content consumption.",
  alternates: { canonical: "/about" },
};

const values = [
  { t: "Practical learning", d: "If a concept cannot be applied in the sandbox or the app, it is not finished being taught.", icon: Layers },
  { t: "Accessibility", d: "Entry-level courses are free. Free is not a trial; it is the product.", icon: Compass },
  { t: "Innovation with evidence", d: "New features ship with a way to tell whether they actually helped learners.", icon: Target },
  { t: "Collaboration", d: "Learning happens between people. The platform exists to make those connections easy.", icon: Users },
  { t: "Transparency", d: "Pricing, prerequisites and outcomes are published before you commit.", icon: Check },
  { t: "Continuous improvement", d: "Instructor feedback and learner data shape the next version of each course.", icon: ArrowRight },
];

const timeline = [
  {
    period: "Foundation",
    title: "The problem took shape",
    body: "L-ARC started from a recurring observation: learners finish a course and still cannot build anything with what they learned. The theories were sound; the practice layer was missing.",
  },
  {
    period: "Milestone 01",
    title: "The sandbox became the core idea",
    body: "If every lesson ended in a runnable environment, the gap between knowing and doing would close. Practical practice stopped being an add-on and became the organising principle.",
  },
  {
    period: "Milestone 02",
    title: "Instructor ecosystem designed",
    body: "Courses needed people who still work in the field. The instructor path was designed around review, approval and real support — not a self-service upload button.",
  },
  {
    period: "Milestone 03",
    title: "Events and community connected",
    body: "Workshops, contests and hackathons were brought into the same system so a learner moves from a lesson to a project without leaving the ecosystem.",
  },
  {
    period: "Now",
    title: "Public website and app split",
    body: "The website became what you are reading: a place to understand and decide. Protected learning moved to the app, where it belongs.",
  },
  {
    period: "Next",
    title: "Catalogue and campus programmes",
    body: "Expanding the published catalogue and opening institutional programmes with colleges. Verified outcomes will be published as they exist — not before.",
  },
];

export default function AboutPage() {
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.name,
    url: site.url,
    description: site.description,
    slogan: site.tagline,
  };

  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            A learning ecosystem,
            <br />
            not a content library
          </>
        }
        lede="L-ARC exists to close the gap between understanding something and being able to do it. Everything below follows from that one sentence."
        trail={[{ label: "About" }]}
      />

      {/* Story */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHead eyebrow="Our story" title="It began with a gap nobody was measuring" />
          <div className="prose-larc max-w-none">
            <p>
              Most people who want to learn something technical are not short on information.
              There are excellent lectures, well-written textbooks and thousands of hours of
              tutorials. What is missing is the step where knowledge turns into capability.
            </p>
            <p>
              Learners hit that step alone. They install the toolchain, discover it does not match
              the tutorial, cannot tell whether they misunderstood the concept or the setup, and
              quietly stop. The material was never the problem.
            </p>
            <p>
              <strong>L-ARC was designed backwards from that moment.</strong> Every course ends in a
              runnable environment. Every doubt has a route to an answer. Every concept eventually
              connects to something a learner can show to someone else.
            </p>
            <p>
              The platform is deliberately split: the website is where you find out whether this is
              right for you, and the app is where the learning actually happens. That separation
              keeps both honest.
            </p>
          </div>
        </div>
      </Section>

      {/* Mission / Vision / Philosophy */}
      <Section tone="sand">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              label: "Mission",
              text: "Make structured, practical learning accessible — where practice is not optional and guidance is available when it matters.",
            },
            {
              label: "Vision",
              text: "A learning ecosystem where learners do not merely consume content, but build, collaborate and continuously develop their capability.",
            },
            {
              label: "Philosophy",
              text: "Learning should be practical, collaborative and continuously evolving. If it cannot be applied, it is not yet learned.",
            },
          ].map((m, i) => (
            <Reveal key={m.label} delay={i * 70}>
              <div className="flex h-full flex-col rounded-2xl border border-[#e8e8e5] bg-white p-6">
                <p className="eyebrow text-teal-700">{m.label}</p>
                <p className="mt-4 text-[1rem] leading-relaxed text-ink-900">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Values */}
      <Section tone="white">
        <SectionHead eyebrow="Our values" title="Six principles we hold the platform to" />
        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <Reveal key={v.t} delay={i * 50}>
                <div>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                    <Icon width={18} height={18} />
                  </span>
                  <h3 className="mt-4 text-[1rem] font-semibold text-ink-950">{v.t}</h3>
                  <p className="mt-1.5 max-w-[38ch] text-[0.87rem] leading-relaxed text-[#5f5f5f]">{v.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Timeline */}
      <Section tone="sand">
        <SectionHead
          eyebrow="Journey"
          title="Where L-ARC is today"
          lede="A truthful timeline: what has been designed and built, and what is still ahead. No invented milestone dates."
        />
        <ol className="mt-12 grid gap-0 md:grid-cols-[auto_1fr]">
          {timeline.map((t, i) => (
            <Reveal key={t.title} delay={i * 40} as="li" className="contents">
              <div className="relative flex gap-5 pb-9 md:pb-6">
                <div className="relative flex flex-col items-center">
                  <span
                    className={[
                      "mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[0.62rem] font-bold",
                      i === timeline.length - 1
                        ? "bg-teal-600 text-white ring-4 ring-teal-100"
                        : "bg-white text-ink-700 ring-1 ring-[#e8e8e5]",
                    ].join(" ")}
                  >
                    {i + 1}
                  </span>
                  {i < timeline.length - 1 && <span className="mt-1 w-px flex-1 bg-[#e8e8e5]" />}
                </div>
                <div className="-mt-0.5 pb-2">
                  <p className="eyebrow text-[0.6rem] text-[#6b6b6b]">{t.period}</p>
                  <h3 className="mt-1.5 text-[1.02rem] font-semibold text-ink-950">{t.title}</h3>
                  <p className="mt-1.5 max-w-[62ch] text-[0.88rem] leading-relaxed text-[#5f5f5f]">{t.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* CTA */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="display-md text-ink-950">See what that looks like in practice</h2>
            <p className="mx-auto mt-4 max-w-[46ch] text-[0.98rem] leading-relaxed text-[#4a4a4a]">
              The platform page walks through how the pieces connect. The features page goes deeper on each capability.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/platform">
                Platform overview
                <ArrowRight width={15} height={15} />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Talk to the team
              </ButtonLink>
            </div>
            <p className="mt-6 text-[0.76rem] text-[#6b6b6b]">
              Questions about the organisation?{" "}
              <Link href="/contact?kind=general" className="font-medium text-teal-700 underline underline-offset-2">
                Use the contact form
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
    </>
  );
}
