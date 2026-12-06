import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHead } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { EnquiryForm } from "@/components/enquiry-form";
import { Layers, Users, Trophy, Calendar, Target, Shield, Check } from "@/components/icons";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Partner with L-ARC: college learning partnerships, workshops, hackathons, institutional programmes, instructor collaborations and technology partnerships.",
  alternates: { canonical: "/partnerships" },
};

const models = [
  {
    t: "College learning partnerships",
    d: "A defined cohort of students gets platform access with a structured programme aligned to your curriculum.",
    icon: Layers,
  },
  {
    t: "Workshops and training",
    d: "Focused sessions on a topic your students or staff need, delivered on campus or online.",
    icon: Calendar,
  },
  {
    t: "Hackathon organisation",
    d: "We help design problems, recruit mentors, and run the event with your team.",
    icon: Trophy,
  },
  {
    t: "Institutional learning programmes",
    d: "Multi-term programmes with defined seats, reporting and progress visibility for the institution.",
    icon: Target,
  },
  {
    t: "Instructor collaborations",
    d: "Your faculty can apply to teach on L-ARC through the same review process as every other instructor.",
    icon: Users,
  },
  {
    t: "Technology partnerships",
    d: "Tooling, infrastructure or content partnerships that benefit learners directly.",
    icon: Shield,
  },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        title="Bring practical learning to your campus"
        lede="Colleges, communities and organisations partner with L-ARC to give learners structure, practice environments and people who answer questions."
        trail={[{ label: "Partnerships" }]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#enquire"
            className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-[0.9rem] font-medium text-white transition-colors hover:bg-teal-700"
          >
            Start a partnership enquiry
          </a>
          <span className="self-center text-[0.8rem] text-[#6b6b6b]">Typical reply within two working days</span>
        </div>
      </PageHero>

      <Section tone="white">
        <SectionHead
          eyebrow="Collaboration models"
          title="Six ways to work with us"
          lede="Every model is scoped together. Nothing about scale, pricing or timeline is decided before we understand your constraint."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {models.map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal key={m.t} delay={i * 50}>
                <div className="h-full rounded-2xl border border-[#e8e8e5] p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-50 text-teal-700">
                    <Icon width={16} height={16} />
                  </span>
                  <h3 className="mt-3.5 text-[0.96rem] font-semibold leading-snug text-ink-950">{m.t}</h3>
                  <p className="mt-1.5 text-[0.84rem] leading-relaxed text-[#5f5f5f]">{m.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHead
              eyebrow="What a partnership involves"
              title="A clear process, not a sales cycle"
            />
            <ol className="mt-8 space-y-5">
              {[
                ["Enquiry", "You submit the form with the cohort, goal and timeline you have in mind."],
                ["Scoping call", "We map your requirement to a model and agree what success looks like."],
                ["Proposal", "A written proposal covering scope, seats, term and cost. No hidden extras."],
                ["Onboarding", "Seats, access and reporting are set up with your team."],
                ["Delivery", "Courses, workshops or events run as agreed, with progress reporting."],
                ["Review", "We review outcomes together and decide whether to continue."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-3.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-[0.66rem] font-bold text-ink-800 ring-1 ring-[#e8e8e5]">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[0.94rem] font-semibold text-ink-950">{t}</p>
                    <p className="mt-0.5 text-[0.85rem] leading-relaxed text-[#5f5f5f]">{d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 rounded-2xl border border-[#e8e8e5] bg-white p-5">
              <p className="flex items-center gap-2 text-[0.88rem] font-semibold text-ink-950">
                <Check width={15} height={15} className="text-teal-600" />
                What we will not do
              </p>
              <ul className="mt-2.5 space-y-1.5 text-[0.83rem] leading-relaxed text-[#5f5f5f]">
                <li>· Claim learner or placement numbers we cannot verify</li>
                <li>· Quote student outcome statistics before a programme has run</li>
                <li>· Commit a timeline we cannot hold to</li>
              </ul>
            </div>
          </div>

          <Reveal>
            <div id="enquire" className="scroll-mt-24 rounded-2xl border border-[#e8e8e5] bg-white p-6 md:p-7">
              <EnquiryForm variant="partnership" />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
