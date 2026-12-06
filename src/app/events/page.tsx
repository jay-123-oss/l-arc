import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { EventCard } from "@/components/cards";
import { getPublishedEvents, sortByStart } from "@/lib/store";
import { Calendar, Trophy } from "@/components/icons";
import { FadeList } from "@/components/motion/kit";

export const metadata: Metadata = {
  title: "Events",
  description:
    "L-ARC workshops, hackathons, live classes and coding contests — upcoming and past, with eligibility, agendas and registration.",
  alternates: { canonical: "/events" },
};



export default async function EventsPage() {
  const all = getPublishedEvents();
  const upcoming = sortByStart(all.filter((e) => new Date(e.startsAt).getTime() > Date.now()));
  const past = sortByStart(all.filter((e) => new Date(e.startsAt).getTime() <= Date.now())).reverse();

  const byType = (t: string) => all.filter((e) => e.type === t).length;

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Workshops, contests and hackathons"
        lede="Events are where learning stops being solo. Every event lists its eligibility, agenda and registration deadline before you sign up."
        trail={[{ label: "Events" }]}
        meta={[{ k: "Upcoming", v: String(upcoming.length) }, { k: "Past", v: String(past.length) }, { k: "Workshops", v: String(all.filter((e) => e.type === "Workshop").length) }, { k: "Hackathons", v: String(all.filter((e) => e.type === "Hackathon").length) }]}
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem] text-[#5f5f5f]">
          {[
            ["Workshops", byType("Workshop")],
            ["Hackathons", byType("Hackathon")],
            ["Live classes", byType("Live Class")],
            ["Contests", byType("Contest")],
          ].map(([label, n]) => (
            <span key={label as string} className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
              {n} {label as string}
            </span>
          ))}
        </div>
      </PageHero>

      <Section tone="white">
        <div className="mb-6 flex items-baseline gap-3">
          <h2 className="display-md text-ink-950">Upcoming</h2>
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[0.72rem] font-semibold text-teal-800">
            {upcoming.length} scheduled
          </span>
        </div>

        {upcoming.length ? (
          <FadeList className="grid gap-4" items={upcoming.map((e) => <EventCard key={e.id} event={e} />)} />
        ) : (
          <div className="rounded-2xl border border-dashed border-[#dcdcd7] bg-sand-50/50 px-6 py-14 text-center">
            <Calendar width={22} height={22} className="mx-auto text-[#c4c4c4]" />
            <p className="mt-3 text-[0.96rem] font-semibold text-ink-950">No upcoming events right now</p>
            <p className="mx-auto mt-1.5 max-w-sm text-[0.86rem] text-[#6b6b6b]">
              New workshops and contests are announced in the Knowledge Hub.
            </p>
          </div>
        )}
      </Section>

      {past.length > 0 && (
        <Section tone="sand">
          <div className="mb-6 flex items-baseline gap-3">
            <h2 className="display-md text-ink-950">Past events</h2>
            <span className="text-[0.78rem] text-[#6b6b6b]">{past.length} completed</span>
          </div>
          <div className="grid gap-4">
            {past.map((e) => (
              <div key={e.id} className="relative opacity-90">
                <EventCard event={e} />
                <span className="absolute right-5 top-5 hidden rounded-full bg-sand-100 px-2.5 py-0.5 text-[0.66rem] font-semibold uppercase tracking-wider text-[#6b6b6b] sm:inline-flex">
                  Completed
                </span>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section tone="white">
        <div className="grid items-center gap-8 rounded-3xl border border-[#e8e8e5] bg-sand-50 p-8 sm:grid-cols-[1fr_auto] md:p-10">
          <div>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-teal-700 ring-1 ring-[#e8e8e5]">
              <Trophy width={18} height={18} />
            </span>
            <h2 className="mt-4 text-[1.25rem] font-semibold text-ink-950">Want to host an event with us?</h2>
            <p className="mt-2 max-w-[52ch] text-[0.9rem] leading-relaxed text-[#5f5f5f]">
              Colleges and organisations can co-run workshops and hackathons with L-ARC — including
              problem design, mentors and logistics support.
            </p>
          </div>
          <Link
            href="/partnerships"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-ink-950 px-6 py-3 text-[0.88rem] font-medium text-white transition-colors hover:bg-ink-800"
          >
            Partner with L-ARC
          </Link>
        </div>
      </Section>
    </>
  );
}

/** Reads live CMS state: render per request so edits appear immediately. */
export const dynamic = "force-dynamic";
