"use client";

import { useState } from "react";
import { useAdminMutation, Modal, StatusPill } from "@/components/admin/resource-table";
import { Button } from "@/components/ui/button";
import { Check, X, Users } from "@/components/icons";
import type { Instructor } from "@/lib/types";

const STATUSES = ["approved", "pending", "rejected"] as const;

export function InstructorsAdmin({ rows }: { rows: Instructor[] }) {
  const { run, busy } = useAdminMutation();
  const [filter, setFilter] = useState<string>("all");
  const [view, setView] = useState<Instructor | null>(null);

  const filtered = filter === "all" ? rows : rows.filter((i) => i.status === filter);

  return (
    <div>
      <div>
        <h1 className="text-[1.5rem] font-semibold tracking-tight text-ink-950">Instructors</h1>
        <p className="mt-1 text-[0.86rem] text-[#6b6b6b]">
          Public profiles and approval state. Only approved instructors can access teaching tools.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {["all", ...STATUSES].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={[
              "rounded-full px-3 py-1.5 text-[0.76rem] font-medium capitalize transition-colors",
              filter === f ? "bg-ink-950 text-white" : "bg-white text-[#5f5f5f] ring-1 ring-[#e8e8e5] hover:text-ink-900",
            ].join(" ")}
          >
            {f}
            <span className="ml-1.5 text-[0.68rem] opacity-60">
              {f === "all" ? rows.length : rows.filter((i) => i.status === f).length}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((i) => (
          <div key={i.id} className="rounded-xl border border-[#e8e8e5] bg-white p-4">
            <div className="flex items-start gap-3">
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[0.78rem] font-semibold text-white"
                style={{ background: i.accent }}
                aria-hidden
              >
                {i.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[0.9rem] font-semibold text-ink-950">{i.name}</p>
                <p className="mt-0.5 line-clamp-2 text-[0.74rem] leading-snug text-[#6b6b6b]">{i.headline}</p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1">
              {i.expertise.slice(0, 3).map((e) => (
                <span key={e} className="rounded-full bg-sand-100 px-2 py-0.5 text-[0.64rem] text-ink-700">
                  {e}
                </span>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#f4f4f1] pt-3">
              <StatusPill status={i.status} />
              <div className="flex items-center gap-1">
                {i.status !== "approved" && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => run({ resource: "instructors", action: "status", id: i.id, status: "approved" })}
                    className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2 py-1 text-[0.7rem] font-semibold text-teal-800 hover:bg-teal-100 disabled:opacity-50"
                  >
                    <Check width={11} height={11} />
                    Approve
                  </button>
                )}
                {i.status !== "rejected" && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => run({ resource: "instructors", action: "status", id: i.id, status: "rejected" })}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[0.7rem] font-medium text-[#6b6b6b] hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                  >
                    <X width={11} height={11} />
                    Reject
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setView(i)}
                  className="rounded-md px-2 py-1 text-[0.7rem] font-medium text-teal-700 hover:bg-sand-100"
                >
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full rounded-xl border border-[#e8e8e5] bg-white px-4 py-12 text-center text-[0.84rem] text-[#767676]">
            No instructors in this state.
          </p>
        )}
      </div>

      {view && (
        <Modal title={view.name} onClose={() => setView(null)}>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-[0.9rem] font-semibold text-white"
                style={{ background: view.accent }}
              >
                {view.initials}
              </span>
              <div>
                <p className="text-[1rem] font-semibold text-ink-950">{view.name}</p>
                <p className="mt-0.5 text-[0.8rem] text-teal-700">{view.headline}</p>
                <p className="mt-1 text-[0.76rem] text-[#6b6b6b]">{view.email}</p>
              </div>
              <div className="ml-auto">
                <StatusPill status={view.status} />
              </div>
            </div>
            <p className="text-[0.86rem] leading-relaxed text-[#4a4a4a]">{view.bio}</p>
            <div className="flex flex-wrap gap-1.5">
              {view.expertise.map((e) => (
                <span key={e} className="rounded-full bg-sand-100 px-2.5 py-0.5 text-[0.7rem] text-ink-700">
                  {e}
                </span>
              ))}
            </div>
            <div className="flex gap-2 border-t border-[#ebebe6] pt-4">
              <Button
                size="sm"
                disabled={busy}
                onClick={async () => {
                  const ok = await run({ resource: "instructors", action: "status", id: view.id, status: "approved" });
                  if (ok) setView(null);
                }}
              >
                <Check width={13} height={13} />
                Approve
              </Button>
              <Button
                size="sm"
                variant="secondary"
                disabled={busy}
                onClick={async () => {
                  const ok = await run({ resource: "instructors", action: "status", id: view.id, status: "rejected" });
                  if (ok) setView(null);
                }}
              >
                <X width={13} height={13} />
                Reject
              </Button>
              <span className="ml-auto self-center text-[0.72rem] text-[#767676]">
                <Users width={11} height={11} className="mr-1 inline" />
                Access follows approval
              </span>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
