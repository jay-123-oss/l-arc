import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { ArticleCard } from "@/components/cards";
import { getPublishedArticles } from "@/lib/store";
import { FadeList } from "@/components/motion/kit";



export const metadata: Metadata = {
  title: "Knowledge Hub",
  description:
    "Technical articles, learning guides and platform updates written by L-ARC instructors and the team.",
  alternates: { canonical: "/knowledge-hub" },
};

export default async function KnowledgeHubPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const all = getPublishedArticles().sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
  const categories = Array.from(new Set(all.map((a) => a.category)));
  const active = sp.category && categories.includes(sp.category) ? sp.category : null;
  const list = active ? all.filter((a) => a.category === active) : all;
  const featured = all.find((a) => a.featured) ?? all[0];

  return (
    <>
      <PageHero
        eyebrow="Knowledge Hub"
        title="Writing from the people teaching here"
        lede="Longer than a social post, shorter than a course. Articles are written by instructors, not a content marketing team."
        trail={[{ label: "Knowledge Hub" }]}
        meta={[{ k: "Articles", v: String(all.length) }, { k: "Topics", v: String(categories.length) }, { k: "Authors", v: String(new Set(all.map((a) => a.author)).size) }]}
      >
        <div className="flex flex-wrap gap-2">
          <Link
            href="/knowledge-hub"
            className={[
              "rounded-full border px-3.5 py-1.5 text-[0.8rem] font-medium transition-colors",
              !active ? "border-ink-950 bg-ink-950 text-white" : "border-[#e8e8e5] bg-white text-ink-800 hover:border-teal-300",
            ].join(" ")}
          >
            All topics
          </Link>
          {categories.map((c) => (
            <Link
              key={c}
              href={`/knowledge-hub?category=${encodeURIComponent(c)}`}
              className={[
                "rounded-full border px-3.5 py-1.5 text-[0.8rem] font-medium transition-colors",
                active === c ? "border-ink-950 bg-ink-950 text-white" : "border-[#e8e8e5] bg-white text-ink-800 hover:border-teal-300",
              ].join(" ")}
            >
              {c}
            </Link>
          ))}
        </div>
      </PageHero>

      <Section tone="white">
        {/* Featured */}
        {featured && !active && (
          <Link
            href={`/knowledge-hub/${featured.slug}`}
            className="group mb-12 grid gap-6 overflow-hidden rounded-3xl border border-[#e8e8e5] bg-sand-50/60 p-6 transition-all duration-300 hover:border-teal-300 hover:shadow-[0_24px_50px_-34px_rgba(8,38,42,.35)] md:grid-cols-[1.3fr_0.7fr] md:p-8"
          >
            <div>
              <span className="rounded-full bg-white px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-wider text-teal-800 ring-1 ring-teal-200">
                Featured · {featured.category}
              </span>
              <h2 className="mt-4 text-[1.5rem] font-semibold leading-snug tracking-[-0.02em] text-ink-950 transition-colors group-hover:text-teal-800 md:text-[1.75rem]">
                {featured.title}
              </h2>
              <p className="mt-3 max-w-[58ch] text-[0.94rem] leading-relaxed text-[#5f5f5f]">{featured.excerpt}</p>
              <p className="mt-5 text-[0.78rem] text-[#6b6b6b]">
                {featured.author} · {featured.authorRole} · {featured.readingMinutes} min read
              </p>
            </div>
            <div className="hidden items-end justify-end md:flex">
              <span className="font-display text-[4rem] leading-none text-teal-200/70">“</span>
            </div>
          </Link>
        )}

        <div className="mb-6 flex items-baseline justify-between border-b border-[#ebebe6] pb-3">
          <p className="text-[0.84rem] text-[#6b6b6b]">
            <strong className="font-semibold text-ink-950">{list.length}</strong>{" "}
            {list.length === 1 ? "article" : "articles"}
            {active ? ` in ${active}` : ""}
          </p>
        </div>

        {list.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[#dcdcd7] px-6 py-16 text-center text-[0.9rem] text-[#6b6b6b]">
            Nothing published in this topic yet.
          </p>
        ) : (
          <FadeList
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            items={list.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          />
        )}
      </Section>
    </>
  );
}

/** Reads live CMS state: render per request so edits appear immediately. */
export const dynamic = "force-dynamic";
