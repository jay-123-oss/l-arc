import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getPublishedArticles, getPublishedCourses, getPublishedEvents, store } from "@/lib/store";
import { features } from "@/lib/seed";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/about", priority: 0.7, freq: "monthly" },
    { path: "/platform", priority: 0.9, freq: "monthly" },
    { path: "/features", priority: 0.9, freq: "monthly" },
    { path: "/students", priority: 0.8, freq: "monthly" },
    { path: "/instructors", priority: 0.8, freq: "monthly" },
    { path: "/courses", priority: 0.95, freq: "weekly" },
    { path: "/events", priority: 0.9, freq: "weekly" },
    { path: "/pricing", priority: 0.85, freq: "monthly" },
    { path: "/mobile-app", priority: 0.85, freq: "monthly" },
    { path: "/knowledge-hub", priority: 0.8, freq: "weekly" },
    { path: "/success-stories", priority: 0.6, freq: "monthly" },
    { path: "/partnerships", priority: 0.7, freq: "monthly" },
    { path: "/security", priority: 0.5, freq: "yearly" },
    { path: "/help", priority: 0.6, freq: "monthly" },
    { path: "/contact", priority: 0.6, freq: "yearly" },
    { path: "/legal/privacy", priority: 0.3, freq: "yearly" },
    { path: "/legal/terms", priority: 0.3, freq: "yearly" },
    { path: "/legal/cookies", priority: 0.3, freq: "yearly" },
    { path: "/legal/refunds", priority: 0.3, freq: "yearly" },
  ];

  // Only published page records are indexed — the CMS draft state is respected here.
  const publishedSlugs = new Set(store().pages.filter((p) => p.status === "published").map((p) => p.slug));

  const staticEntries = staticRoutes
    .filter((r) => {
      // Home and dynamic-driven routes are not page records; everything else must be published.
      if (r.path === "/" || r.path === "/courses" || r.path === "/features" || r.path === "/knowledge-hub" || r.path === "/events") return true;
      return publishedSlugs.has(r.path);
    })
    .map((r) => ({
      url: `${base}${r.path}`,
      lastModified: now,
      changeFrequency: r.freq,
      priority: r.priority,
    }));

  const featureEntries = features.map((f) => ({
    url: `${base}/features/${f.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const courseEntries = getPublishedCourses().map((c) => ({
    url: `${base}/courses/${c.slug}`,
    lastModified: new Date(c.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const eventEntries = getPublishedEvents().map((e) => ({
    url: `${base}/events/${e.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const articleEntries = getPublishedArticles().map((a) => ({
    url: `${base}/knowledge-hub/${a.slug}`,
    lastModified: new Date(a.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticEntries, ...featureEntries, ...courseEntries, ...eventEntries, ...articleEntries];
}
