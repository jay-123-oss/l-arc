import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { COURSES } from "@/lib/content/courses";

export const metadata: Metadata = {
  title: "Subjects | L-ARC",
  description: "Browse L-ARC subjects: artificial intelligence, computer science, data science, business, design and healthcare.",
};

const SUBJECTS = [
  {
    name: "Artificial Intelligence",
    blurb: "How models learn, how to evaluate them, and how to use them in real products.",
  },
  {
    name: "Computer Science",
    blurb: "Programming, data structures and algorithms — practised in the browser.",
  },
  {
    name: "Data Science",
    blurb: "Statistics, analysis and visualisation that lead to a decision.",
  },
  {
    name: "Business",
    blurb: "Markets, operations, metrics and the trade-offs behind a plan.",
  },
  {
    name: "Design",
    blurb: "Research, interface craft, prototyping and accessibility.",
  },
  {
    name: "Healthcare",
    blurb: "Health data and applied technology. Courses are in preparation.",
  },
];

export default function SubjectsPage() {
  return (
    <SiteShell>
      <section className="border-b border-line bg-putty-100">
        <div className="shell py-11 sm:py-14">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-teal">
            Catalogue
          </p>
          <h1 className="display mt-3 text-ink">Subjects</h1>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink/80">
            Six subject areas, each organised into courses that build on one
            another. Counts below reflect what is in the catalogue today.
          </p>
        </div>
      </section>

      <div className="shell py-10 sm:py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((subject) => {
            const count = COURSES.filter((c) => c.subject === subject.name).length;
            return (
              <Link
                key={subject.name}
                href={`/courses?subject=${encodeURIComponent(subject.name)}`}
                className="card card-hover flex flex-col p-6"
              >
                <h2 className="text-lg font-bold text-ink">{subject.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{subject.blurb}</p>
                <p className="mt-auto pt-5 text-xs font-semibold uppercase tracking-[0.08em] text-teal">
                  {count} {count === 1 ? "course" : "courses"}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </SiteShell>
  );
}
