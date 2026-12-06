import type { Metadata } from "next";
import { FrequencyHome } from "@/components/frequency-home";
import { getPublishedCourses, getPublishedEvents, getPublishedArticles, sortByStart } from "@/lib/store";
import { syncStoreFromNeon } from "@/lib/db-sync";
import { stories } from "@/lib/seed";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  alternates: { canonical: "/" },
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await syncStoreFromNeon();
  const courses = getPublishedCourses();
  const allEvents = getPublishedEvents();
  const upcomingEvent =
    sortByStart(allEvents.filter((e) => new Date(e.startsAt).getTime() > Date.now()))[0] ??
    allEvents[0] ??
    null;
  const articles = getPublishedArticles().filter((a) => a.featured).slice(0, 3);
  const totalLessons = courses.reduce(
    (n, c) => n + c.modules.reduce((m, mod) => m + mod.lessons.length, 0),
    0
  );

  return (
    <FrequencyHome
      courses={courses}
      upcomingEvent={upcomingEvent}
      articles={articles}
      stories={stories}
      totalLessons={totalLessons}
    />
  );
}
