import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { Markdown } from "@/components/markdown";
import { ArticleCard, formatDate } from "@/components/cards";
import { getArticleBySlug, getPublishedArticles } from "@/lib/store";
import { ArrowRight, Clock, Calendar } from "@/components/icons";



type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticleBySlug(slug);
  if (!a || a.status !== "published") return { title: "Article not found" };
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/knowledge-hub/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.excerpt, publishedTime: a.publishedAt },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.status !== "published") notFound();

  const related = getPublishedArticles()
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: "L-ARC" },
    articleSection: article.category,
    wordCount: article.body.split(/\s+/).filter(Boolean).length,
  };

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        trail={[{ label: "Knowledge Hub", href: "/knowledge-hub" }, { label: article.title }]}
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] text-[#5f5f5f]">
          <span className="font-medium text-ink-900">{article.author}</span>
          <span className="text-[#6b6b6b]">{article.authorRole}</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar width={12} height={12} className="text-teal-700" />
            {formatDate(article.publishedAt, { day: "numeric", month: "long", year: "numeric" })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock width={12} height={12} className="text-teal-700" />
            {article.readingMinutes} min read
          </span>
        </div>
        {article.updatedAt !== article.publishedAt && (
          <p className="mt-2 text-[0.74rem] text-[#767676]">
            Updated {formatDate(article.updatedAt, { day: "numeric", month: "long", year: "numeric" })}
          </p>
        )}
      </PageHero>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
          <article className="min-w-0 max-w-[68ch]">
            <p className="mb-8 border-l-2 border-teal-400 pl-4 text-[1.08rem] leading-relaxed text-ink-900">
              {article.excerpt}
            </p>
            <Markdown source={article.body} />

            <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-[#ebebe6] pt-6">
              <span className="text-[0.78rem] text-[#6b6b6b]">Share</span>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(`/knowledge-hub/${article.slug}`)}`}
                className="rounded-full border border-[#e8e8e5] px-3 py-1.5 text-[0.76rem] font-medium text-ink-800 transition-colors hover:border-teal-300 hover:text-teal-800"
                rel="noopener"
                target="_blank"
              >
                X / Twitter
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`/knowledge-hub/${article.slug}`)}`}
                className="rounded-full border border-[#e8e8e5] px-3 py-1.5 text-[0.76rem] font-medium text-ink-800 transition-colors hover:border-teal-300 hover:text-teal-800"
                rel="noopener"
                target="_blank"
              >
                LinkedIn
              </a>
              <Link
                href={`mailto:?subject=${encodeURIComponent(article.title)}`}
                className="rounded-full border border-[#e8e8e5] px-3 py-1.5 text-[0.76rem] font-medium text-ink-800 transition-colors hover:border-teal-300 hover:text-teal-800"
              >
                Email
              </Link>
            </div>
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-[#e8e8e5] bg-sand-50 p-5">
              <p className="eyebrow text-[0.62rem] text-[#6b6b6b]">Written by</p>
              <p className="mt-2 text-[0.92rem] font-semibold text-ink-950">{article.author}</p>
              <p className="mt-0.5 text-[0.78rem] text-[#6b6b6b]">{article.authorRole}</p>
              <Link
                href="/instructors"
                className="mt-4 inline-flex items-center gap-1 text-[0.78rem] font-medium text-teal-700"
              >
                Learn with them
                <ArrowRight width={11} height={11} />
              </Link>
            </div>

            <div className="mt-4 rounded-2xl border border-[#e8e8e5] p-5">
              <p className="eyebrow text-[0.62rem] text-[#6b6b6b]">Put it into practice</p>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-[#5f5f5f]">
                Articles pair with courses that let you apply the ideas in the sandbox.
              </p>
              <Link
                href="/courses"
                className="mt-3 inline-flex items-center gap-1 text-[0.8rem] font-medium text-teal-700"
              >
                Browse courses
                <ArrowRight width={11} height={11} />
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="sand">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="display-md text-ink-950">More in {article.category}</h2>
            <Link href="/knowledge-hub" className="text-[0.82rem] font-medium text-teal-700">
              All articles
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </Section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

/** Reads live CMS state: render per request so edits appear immediately. */
export const dynamic = "force-dynamic";
