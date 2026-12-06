"use client";

import { ResourceTable, AdminField, AdminTextArea, AdminSelect, StatusPill } from "@/components/admin/resource-table";
import type { EventItem } from "@/lib/types";
import { formatDate } from "@/components/cards";

const TYPES = ["Workshop", "Hackathon", "Live Class", "Contest"].map((v) => ({ value: v, label: v }));
const MODES = ["Online", "On campus", "Hybrid"].map((v) => ({ value: v, label: v }));
const STATUSES = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
  { value: "completed", label: "Completed" },
];

function toInput(iso?: string) {
  if (!iso) return "";
  try {
    return new Date(iso).toISOString().slice(0, 16);
  } catch {
    return "";
  }
}

export function EventsAdmin({ rows, counts }: { rows: EventItem[]; counts: Record<string, number> }) {
  const fields = (e?: EventItem) => (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <AdminField label="Title" name="title" defaultValue={e?.title} required />
        <AdminField label="Slug" name="slug" defaultValue={e?.slug} placeholder="auto-generated" />
      </div>
      <AdminTextArea label="Description" name="description" defaultValue={e?.description} rows={4} />
      <div className="grid gap-4 sm:grid-cols-3">
        <AdminSelect label="Type" name="type" defaultValue={e?.type} options={TYPES} />
        <AdminSelect label="Mode" name="mode" defaultValue={e?.mode} options={MODES} />
        <AdminSelect label="Status" name="status" defaultValue={e?.status ?? "draft"} options={STATUSES} />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <AdminField label="Starts" name="startsAt" type="datetime-local" defaultValue={toInput(e?.startsAt)} />
        <AdminField label="Ends" name="endsAt" type="datetime-local" defaultValue={toInput(e?.endsAt)} />
        <AdminField label="Registration deadline" name="registrationDeadline" type="datetime-local" defaultValue={toInput(e?.registrationDeadline)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <AdminField label="Location" name="location" defaultValue={e?.location} />
        <AdminField label="Organiser" name="organizer" defaultValue={e?.organizer} />
      </div>
      <AdminField label="Eligibility" name="eligibility" defaultValue={e?.eligibility} />
      <AdminTextArea label="Agenda (one per line)" name="agenda" defaultValue={e?.agenda.join("\n")} rows={4} />
      <div className="grid gap-4 sm:grid-cols-3">
        <AdminField label="Team-based" name="teamBased" defaultValue={String(e?.teamBased ?? false)} hint="true or false" />
        <AdminField label="Team size" name="teamSize" defaultValue={e?.teamSize} placeholder="2–4" />
        <AdminField label="Seats" name="seats" defaultValue={e?.seats ? String(e.seats) : ""} placeholder="120" />
      </div>
    </>
  );

  return (
    <ResourceTable<EventItem>
      resource="events"
      title="Events"
      subtitle="Workshops, hackathons, live classes and contests."
      createLabel="New event"
      rows={rows}
      createFields={fields()}
      editFields={(e) => fields(e)}
      renderCreateTitle={(e) => e.title}
      statusOptions={STATUSES}
      showStatus={(e) => e.status}
      columns={[
        {
          key: "title",
          label: "Event",
          render: (e) => (
            <div className="min-w-0">
              <p className="truncate font-medium text-ink-950">{e.title}</p>
              <p className="mt-0.5 text-[0.72rem] text-[#767676]">{e.type} · {e.mode}</p>
            </div>
          ),
        },
        {
          key: "date",
          label: "Starts",
          render: (e) => (
            <span className="text-[0.78rem] text-[#5f5f5f]">
              {formatDate(e.startsAt, { day: "numeric", month: "short", year: "numeric" })}
            </span>
          ),
        },
        {
          key: "reg",
          label: "Registered",
          render: (e) => (
            <span className="text-[0.78rem]">
              {counts[e.id] ?? 0}
              {e.seats ? <span className="text-[#767676]"> / {e.seats}</span> : null}
            </span>
          ),
        },
        { key: "status", label: "Status", render: (e) => <StatusPill status={e.status} /> },
      ]}
    />
  );
}
