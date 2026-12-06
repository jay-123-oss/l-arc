"use client";

import { ResourceTable, AdminField, AdminTextArea, AdminSelect, StatusPill } from "@/components/admin/resource-table";
import type { Course } from "@/lib/types";
import { formatDate } from "@/components/cards";

const LEVELS = ["Beginner", "Intermediate", "Advanced"].map((v) => ({ value: v, label: v }));
const STATUSES = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
  { value: "archived", label: "Archived" },
];
const CATEGORIES = [
  "Programming",
  "Artificial Intelligence",
  "Machine Learning",
  "Web Development",
  "Data Science",
  "Computer Science",
  "Cloud Computing",
  "Cybersecurity",
].map((v) => ({ value: v, label: v }));

export function CoursesAdmin({ rows, instructorOptions }: { rows: Course[]; instructorOptions: { value: string; label: string }[] }) {
  const fields = (c?: Course) => (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <AdminField label="Title" name="title" defaultValue={c?.title} placeholder="Course title" required />
        <AdminField label="Slug" name="slug" defaultValue={c?.slug} placeholder="auto-generated from title" hint="URL path: /courses/<slug>" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <AdminSelect label="Category" name="category" defaultValue={c?.category} options={CATEGORIES} />
        <AdminSelect label="Level" name="level" defaultValue={c?.level} options={LEVELS} />
        <AdminField label="Duration" name="duration" defaultValue={c?.duration} placeholder="8 weeks · 4 hrs / week" />
      </div>
      <AdminTextArea label="Summary" name="summary" defaultValue={c?.summary} rows={3} hint="Shown on catalogue cards." />
      <AdminTextArea label="Description" name="description" defaultValue={c?.description} rows={5} />
      <div className="grid gap-4 sm:grid-cols-2">
        <AdminTextArea label="Outcomes (one per line)" name="outcomes" defaultValue={c?.outcomes.join("\n")} rows={4} />
        <AdminTextArea label="Prerequisites (one per line)" name="prerequisites" defaultValue={c?.prerequisites.join("\n")} rows={4} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <AdminSelect label="Instructor" name="instructorId" defaultValue={c?.instructorId} options={instructorOptions} />
        <AdminField label="Price (INR, blank = free)" name="price" defaultValue={c?.price === null ? "" : String(c?.price ?? "")} placeholder="5900" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <AdminField label="Language" name="language" defaultValue={c?.language ?? "English"} />
        <AdminSelect label="Status" name="status" defaultValue={c?.status ?? "draft"} options={STATUSES} />
        <AdminSelect label="Featured on home" name="featured" defaultValue={c?.featured ? "true" : "false"} options={[{ value: "true", label: "Yes" }, { value: "false", label: "No" }]} />
      </div>
    </>
  );

  return (
    <ResourceTable<Course>
      resource="courses"
      title="Courses"
      subtitle="Public catalogue. Lessons themselves live in the app."
      createLabel="New course"
      rows={rows}
      createFields={fields()}
      editFields={(c) => fields(c)}
      renderCreateTitle={(c) => c.title}
      statusOptions={STATUSES}
      showStatus={(c) => c.status}
      columns={[
        {
          key: "title",
          label: "Course",
          render: (c) => (
            <div className="min-w-0">
              <p className="truncate font-medium text-ink-950">{c.title}</p>
              <p className="mt-0.5 truncate text-[0.72rem] text-[#767676]">/courses/{c.slug}</p>
            </div>
          ),
        },
        { key: "category", label: "Category", render: (c) => <span className="text-[0.78rem] text-[#5f5f5f]">{c.category}</span> },
        { key: "level", label: "Level", render: (c) => <span className="text-[0.78rem] text-[#5f5f5f]">{c.level}</span> },
        {
          key: "price",
          label: "Price",
          render: (c) => <span className="text-[0.78rem]">{c.price === null ? "Free" : `₹${c.price.toLocaleString("en-IN")}`}</span>,
        },
        { key: "status", label: "Status", render: (c) => <StatusPill status={c.status} /> },
        { key: "updated", label: "Updated", render: (c) => <span className="text-[0.74rem] text-[#767676]">{formatDate(c.updatedAt)}</span> },
      ]}
    />
  );
}
