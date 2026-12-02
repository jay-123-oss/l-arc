import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { COURSES } from "@/lib/content/courses";

export const metadata: Metadata = {
  title: "Learning paths | L-ARC",
  description: "Three L-ARC learning paths that combine courses into an ordered route.",
};

const PATHS = [
  {
    title: "Full-stack web developer",
    description:
      "Programming fundamentals first, then a full application, then the algorithms that make reviews easier.",
    courseIds: ["cs-1", "cs-2", "cs-3"],
  },
  {
    title: "AI foundations",
    description:
      "Understand models, apply machine learning, then use generative tools responsibly in a product.",
    courseIds: ["ai-1", "ai-2", "ai-3"],
  },
  {
    title: "Data analyst",
    description:
      "Start with data handling, add the statistics that matter, then turn analysis into a recommendation.",
    courseIds: ["ds-1", "ds-2", "ds-3"],
  },
];

export default function LearningPathsPage() {
  return (
    <SiteShell>
      <section className="border-b border-line bg-putty-100">
        <div className="shell py-11 sm:py-14">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-teal">
            Catalogue
          </p>
          <h1 className="display mt-3 text-ink">Learning paths</h1>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink/80">
            A path is an ordered route through courses — each one assumes what
            came before it. You can still take any course on its own.
          </p>
        </div>
      </section>

      <div className="shell py-10 sm:py-12">
        <div className="grid gap-5 lg:grid-cols-3">
          {PATHS.map((path) => {
            const courses = path.courseIds
              .map((id) => COURSES.find((c) => c.id === id))
              .filter(Boolean);

            return (
              <section key={path.title} className="card flex flex-col p-6">
                <h2 className="text-lg font-bold text-ink">{path.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{path.description}</p>

                <ol className="mt-5 space-y-2">
                  {courses.map((course, i) => (
                    <li key={course!.id} className="flex items-baseline gap-3">
                      <span className="text-xs font-bold text-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Link
                        href={`/courses/${course!.id}`}
                        className="text-sm font-medium text-ink hover:text-teal hover:underline"
                      >
                        {course!.title}
                      </Link>
                    </li>
                  ))}
                </ol>

                <Link
                  href={`/courses/${path.courseIds[0]}`}
                  className="link-arrow mt-6 inline-flex text-sm"
                >
                  Start the path
                </Link>
              </section>
            );
          })}
        </div>
      </div>
    </SiteShell>
  );
}
