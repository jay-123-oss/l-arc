import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { EventRegistrationForm } from "@/components/event-registration-form";
import { EventCard, formatDate, formatTime } from "@/components/cards";
import { getEventBySlug, getPublishedEvents, registrationCount, sortByStart } from "@/lib/store";
import { ArrowRight, Calendar, Clock, MapPin, Users, Layers, Trophy } from "@/components/icons";



type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event not found" };
  const d = formatDate(event.startsAt, { day: "numeric", month: "long", year: "numeric" });
  return {
    title: event.title,
    description: `${event.description.slice(0, 150)}… ${d}, ${event.mode}.`,
    alternates: { canonical: `/events/${event.slug}` },
  };
}

export default async function EventDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event || event.status === "draft") notFound();

  const closed = new Date(event.registrationDeadline).getTime() < Date.now();
  const taken = registrationCount(event.id);
  const others = sortByStart(
    getPublishedEvents().filter((e) => e.id !== event.id && new Date(e.startsAt).getTime() > Date.now()),
  ).slice(0, 2);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: event.startsAt,
    endDate: event.endsAt,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode:
      event.mode === "Online"
        ? "https://schema.org/OnlineEventAttendanceMode"
        : "https://schema.org/OfflineEventAttendanceMode",
    location:
      event.mode === "Online"
        ? { "@type": "VirtualLocation", url: "/events/" + event.slug }
        : { "@type": "Place", name: event.location },
    organizer: { "@type": "Organization", name: "L-ARC" },
    offers: {
      "@type": "Offer",
      price: 0,
      priceCurrency: "INR",
      availability:
        closed || (event.seats && taken >= event.seats)
          ? "https://schema.org/SoldOut"
          : "https://schema.org/InStock",
      validThrough: event.registrationDeadline,
      url: `/events/${event.slug}`,
    },
  };

  return (
    <>
      <PageHero
        eyebrow={event.type}
        title={event.title}
        lede={event.description}
        trail={[{ label: "Events", href: "/events" }, { label: event.title }]}
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] text-[#5f5f5f]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar width={13} height={13} className="text-teal-700" />
            {formatDate(event.startsAt, { weekday: "short", day: "numeric", month: "long", year: "numeric" })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock width={13} height={13} className="text-teal-700" />
            {formatTime(event.startsAt)} – {formatTime(event.endsAt)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin width={13} height={13} className="text-teal-700" />
            {event.mode} · {event.location}
          </span>
        </div>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div className="min-w-0">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Users, k: "Eligibility", v: event.eligibility },
                { icon: Clock, k: "Registration closes", v: `${formatDate(event.registrationDeadline, { day: "numeric", month: "short" })}, ${formatTime(event.registrationDeadline)}` },
                { icon: Layers, k: "Format", v: event.teamBased ? `Team-based · ${event.teamSize} members` : "Individual" },
                { icon: Trophy, k: "Organiser", v: event.organizer },
              ].map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.k} className="rounded-xl border border-[#ebebe6] bg-sand-50/60 px-4 py-3">
                    <p className="flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-wider text-[#6b6b6b]">
                      <Icon width={12} height={12} />
                      {f.k}
                    </p>
                    <p className="mt-1.5 text-[0.85rem] leading-snug text-ink-900">{f.v}</p>
                  </div>
                );
              })}
            </div>

            <Reveal className="mt-10">
              <h2 className="display-md text-ink-950">Agenda</h2>
              <ol className="mt-5 space-y-0">
                {event.agenda.map((a, i) => (
                  <li key={a} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-600 text-[0.62rem] font-bold text-white">
                        {i + 1}
                      </span>
                      {i < event.agenda.length - 1 && <span className="my-1 w-px flex-1 bg-[#e8e8e5]" />}
                    </div>
                    <p className="pb-5 pt-0.5 text-[0.92rem] leading-relaxed text-[#4a4a4a]">{a}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            {event.status === "completed" && event.results && (
              <div className="mt-6 rounded-2xl border border-teal-200 bg-teal-50 p-5">
                <p className="eyebrow text-[0.62rem] text-teal-800">Results</p>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-teal-950/85">{event.results}</p>
              </div>
            )}

            {event.seats && (
              <div className="mt-8">
                <div className="mb-1.5 flex items-baseline justify-between text-[0.78rem]">
                  <span className="font-medium text-ink-900">Registration</span>
                  <span className="text-[#6b6b6b]">
                    {taken} of {event.seats} places taken
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-sand-200">
                  <div
                    className="h-full rounded-full bg-teal-500 transition-[width] duration-700"
                    style={{ width: `${Math.min(100, (taken / event.seats) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-[#e8e8e5] bg-white p-6 shadow-[0_18px_40px_-30px_rgba(8,38,42,.35)]">
              <EventRegistrationForm
                eventSlug={event.slug}
                eventTitle={event.title}
                teamBased={event.teamBased}
                closed={closed || event.status === "completed"}
              />
            </div>
          </aside>
        </div>
      </Section>

      {others.length > 0 && (
        <Section tone="sand">
          <div className="mb-7 flex items-baseline justify-between">
            <h2 className="display-md text-ink-950">More upcoming events</h2>
            <Link href="/events" className="text-[0.82rem] font-medium text-teal-700">
              All events
            </Link>
          </div>
          <div className="grid gap-4">
            {others.map((e) => (
              <EventCard key={e.id} event={e} />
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
