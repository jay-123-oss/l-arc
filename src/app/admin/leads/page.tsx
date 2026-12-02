"use client";

import * as React from "react";
import { useState } from "react";

type Lead = {
  id: number;
  name: string | null;
  email: string;
  source: string;
  created_at: string;
};

const KEY_STORAGE = "larc-admin-key";

export default function LeadsPage() {
  const [key, setKey] = useState("");
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    const saved = window.sessionStorage.getItem(KEY_STORAGE);
    if (saved) setKey(saved);
  }, []);

  const load = async (event?: React.FormEvent) => {
    event?.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/leads", {
        headers: { "x-admin-key": key },
        cache: "no-store",
      });
      const data = (await response.json()) as { leads?: Lead[]; error?: string };
      if (!response.ok) {
        setLeads(null);
        setError(data.error ?? "Could not load leads.");
        return;
      }
      window.sessionStorage.setItem(KEY_STORAGE, key);
      setLeads(data.leads ?? []);
    } catch {
      setError("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="shell py-12 sm:py-16">
      <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-teal">
        Admin
      </p>
      <h1 className="display mt-3 text-ink">Registrations</h1>
      <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted">
        Anyone who registers on the site is stored in the site database. Enter the
        admin key to view the latest 200. This page is not linked from the site and
        is excluded from search engines.
      </p>

      <form onSubmit={load} className="mt-6 flex flex-wrap items-end gap-3">
        <div className="grow sm:max-w-sm">
          <label htmlFor="admin-key" className="text-sm font-semibold text-ink">
            Admin key
          </label>
          <input
            id="admin-key"
            type="password"
            value={key}
            onChange={(event) => setKey(event.target.value)}
            autoComplete="current-password"
            className="mt-1.5 w-full rounded-lg border border-line-strong bg-white px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading || key.length === 0}
          className="btn btn-ink btn-sm disabled:opacity-50"
        >
          {loading ? "Loading…" : "View registrations"}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-lg border border-brand/40 bg-brand/5 px-4 py-3 text-sm text-brand">
          {error}
        </p>
      )}

      {leads && (
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-ink">
              {leads.length} registration{leads.length === 1 ? "" : "s"}
            </p>
            <button
              type="button"
              onClick={() => load()}
              className="btn btn-outline btn-sm"
            >
              Refresh
            </button>
          </div>

          {leads.length === 0 ? (
            <p className="mt-4 rounded-lg border border-line bg-putty-50 p-5 text-sm text-muted">
              No registrations yet.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto rounded-lg border border-line">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-putty-100 text-xs uppercase tracking-[0.08em] text-muted">
                  <tr>
                    <th className="px-4 py-3 font-semibold">#</th>
                    <th className="px-4 py-3 font-semibold">Name</th>
                    <th className="px-4 py-3 font-semibold">Email</th>
                    <th className="px-4 py-3 font-semibold">Source</th>
                    <th className="px-4 py-3 font-semibold">When (UTC)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="align-top">
                      <td className="px-4 py-3 text-muted">{lead.id}</td>
                      <td className="px-4 py-3 text-ink">{lead.name ?? "—"}</td>
                      <td className="px-4 py-3 text-ink">{lead.email}</td>
                      <td className="px-4 py-3 text-muted">{lead.source}</td>
                      <td className="px-4 py-3 text-muted">{lead.created_at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
