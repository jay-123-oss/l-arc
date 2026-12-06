"use client";

import { useRouter } from "next/navigation";
import { useState, useCallback, type ReactNode } from "react";
import { X, Plus, Edit, Trash, Alert, Check } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Field, TextInput, TextArea, Select } from "@/components/ui/field";

export type AdminAction = "create" | "update" | "delete" | "status";

export async function adminMutate(payload: Record<string, unknown>): Promise<{ ok: boolean; error?: string; errors?: Record<string, string> }> {
  const res = await fetch("/api/admin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) return { ok: false, error: data.error, errors: data.errors };
  return { ok: true };
}

export function useAdminMutation() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});

  const run = useCallback(
    async (payload: Record<string, unknown>) => {
      setBusy(true);
      setError("");
      setFields({});
      const result = await adminMutate(payload);
      setBusy(false);
      if (!result.ok) {
        setError(result.error ?? "");
        setFields(result.errors ?? {});
        return false;
      }
      router.refresh();
      return true;
    },
    [router],
  );

  return { run, busy, error, fields };
}

export interface Column<T> {
  key: string;
  label: string;
  render: (row: T) => ReactNode;
  className?: string;
}

export function ResourceTable<T extends { id: string }>({
  resource,
  title,
  subtitle,
  rows,
  columns,
  createLabel,
  createFields,
  editFields,
  toFormValues,
  renderCreateTitle,
  statusOptions,
  showStatus,
}: {
  resource: "courses" | "events" | "articles" | "pages" | "enquiries" | "instructors";
  title: string;
  subtitle?: string;
  rows: T[];
  columns: Column<T>[];
  createLabel: string;
  createFields: ReactNode;
  editFields?: (row: T) => ReactNode;
  toFormValues?: (row: T) => Record<string, string>;
  renderCreateTitle?: (row: T) => string;
  statusOptions?: { value: string; label: string }[];
  showStatus?: (row: T) => string;
}) {
  const { run, busy, error, fields } = useAdminMutation();
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<T | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<T | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>, mode: "create" | "update") {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Record<string, unknown> = {};
    fd.forEach((v, k) => {
      data[k] = typeof v === "string" ? v : "";
    });
    const ok = await run({
      resource,
      action: mode,
      id: mode === "update" && editing ? editing.id : undefined,
      data,
    });
    if (ok) {
      setCreating(false);
      setEditing(null);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[1.5rem] font-semibold tracking-tight text-ink-950">{title}</h1>
          {subtitle && <p className="mt-1 text-[0.86rem] text-[#6b6b6b]">{subtitle}</p>}
        </div>
        <Button size="sm" onClick={() => setCreating(true)}>
          <Plus width={14} height={14} />
          {createLabel}
        </Button>
      </div>

      {error && !creating && !editing && (
        <p role="alert" className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-[0.82rem] font-medium text-red-700">
          <Alert width={14} height={14} />
          {error}
        </p>
      )}

      <div className="mt-6 overflow-hidden rounded-xl border border-[#e8e8e5] bg-white">
        <div className="overflow-x-auto scroll-thin">
          <table className="w-full min-w-[42rem] text-left">
            <thead>
              <tr className="border-b border-[#ebebe6] bg-sand-50">
                {columns.map((c) => (
                  <th key={c.key} className={`px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-wider text-[#6b6b6b] ${c.className ?? ""}`}>
                    {c.label}
                  </th>
                ))}
                <th className="w-32 px-4 py-2.5 text-right text-[0.68rem] font-semibold uppercase tracking-wider text-[#6b6b6b]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f4f4f1]">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={columns.length + 1} className="px-4 py-12 text-center text-[0.84rem] text-[#767676]">
                    Nothing here yet.
                  </td>
                </tr>
              )}
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-sand-50/60">
                  {columns.map((c) => (
                    <td key={c.key} className={`px-4 py-3 text-[0.82rem] text-ink-800 ${c.className ?? ""}`}>
                      {c.render(row)}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {statusOptions && showStatus && (
                        <select
                          value={showStatus(row)}
                          onChange={(e) => run({ resource, action: "status", id: row.id, status: e.target.value })}
                          disabled={busy}
                          aria-label="Change status"
                          className="mr-1 rounded-md border border-[#e8e8e5] bg-white px-1.5 py-1 text-[0.7rem] text-ink-800"
                        >
                          {statusOptions.map((o) => (
                            <option key={o.value} value={o.value}>
                              {o.label}
                            </option>
                          ))}
                        </select>
                      )}
                      {editFields && (
                        <button
                          type="button"
                          onClick={() => setEditing(row)}
                          aria-label="Edit"
                          className="grid h-7 w-7 place-items-center rounded-md text-[#6b6b6b] transition-colors hover:bg-sand-100 hover:text-ink-900"
                        >
                          <Edit width={13} height={13} />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(row)}
                        aria-label="Delete"
                        className="grid h-7 w-7 place-items-center rounded-md text-[#6b6b6b] transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash width={13} height={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / edit modal */}
      {(creating || editing) && (
        <Modal
          title={editing ? `Edit — ${renderCreateTitle ? renderCreateTitle(editing) : ""}` : createLabel}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
        >
          <form onSubmit={(e) => submit(e, editing ? "update" : "create")} className="space-y-4">
            {editing && editFields ? editFields(editing) : createFields}
            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-[0.82rem] font-medium text-red-700">
                {error}
              </p>
            )}
            {Object.keys(fields).length > 0 && (
              <ul className="rounded-lg bg-red-50 px-3 py-2 text-[0.8rem] text-red-700">
                {Object.entries(fields).map(([k, v]) => (
                  <li key={k}>{v}</li>
                ))}
              </ul>
            )}
            <div className="flex items-center gap-2 pt-1">
              <Button type="submit" size="sm" disabled={busy}>
                {busy ? "Saving…" : editing ? "Save changes" : "Create"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setCreating(false);
                  setEditing(null);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete confirmation */}
      {confirmDelete && (
        <Modal title="Delete this item?" onClose={() => setConfirmDelete(null)}>
          <p className="text-[0.88rem] leading-relaxed text-[#5f5f5f]">
            This permanently removes the record. Published content will disappear from the public site immediately.
          </p>
          <div className="mt-5 flex gap-2">
            <Button
              size="sm"
              className="!bg-red-600 hover:!bg-red-700"
              disabled={busy}
              onClick={async () => {
                const ok = await run({ resource, action: "delete", id: confirmDelete.id });
                if (ok) setConfirmDelete(null);
              }}
            >
              <Trash width={13} height={13} />
              Delete
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(null)}>
              Keep it
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-60 flex items-start justify-center overflow-y-auto bg-ink-950/40 p-4 py-10 backdrop-blur-[2px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#ebebe6] px-5 py-3.5">
          <h2 className="text-[0.98rem] font-semibold text-ink-950">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-8 w-8 place-items-center rounded-full text-[#6b6b6b] hover:bg-sand-100">
            <X width={16} height={16} />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  );
}

/* ── Field helpers shared by every admin editor ─────────── */
export function AdminField({
  label,
  name,
  defaultValue,
  placeholder,
  type = "text",
  hint,
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  type?: string;
  hint?: string;
  required?: boolean;
}) {
  return (
    <Field label={label} htmlFor={`f-${name}`} hint={hint} required={required}>
      <TextInput id={`f-${name}`} name={name} defaultValue={defaultValue} placeholder={placeholder} type={type} />
    </Field>
  );
}

export function AdminTextArea({
  label,
  name,
  defaultValue,
  placeholder,
  hint,
  rows = 4,
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  hint?: string;
  rows?: number;
  required?: boolean;
}) {
  return (
    <Field label={label} htmlFor={`f-${name}`} hint={hint} required={required}>
      <TextArea id={`f-${name}`} name={name} defaultValue={defaultValue} placeholder={placeholder} rows={rows} />
    </Field>
  );
}

export function AdminSelect({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  options: { value: string; label: string }[];
}) {
  return (
    <Field label={label} htmlFor={`f-${name}`}>
      <Select id={`f-${name}`} name={name} defaultValue={defaultValue}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </Select>
    </Field>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone =
    status === "published" || status === "approved" || status === "resolved"
      ? "bg-teal-50 text-teal-800"
      : status === "draft" || status === "new"
        ? "bg-[#f4f2ec] text-[#8a6d2f]"
        : status === "rejected"
          ? "bg-red-50 text-red-600"
          : "bg-sand-100 text-[#5f5f5f]";
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.68rem] font-semibold capitalize ${tone}`}>
      {status.replace("-", " ")}
    </span>
  );
}

export const checkIcon = Check;
