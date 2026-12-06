import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { CourseCard } from "@/components/cards";
import { getPublishedCourses } from "@/lib/store";
import { ArrowRight, Search } from "@/components/icons";
import { FadeList } from "@/components/motion/kit";



export const metadata: Metadata = {
  title: "Courses",
  description:
    "Browse the L-ARC course catalogue: programming, AI, machine learning, web development, data science, cloud and cybersecurity. Full details, prerequisites and pricing public; lessons in the app.",
  alternates: { canonical: "/courses" },
};

const CATS = [
  "All",
  "Programming",
  "Artificial Intelligence",
  "Machine Learning",
  "Web Development",
  "Data Science",
  "Computer Science",
  "Cloud Computing",
  "Cybersecurity",
];

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; level?: string }>;
}) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim().toLowerCase();
  const category = sp.category ?? "All";
  const level = sp.level ?? "All";

  const all = getPublishedCourses();
  const list = all.filter((c) => {
    if (category !== "All" && c.category !== category) return false;
    if (level !== "All" && c.level !== level) return false;
    if (q) {
      const hay = `${c.title} ${c.summary} ${c.category} ${c.level}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const qs = (patch: Record<string, string>) => {
    const p = new URLSearchParams();
    if (q) p.set("q", sp.q!);
    if (category !== "All") p.set("category", category);
    if (level !== "All") p.set("level", level);
    for (const [k, v] of Object.entries(patch)) v && v !== "All" ? p.set(k, v) : p.delete(k);
    const s = p.toString();
    return `/courses${s ? "?" + s : ""}`;
  };

  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "L-ARC courses",
    numberOfItems: list.length,
    itemListElement: list.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Course", name: c.title, description: c.summary, url: `/courses/${c.slug}` },
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="Course catalogue"
        title="Find the course that fits where you are"
        lede="Every course below shows its prerequisites, structure and price before you commit. Protected lessons are available in the app after enrolment."
        trail={[{ label: "Courses" }]}
        meta={[{ k: "Courses", v: String(all.length) }, { k: "Free course", v: all.some((c) => c.price === null) ? "yes" : "no" }, { k: "Levels", v: "3" }, { k: "Language", v: "English" }]}
      >
        <form action="/courses" method="get" className="flex max-w-xl items-center gap-2 rounded-full border border-[#e8e8e5] bg-white p-1.5 pl-4 shadow-sm">
          <Search width={17} height={17} className="shrink-0 text-[#6b6b6b]" />
          <input
            type="search"
            name="q"
            defaultValue={sp.q ?? ""}
            placeholder="Search by title, topic or level…"
            aria-label="Search courses"
            className="h-9 min-w-0 flex-1 bg-transparent text-[0.9rem] text-ink-900 outline-none placeholder:text-[#767676]"
          />
          {category !== "All" && <input type="hidden" name="category" value={category} />}
          <button type="submit" className="rounded-full bg-ink-950 px-4 py-2 text-[0.8rem] font-medium text-white hover:bg-ink-800">
            Search
          </button>
        </form>
      </PageHero>

      <Section tone="white">
        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => {
              const active = category === c;
              return (
                <Link
                  key={c}
                  href={qs({ category: c })}
                  className={[
                    "rounded-full border px-3.5 py-1.5 text-[0.8rem] font-medium transition-colors",
                    active
                      ? "border-ink-950 bg-ink-950 text-white"
                      : "border-[#e8e8e5] bg-white text-ink-800 hover:border-teal-300 hover:text-teal-800",
                  ].join(" ")}
                  aria-current={active ? "page" : undefined}
                >
                  {c}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[0.76rem] font-medium text-[#6b6b6b]">Level</span>
            {["All", "Beginner", "Intermediate", "Advanced"].map((l) => (
              <Link
                key={l}
                href={qs({ level: l })}
                className={[
                  "rounded-full px-2.5 py-1 text-[0.76rem] font-medium transition-colors",
                  level === l ? "bg-teal-600 text-white" : "text-[#5f5f5f] hover:bg-sand-100",
                ].join(" ")}
              >
                {l}
              </Link>
            ))}
            {(q || category !== "All" || level !== "All") && (
              <Link href="/courses" className="ml-2 text-[0.76rem] font-medium text-teal-700 underline underline-offset-2">
                Clear filters
              </Link>
            )}
          </div>
        </div>

        <div className="mb-6 flex items-baseline justify-between border-b border-[#ebebe6] pb-3">
          <p className="text-[0.84rem] text-[#6b6b6b]">
            <strong className="font-semibold text-ink-950">{list.length}</strong>{" "}
            {list.length === 1 ? "course" : "courses"}
            {q ? ` matching “${sp.q}”` : ""}
          </p>
        </div>

        {list.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#dcdcd7] bg-sand-50/50 px-6 py-16 text-center">
            <p className="text-[1rem] font-semibold text-ink-950">No courses match those filters</p>
            <p className="mx-auto mt-2 max-w-sm text-[0.88rem] text-[#6b6b6b]">
              Try a broader search or clear the filters. New courses are added as instructors publish them.
            </p>
            <Link
              href="/courses"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-ink-950 px-5 py-2.5 text-[0.84rem] font-medium text-white"
            >
              Clear filters
            </Link>
          </div>
        ) : (
          <FadeList
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            items={list.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          />
        )}

        <div className="mt-12 rounded-2xl border border-[#e8e8e5] bg-sand-50 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-[0.95rem] font-semibold text-ink-950">Not sure which course to take?</p>
            <p className="mt-1 text-[0.86rem] text-[#5f5f5f]">
              Tell us your background and goal; we will point you at the right starting point.
            </p>
          </div>
          <Link
            href="/contact?kind=student&subject=Course+guidance"
            className="mt-4 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-teal-600 px-5 py-2.5 text-[0.84rem] font-medium text-white transition-colors hover:bg-teal-700 sm:mt-0"
          >
            Ask for guidance
            <ArrowRight width={14} height={14} />
          </Link>
        </div>
      </Section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

/** Reads live CMS state: render per request so edits appear immediately. */
export const dynamic = "force-dynamic";
