import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { FaqAccordion } from "@/components/faq-accordion";
import { CourseCard, formatDate } from "@/components/cards";
import { getCourseBySlug, getInstructor, getPublishedCourses } from "@/lib/store";
import { ArrowRight, Check, Clock, Layers, Book, Users, Shield } from "@/components/icons";



type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course || course.status !== "published") return { title: "Course not found" };
  return {
    title: course.title,
    description: course.summary,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: { title: `${course.title} · L-ARC`, description: course.summary, type: "article" },
  };
}

export default async function CourseDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course || course.status !== "published") notFound();

  const instructor = getInstructor(course.instructorId);
  const related = getPublishedCourses()
    .filter((c) => c.id !== course.id && c.category === course.category)
    .slice(0, 3);
  const totalLessons = course.modules.reduce((n, m) => n + m.lessons.length, 0);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.summary,
    provider: { "@type": "Organization", name: "L-ARC", sameAs: "/" },
    educationalLevel: course.level,
    inLanguage: course.language,
    teaches: course.outcomes,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: course.duration,
    },
    ...(course.price !== null
      ? { offers: { "@type": "Offer", price: course.price, priceCurrency: "INR", category: "Paid" } }
      : { offers: { "@type": "Offer", price: 0, priceCurrency: "INR", category: "Free" } }),
  };

  const faqLd =
    course.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: course.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <>
      <PageHero
        eyebrow={course.category}
        title={course.title}
        lede={course.summary}
        trail={[{ label: "Courses", href: "/courses" }, { label: course.title }]}
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] text-[#5f5f5f]">
          <span className="inline-flex items-center gap-1.5">
            <Layers width={13} height={13} className="text-teal-700" />
            {course.level}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock width={13} height={13} className="text-teal-700" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Book width={13} height={13} className="text-teal-700" />
            {course.modules.length} modules · {totalLessons} lessons
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users width={13} height={13} className="text-teal-700" />
            {course.language}
          </span>
        </div>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
          {/* Main column */}
          <div className="min-w-0">
            <Reveal>
              <h2 className="display-md text-ink-950">About this course</h2>
              <p className="mt-4 max-w-[64ch] text-[0.98rem] leading-relaxed text-[#4a4a4a]">{course.description}</p>
            </Reveal>

            {/* Outcomes */}
            <Reveal className="mt-10">
              <h3 className="eyebrow mb-4 text-teal-700">What you will be able to do</h3>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {course.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5 rounded-xl border border-teal-100 bg-teal-50/50 px-3.5 py-3">
                    <Check width={14} height={14} className="mt-0.5 shrink-0 text-teal-600" />
                    <span className="text-[0.86rem] leading-snug text-teal-950">{o}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Prerequisites */}
            <Reveal className="mt-10">
              <h3 className="eyebrow mb-4 text-teal-700">Prerequisites</h3>
              <ul className="space-y-2">
                {course.prerequisites.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-[#4a4a4a]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c4c4c4]" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Curriculum */}
            <Reveal className="mt-12">
              <div className="mb-4 flex items-baseline justify-between">
                <h3 className="eyebrow text-teal-700">Curriculum</h3>
                <span className="text-[0.76rem] text-[#6b6b6b]">
                  {course.modules.length} modules · {totalLessons} lessons
                </span>
              </div>
              <ol className="overflow-hidden rounded-2xl border border-[#e8e8e5]">
                {course.modules.map((m, i) => (
                  <li key={m.title} className="border-b border-[#ebebe6] last:border-0">
                    <div className="flex items-start gap-3 bg-sand-50/60 px-5 py-3.5">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink-950 text-[0.62rem] font-bold text-white">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-[0.94rem] font-semibold text-ink-950">{m.title}</p>
                        <p className="mt-0.5 text-[0.74rem] text-[#6b6b6b]">{m.lessons.length} lessons</p>
                      </div>
                    </div>
                    <ul className="divide-y divide-[#f4f4f1]">
                      {m.lessons.map((l) => (
                        <li key={l} className="flex items-center gap-3 px-5 py-2.5 pl-[3.6rem]">
                          <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                          <span className="text-[0.86rem] text-[#5f5f5f]">{l}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-sand-50 px-4 py-3 text-[0.8rem] leading-relaxed text-[#6b6b6b]">
                <Shield width={14} height={14} className="mt-0.5 shrink-0 text-teal-700" />
                Lesson videos, notes and exercises are available inside the L-ARC app after enrolment.
              </p>
            </Reveal>

            {/* Instructor */}
            {instructor && (
              <Reveal className="mt-12">
                <h3 className="eyebrow mb-4 text-teal-700">Instructor</h3>
                <div className="flex flex-col gap-4 rounded-2xl border border-[#e8e8e5] p-5 sm:flex-row">
                  <span
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-[1rem] font-semibold text-white"
                    style={{ background: instructor.accent }}
                    aria-hidden
                  >
                    {instructor.initials}
                  </span>
                  <div>
                    <p className="text-[1rem] font-semibold text-ink-950">{instructor.name}</p>
                    <p className="mt-0.5 text-[0.84rem] text-teal-700">{instructor.headline}</p>
                    <p className="mt-2.5 text-[0.87rem] leading-relaxed text-[#5f5f5f]">{instructor.bio}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {instructor.expertise.map((e) => (
                        <span key={e} className="rounded-full bg-sand-100 px-2.5 py-0.5 text-[0.7rem] font-medium text-ink-700">
                          {e}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            )}

            {/* FAQ */}
            {course.faqs.length > 0 && (
              <Reveal className="mt-12">
                <h3 className="eyebrow mb-4 text-teal-700">Questions</h3>
                <FaqAccordion items={course.faqs} />
              </Reveal>
            )}
          </div>

          {/* Sticky enrolment card */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-[#e8e8e5] bg-white p-6 shadow-[0_18px_40px_-30px_rgba(8,38,42,.35)]">
              <div className="flex items-baseline gap-2">
                {course.price === null ? (
                  <span className="text-[1.9rem] font-semibold tracking-tight text-ink-950">Free</span>
                ) : (
                  <>
                    <span className="text-[1.9rem] font-semibold tracking-tight text-ink-950">
                      ₹{course.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[0.8rem] text-[#6b6b6b]">one-time</span>
                  </>
                )}
              </div>
              <p className="mt-1 text-[0.76rem] text-[#6b6b6b]">
                {course.price === null ? "No card required" : "Permanent access to course materials"}
              </p>

              <ButtonLink href="/mobile-app" size="lg" className="mt-5 w-full">
                Enrol in the app
                <ArrowRight width={15} height={15} />
              </ButtonLink>
              <ButtonLink href="/pricing" variant="secondary" size="sm" className="mt-2 w-full">
                Compare plans
              </ButtonLink>

              <dl className="mt-6 space-y-2.5 border-t border-[#ebebe6] pt-5 text-[0.82rem]">
                {[
                  ["Level", course.level],
                  ["Duration", course.duration],
                  ["Language", course.language],
                  ["Certificate", course.certification ? "Included" : "Not offered"],
                  ["Updated", formatDate(course.updatedAt)],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-3">
                    <dt className="text-[#6b6b6b]">{k}</dt>
                    <dd className="text-right font-medium text-ink-900">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-4 rounded-2xl border border-[#e8e8e5] bg-sand-50 p-5">
              <p className="text-[0.86rem] font-semibold text-ink-950">Questions before enrolling?</p>
              <p className="mt-1.5 text-[0.8rem] leading-relaxed text-[#5f5f5f]">
                Ask about prerequisites, time commitment or whether this course suits your background.
              </p>
              <Link
                href={`/contact?kind=student&subject=${encodeURIComponent(`Course question: ${course.title}`)}`}
                className="mt-3 inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-teal-700 underline underline-offset-2"
              >
                Contact student support
                <ArrowRight width={12} height={12} />
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="sand">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="display-md text-ink-950">Related courses</h2>
            <Link href="/courses" className="text-[0.82rem] font-medium text-teal-700">
              All courses
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </Section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
    </>
  );
}

/** Reads live CMS state: render per request so edits appear immediately. */
export const dynamic = "force-dynamic";
