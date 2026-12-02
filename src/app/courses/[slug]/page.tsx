import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { COURSES } from "@/lib/content/courses";
import { courseDetail } from "@/lib/content/course-details";

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSES.find((c) => c.id === slug);
  if (!course) return { title: "Course not found | L-ARC" };
  return {
    title: `${course.title} | L-ARC`,
    description: courseDetail(course).summary,
  };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = COURSES.find((c) => c.id === slug);
  if (!course) notFound();

  const detail = courseDetail(course);

  return (
    <SiteShell>
      <section className="border-b border-line bg-putty-100">
        <div className="shell py-11 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-xs text-muted">
            <Link href="/courses" className="hover:text-ink hover:underline">
              All courses
            </Link>
            <span aria-hidden className="px-2">
              /
            </span>
            <Link
              href={`/courses?subject=${encodeURIComponent(course.subject)}`}
              className="hover:text-ink hover:underline"
            >
              {course.subject}
            </Link>
          </nav>

          <h1 className="display mt-4 max-w-[24ch] text-ink">{course.title}</h1>
          <p className="mt-3 text-sm font-semibold text-ink/70">
            {course.org} · {course.meta}
          </p>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink/80">
            {detail.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/register" className="btn btn-red">
              Register for this course
            </Link>
            <Link href="/courses" className="btn btn-outline">
              Browse other courses
            </Link>
          </div>
        </div>
      </section>

      <div className="shell py-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <section aria-labelledby="outcomes">
              <h2 id="outcomes" className="text-[1.375rem] font-bold text-ink">
                What you will be able to do
              </h2>
              <ul className="mt-4 space-y-2.5">
                {detail.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink/80"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="outline" className="mt-10">
              <h2 id="outline" className="text-[1.375rem] font-bold text-ink">
                Course outline
              </h2>
              <ol className="mt-4 divide-y divide-line border-y border-line">
                {detail.modules.map((module, i) => (
                  <li key={module} className="flex items-baseline gap-4 py-3.5">
                    <span className="text-xs font-bold text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.95rem] font-medium text-ink">{module}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="format" className="mt-10">
              <h2 id="format" className="text-[1.375rem] font-bold text-ink">
                How it is taught
              </h2>
              <p className="mt-3 max-w-[68ch] text-[0.95rem] leading-relaxed text-ink/80">
                Self-paced lessons with exercises in the browser sandbox, plus
                scheduled live sessions for questions and review. You keep your
                project work and the record of what you completed.
              </p>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-lg border border-line bg-putty-50 p-6 lg:sticky lg:top-24">
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Subject</dt>
                  <dd className="text-right font-semibold text-ink">{course.subject}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Level</dt>
                  <dd className="text-right font-semibold text-ink">
                    {course.meta.replace("Self-paced · ", "")}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Format</dt>
                  <dd className="text-right font-semibold text-ink">Self-paced + live</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Includes</dt>
                  <dd className="text-right font-semibold text-ink">Sandbox, project</dd>
                </div>
              </dl>
              <Link href="/register" className="btn btn-ink mt-5 w-full justify-center">
                Register your interest
              </Link>
              <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                Pricing is not published yet. Nothing on this page is a live
                charge.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </SiteShell>
  );
}
