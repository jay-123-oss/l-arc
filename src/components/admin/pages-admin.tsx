"use client";

import Link from "next/link";
import { ResourceTable, AdminField, AdminTextArea, StatusPill } from "@/components/admin/resource-table";
import type { PageRecord } from "@/lib/types";
import { formatDate } from "@/components/cards";
import { ArrowUpRight } from "@/components/icons";

const STATUSES = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
];

/**
 * Page record management. Section-level structured editing happens on the live
 * page renderer; this screen owns the record, its section list and its state.
 */
export function PagesAdmin({ rows }: { rows: PageRecord[] }) {
  const fields = (p?: PageRecord) => (
    <>
      <AdminField label="Title" name="title" defaultValue={p?.title} required />
      <AdminField label="Route" name="slug" defaultValue={p?.slug} hint="Path on the public site, e.g. /about" />
      <AdminTextArea
        label="Sections (one per line)"
        name="sections"
        defaultValue={p?.sections.join("\n")}
        rows={6}
        hint="Order here is the order sections are rendered in page builders that read this record."
      />
      <AdminField label="Status" name="status" defaultValue={p?.status ?? "draft"} hint="published or draft" />
    </>
  );

  return (
    <ResourceTable<PageRecord>
      resource="pages"
      title="Pages"
      subtitle="Public page records, their section order and publishing state."
      createLabel="New page"
      rows={rows}
      createFields={fields()}
      editFields={(p) => fields(p)}
      renderCreateTitle={(p) => p.title}
      statusOptions={STATUSES}
      showStatus={(p) => p.status}
      columns={[
        {
          key: "title",
          label: "Page",
          render: (p) => (
            <div>
              <p className="font-medium text-ink-950">{p.title}</p>
              <p className="mt-0.5 font-mono text-[0.72rem] text-[#767676]">{p.slug}</p>
            </div>
          ),
        },
        {
          key: "sections",
          label: "Sections",
          render: (p) => (
            <div className="flex flex-wrap gap-1">
              {p.sections.slice(0, 4).map((s) => (
                <span key={s} className="rounded-full bg-sand-100 px-2 py-0.5 text-[0.66rem] text-ink-700">
                  {s}
                </span>
              ))}
              {p.sections.length > 4 && <span className="text-[0.66rem] text-[#767676]">+{p.sections.length - 4}</span>}
            </div>
          ),
        },
        { key: "status", label: "Status", render: (p) => <StatusPill status={p.status} /> },
        { key: "updated", label: "Updated", render: (p) => <span className="text-[0.74rem] text-[#767676]">{formatDate(p.updatedAt)}</span> },
        {
          key: "view",
          label: "",
          render: (p) => (
            <Link href={p.slug} target="_blank" className="inline-flex items-center gap-1 text-[0.74rem] font-medium text-teal-700">
              View <ArrowUpRight width={10} height={10} />
            </Link>
          ),
        },
      ]}
    />
  );
}
