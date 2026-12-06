import type { Metadata } from "next";
import Link from "next/link";
import { store, sortByStart, registrationCount } from "@/lib/store";
import { formatDate } from "@/components/cards";
import { Book, Calendar, Layers, Inbox, Users, ArrowRight, Alert, Check } from "@/components/icons";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false } };



interface ViewRow {
  path: string;
  at: string;
}

export default async function AdminDashboard() {
  const s = store();
  const newEnquiries = s.enquiries.filter((e) => e.status === "new");
  const pendingInstructors = s.instructors.filter((i) => i.status === "pending");
  const upcoming = sortByStart(s.events.filter((e) => new Date(e.startsAt).getTime() > Date.now())).slice(0, 4);
  const drafts = s.articles.filter((a) => a.status === "draft");

  let views: ViewRow[] = [];
  try {
    const g = globalThis as unknown as { __larc_views?: ViewRow[] };
    views = (g.__larc_views ?? []).slice(0, 6);
  } catch {
    views = [];
  }

  const stats = [
    { label: "Published courses", value: s.courses.filter((c) => c.status === "published").length, sub: `${s.courses.filter((c) => c.status === "draft").length} drafts`, icon: Book, href: "/admin/courses" },
    { label: "Upcoming events", value: upcoming.length, sub: `${s.registrations.length} registrations`, icon: Calendar, href: "/admin/events" },
    { label: "Articles live", value: s.articles.filter((a) => a.status === "published").length, sub: `${drafts.length} in draft`, icon: Layers, href: "/admin/articles" },
    { label: "Open enquiries", value: newEnquiries.length, sub: `${s.enquiries.length} total`, icon: Inbox, href: "/admin/enquiries" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[1.5rem] font-semibold tracking-tight text-ink-950">Dashboard</h1>
          <p className="mt-1 text-[0.86rem] text-[#6b6b6b]">Website content, catalogue and enquiry queue at a glance.</p>
        </div>
        <Link href="/" target="_blank" className="inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-teal-700">
          View live site <ArrowRight width={12} height={12} />
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((st) => {
          const Icon = st.icon;
          return (
            <Link
              key={st.label}
              href={st.href}
              className="group rounded-xl border border-[#e8e8e5] bg-white p-4 transition-colors hover:border-teal-300"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-50 text-teal-700">
                  <Icon width={15} height={15} />
                </span>
                <ArrowRight width={13} height={13} className="text-[#c4c4c4] transition-colors group-hover:text-teal-600" />
              </div>
              <p className="mt-3 text-[1.7rem] font-semibold leading-none tracking-tight text-ink-950">{st.value}</p>
              <p className="mt-1.5 text-[0.82rem] font-medium text-ink-800">{st.label}</p>
              <p className="mt-0.5 text-[0.72rem] text-[#767676]">{st.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Needs attention */}
      {(newEnquiries.length > 0 || pendingInstructors.length > 0) && (
        <div className="rounded-xl border border-[#f0e0c0] bg-[#fffbf2] p-4">
          <p className="flex items-center gap-2 text-[0.86rem] font-semibold text-[#8a6d2f]">
            <Alert width={14} height={14} />
            Needs attention
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {newEnquiries.slice(0, 3).map((e) => (
              <li key={e.id}>
                <Link href="/admin/enquiries" className="flex items-start gap-2 text-[0.82rem] text-[#8a6d2f]/90 hover:underline">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current" />
                  <span>
                    <strong className="font-semibold">{e.name}</strong> — {e.subject}{" "}
                    <span className="text-[#b8862f]">({e.kind})</span>
                  </span>
                </Link>
              </li>
            ))}
            {pendingInstructors.map((i) => (
              <li key={i.id}>
                <Link href="/admin/instructors" className="flex items-start gap-2 text-[0.82rem] text-[#8a6d2f]/90 hover:underline">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current" />
                  <span>
                    Instructor application pending: <strong className="font-semibold">{i.name}</strong>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Upcoming events */}
        <div className="rounded-xl border border-[#e8e8e5] bg-white">
          <div className="flex items-center justify-between border-b border-[#ebebe6] px-4 py-3">
            <p className="text-[0.86rem] font-semibold text-ink-950">Upcoming events</p>
            <Link href="/admin/events" className="text-[0.76rem] font-medium text-teal-700">
              Manage
            </Link>
          </div>
          <ul className="divide-y divide-[#f4f4f1]">
            {upcoming.map((e) => (
              <li key={e.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-[0.84rem] font-medium text-ink-900">{e.title}</p>
                  <p className="mt-0.5 text-[0.72rem] text-[#6b6b6b]">
                    {formatDate(e.startsAt, { day: "numeric", month: "short" })} · {e.type} · {registrationCount(e.id)} registered
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-teal-50 px-2 py-0.5 text-[0.66rem] font-semibold text-teal-800">
                  {e.status}
                </span>
              </li>
            ))}
            {upcoming.length === 0 && (
              <li className="px-4 py-8 text-center text-[0.82rem] text-[#767676]">No upcoming events published.</li>
            )}
          </ul>
        </div>

        {/* Recent activity */}
        <div className="rounded-xl border border-[#e8e8e5] bg-white">
          <div className="border-b border-[#ebebe6] px-4 py-3">
            <p className="text-[0.86rem] font-semibold text-ink-950">Recent page views</p>
          </div>
          <ul className="divide-y divide-[#f4f4f1]">
            {views.length === 0 ? (
              <li className="px-4 py-8 text-center text-[0.82rem] text-[#767676]">
                No visits recorded yet in this session. Browse the site and refresh.
              </li>
            ) : (
              views.map((v, i) => (
                <li key={i} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <span className="truncate font-mono text-[0.78rem] text-ink-800">{v.path}</span>
                  <span className="shrink-0 text-[0.7rem] text-[#767676]">
                    {new Date(v.at).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      {/* Quick actions */}
      <div className="rounded-xl border border-[#e8e8e5] bg-white p-4">
        <p className="text-[0.86rem] font-semibold text-ink-950">Quick actions</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            ["New course", "/admin/courses"],
            ["New event", "/admin/events"],
            ["New article", "/admin/articles"],
            ["Review enquiries", "/admin/enquiries"],
            ["View instructors", "/admin/instructors"],
          ].map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e8e8e5] px-3.5 py-1.5 text-[0.79rem] font-medium text-ink-800 transition-colors hover:border-teal-300 hover:bg-teal-50"
            >
              <Check width={12} height={12} className="text-teal-600" />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
