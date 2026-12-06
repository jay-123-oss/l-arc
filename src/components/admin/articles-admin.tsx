"use client";

import { ResourceTable, AdminField, AdminTextArea, AdminSelect, StatusPill } from "@/components/admin/resource-table";
import type { Article } from "@/lib/types";
import { formatDate } from "@/components/cards";

const STATUSES = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
];

export function ArticlesAdmin({ rows }: { rows: Article[] }) {
  const fields = (a?: Article) => (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <AdminField label="Title" name="title" defaultValue={a?.title} required />
        <AdminField label="Slug" name="slug" defaultValue={a?.slug} placeholder="auto-generated" />
      </div>
      <AdminTextArea label="Excerpt" name="excerpt" defaultValue={a?.excerpt} rows={2} hint="Shown on cards and in search results." />
      <AdminTextArea
        label="Body (markdown)"
        name="body"
        defaultValue={a?.body}
        rows={12}
        hint="Supports ## headings, lists, quotes, code fences, tables, **bold**, links."
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <AdminField label="Category" name="category" defaultValue={a?.category ?? "Announcements"} />
        <AdminField label="Author" name="author" defaultValue={a?.author ?? "L-ARC Team"} />
        <AdminField label="Author role" name="authorRole" defaultValue={a?.authorRole} />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <AdminField label="Published date" name="publishedAt" type="date" defaultValue={a?.publishedAt} />
        <AdminSelect label="Status" name="status" defaultValue={a?.status ?? "draft"} options={STATUSES} />
        <AdminSelect
          label="Featured"
          name="featured"
          defaultValue={a?.featured ? "true" : "false"}
          options={[
            { value: "true", label: "Yes" },
            { value: "false", label: "No" },
          ]}
        />
      </div>
    </>
  );

  return (
    <ResourceTable<Article>
      resource="articles"
      title="Articles"
      subtitle="Knowledge Hub posts. Draft articles never appear on the public site."
      createLabel="New article"
      rows={rows}
      createFields={fields()}
      editFields={(a) => fields(a)}
      renderCreateTitle={(a) => a.title}
      statusOptions={STATUSES}
      showStatus={(a) => a.status}
      columns={[
        {
          key: "title",
          label: "Article",
          render: (a) => (
            <div className="min-w-0">
              <p className="truncate font-medium text-ink-950">{a.title}</p>
              <p className="mt-0.5 truncate text-[0.72rem] text-[#767676]">
                {a.category} · {a.author} · {a.readingMinutes} min
              </p>
            </div>
          ),
        },
        { key: "date", label: "Published", render: (a) => <span className="text-[0.78rem] text-[#5f5f5f]">{formatDate(a.publishedAt)}</span> },
        {
          key: "featured",
          label: "Featured",
          render: (a) => <span className="text-[0.76rem] text-[#5f5f5f]">{a.featured ? "Yes" : "—"}</span>,
        },
        { key: "status", label: "Status", render: (a) => <StatusPill status={a.status} /> },
      ]}
    />
  );
}
