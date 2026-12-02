import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteShell } from "@/components/layout/site-shell";
import { Catalog } from "@/components/courses/catalog";

export const metadata: Metadata = {
  title: "All courses | L-ARC",
  description:
    "Browse L-ARC courses across artificial intelligence, computer science, data science, business and design.",
};

type SearchParams = Promise<{ q?: string; subject?: string }>;

function CatalogFallback() {
  return (
    <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="h-[332px] animate-pulse rounded-lg border border-line bg-putty-100"
        />
      ))}
    </div>
  );
}

async function CoursesResults({ searchParams }: { searchParams: SearchParams }) {
  const { q = "", subject = "" } = await searchParams;
  return <Catalog initialQuery={q} initialSubject={subject} />;
}

export default function CoursesPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <SiteShell>
      <section className="border-b border-line bg-putty-100">
        <div className="shell py-11 sm:py-14">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-teal">
            Catalogue
          </p>
          <h1 className="display mt-3 max-w-[20ch] text-ink">All courses</h1>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink/80">
            Structured, practice-led courses across five subjects. Filter by
            subject or search by name. Enrolment opens as each course is ready.
          </p>
        </div>
      </section>

      <div className="shell py-10 sm:py-12">
        <Suspense fallback={<CatalogFallback />}>
          <CoursesResults searchParams={searchParams} />
        </Suspense>
      </div>
    </SiteShell>
  );
}
