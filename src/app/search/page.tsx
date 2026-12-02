import type { Metadata } from "next";
import { Suspense } from "react";
import { Search } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { Catalog } from "@/components/courses/catalog";

export const metadata: Metadata = {
  title: "Search | L-ARC",
  description: "Search L-ARC courses by name or subject.",
};

type SearchParams = Promise<{ q?: string }>;

async function SearchResults({ searchParams }: { searchParams: SearchParams }) {
  const { q = "" } = await searchParams;
  return <Catalog initialQuery={q} />;
}

export default function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <SiteShell>
      <section className="border-b border-line bg-putty-100">
        <div className="shell py-11 sm:py-14">
          <h1 className="display text-ink">Search</h1>
          <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-ink/80">
            Search the catalogue by course name or subject.
          </p>

          <form
            action="/search"
            className="mt-6 flex max-w-[440px] items-center rounded-lg border border-ink/40 bg-white focus-within:border-ink"
          >
            <span className="pl-3 text-muted">
              <Search className="h-4 w-4" />
            </span>
            <input
              name="q"
              placeholder="What do you want to learn?"
              aria-label="Search courses"
              className="w-full bg-transparent px-2.5 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none"
            />
            <button type="submit" className="btn btn-ink btn-sm m-1">
              Search
            </button>
          </form>
        </div>
      </section>

      <div className="shell py-10 sm:py-12">
        <Suspense
          fallback={
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-[332px] animate-pulse rounded-lg border border-line bg-putty-100"
                />
              ))}
            </div>
          }
        >
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </div>
    </SiteShell>
  );
}
