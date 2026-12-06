"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAdminMutation, Modal, StatusPill } from "@/components/admin/resource-table";
import { Button } from "@/components/ui/button";
import { Alert, Check, X } from "@/components/icons";
import type { Enquiry } from "@/lib/types";
import { formatDate } from "@/components/cards";

const KIND_LABEL: Record<string, string> = {
  general: "General",
  student: "Student support",
  partnership: "Partnership",
  technical: "Technical",
  "instructor-application": "Instructor",
};

export function EnquiriesAdmin({ rows }: { rows: Enquiry[] }) {
  const router = useRouter();
  const { run, busy } = useAdminMutation();
  const [open, setOpen] = useState<Enquiry | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all" ? rows : rows.filter((r) => r.kind === filter);

  async function setStatus(id: string, status: string) {
    const ok = await run({ resource: "enquiries", action: "status", id, status });
    if (ok) setOpen(null);
    router.refresh();
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[1.5rem] font-semibold tracking-tight text-ink-950">Enquiries</h1>
          <p className="mt-1 text-[0.86rem] text-[#6b6b6b]">
            Contact messages, instructor applications and partnership requests all land here.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {["all", "instructor-application", "partnership", "student", "technical", "general"].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={[
              "rounded-full px-3 py-1.5 text-[0.76rem] font-medium transition-colors",
              filter === f ? "bg-ink-950 text-white" : "bg-white text-[#5f5f5f] ring-1 ring-[#e8e8e5] hover:text-ink-900",
            ].join(" ")}
          >
            {f === "all" ? "All" : KIND_LABEL[f]}
            <span className="ml-1.5 text-[0.68rem] opacity-60">
              {f === "all" ? rows.length : rows.filter((r) => r.kind === f).length}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-2">
        {filtered.length === 0 && (
          <p className="rounded-xl border border-[#e8e8e5] bg-white px-4 py-12 text-center text-[0.84rem] text-[#767676]">
            No enquiries in this category.
          </p>
        )}
        {filtered.map((q) => (
          <button
            key={q.id}
            type="button"
            onClick={() => setOpen(q)}
            className="w-full rounded-xl border border-[#e8e8e5] bg-white p-4 text-left transition-colors hover:border-teal-300"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-sand-100 px-2 py-0.5 text-[0.66rem] font-semibold text-ink-700">
                {KIND_LABEL[q.kind] ?? q.kind}
              </span>
              <StatusPill status={q.status} />
              <span className="ml-auto text-[0.72rem] text-[#767676]">{formatDate(q.createdAt)}</span>
            </div>
            <p className="mt-2 text-[0.9rem] font-semibold text-ink-950">{q.subject}</p>
            <p className="mt-0.5 text-[0.78rem] text-[#6b6b6b]">
              {q.name} · {q.email}
              {q.organisation ? ` · ${q.organisation}` : ""}
            </p>
            <p className="mt-1.5 line-clamp-2 text-[0.8rem] leading-relaxed text-[#5f5f5f]">{q.message}</p>
          </button>
        ))}
      </div>

      {open && (
        <Modal title="Enquiry" onClose={() => setOpen(null)}>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-sand-100 px-2 py-0.5 text-[0.68rem] font-semibold text-ink-700">
                {KIND_LABEL[open.kind] ?? open.kind}
              </span>
              <StatusPill status={open.status} />
              <span className="text-[0.74rem] text-[#767676]">
                {formatDate(open.createdAt)} · {open.id}
              </span>
            </div>

            <div className="grid gap-3 rounded-lg bg-sand-50 p-3 text-[0.82rem] sm:grid-cols-2">
              <div>
                <p className="text-[0.68rem] uppercase tracking-wider text-[#767676]">From</p>
                <p className="mt-0.5 font-medium text-ink-950">{open.name}</p>
              </div>
              <div>
                <p className="text-[0.68rem] uppercase tracking-wider text-[#767676]">Email</p>
                <a href={`mailto:${open.email}`} className="mt-0.5 block font-medium text-teal-700 underline underline-offset-2">
                  {open.email}
                </a>
              </div>
              {open.organisation && (
                <div>
                  <p className="text-[0.68rem] uppercase tracking-wider text-[#767676]">Organisation</p>
                  <p className="mt-0.5 text-ink-900">{open.organisation}</p>
                </div>
              )}
              {open.meta &&
                Object.entries(open.meta).map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[0.68rem] uppercase tracking-wider text-[#767676]">{k}</p>
                    <p className="mt-0.5 break-words text-ink-900">{v}</p>
                  </div>
                ))}
            </div>

            <div>
              <p className="text-[0.68rem] uppercase tracking-wider text-[#767676]">Subject</p>
              <p className="mt-1 text-[0.9rem] font-semibold text-ink-950">{open.subject}</p>
            </div>

            <div>
              <p className="text-[0.68rem] uppercase tracking-wider text-[#767676]">Message</p>
              <p className="mt-1 whitespace-pre-wrap text-[0.86rem] leading-relaxed text-[#4a4a4a]">{open.message}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[#ebebe6] pt-4">
              <span className="text-[0.76rem] text-[#6b6b6b]">Set status:</span>
              <Button size="sm" variant="secondary" disabled={busy || open.status === "in-review"} onClick={() => setStatus(open.id, "in-review")}>
                In review
              </Button>
              <Button size="sm" disabled={busy || open.status === "resolved"} onClick={() => setStatus(open.id, "resolved")}>
                <Check width={13} height={13} />
                Resolve
              </Button>
              <Button
                size="sm"
                variant="ghost"
                disabled={busy || open.status === "rejected"}
                onClick={() => setStatus(open.id, "rejected")}
              >
                <X width={13} height={13} />
                Reject
              </Button>
              <a
                href={`mailto:${open.email}?subject=${encodeURIComponent(`Re: ${open.subject}`)}`}
                className="ml-auto text-[0.8rem] font-medium text-teal-700 underline underline-offset-2"
              >
                Reply by email
              </a>
            </div>

            {open.kind === "instructor-application" && (
              <p className="flex items-start gap-2 rounded-lg bg-[#fffbf2] px-3 py-2 text-[0.78rem] leading-relaxed text-[#8a6d2f]">
                <Alert width={13} height={13} className="mt-0.5 shrink-0" />
                Instructor access is granted only after approval. Mark as resolved once the decision
                has been recorded and communicated.
              </p>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
