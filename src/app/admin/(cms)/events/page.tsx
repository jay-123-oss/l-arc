import type { Metadata } from "next";
import { store } from "@/lib/store";
import { EventsAdmin } from "@/components/admin/events-admin";

export const metadata: Metadata = { title: "Events · Admin", robots: { index: false } };



export default function AdminEventsPage() {
  const s = store();
  const counts: Record<string, number> = {};
  for (const r of s.registrations) counts[r.eventId] = (counts[r.eventId] ?? 0) + 1;
  return <EventsAdmin rows={s.events} counts={counts} />;
}
