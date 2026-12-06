import type { ReactNode } from "react";

/**
 * Product UI mockups rendered as real DOM — not stock photography.
 * These stand in for application screenshots until real captures exist.
 */

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`flex items-center justify-between px-6 pt-3 pb-1 text-[0.62rem] font-semibold ${dark ? "text-white/80" : "text-ink-900"}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1" aria-hidden>
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-current opacity-70" />
        <span className="inline-block h-1.5 w-3 rounded-sm bg-current opacity-70" />
        <span className="inline-block h-2 w-4 rounded-[3px] border border-current opacity-70" />
      </span>
    </div>
  );
}

export function PhoneFrame({
  children,
  className = "",
  tilt = 0,
}: {
  children: ReactNode;
  className?: string;
  tilt?: number;
}) {
  return (
    <div
      className={`relative rounded-[2.2rem] bg-[#0a1315] p-[9px] shadow-[0_30px_70px_-30px_rgba(6,26,28,.55),0_0_0_1px_rgba(255,255,255,.08),inset_0_1px_0_rgba(255,255,255,.12)] ${className}`}
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
    >
      <div className="absolute left-1/2 top-[15px] z-10 h-[19px] w-[76px] -translate-x-1/2 rounded-full bg-[#0a1315]" />
      <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-white">{children}</div>
    </div>
  );
}

/* ── Screen 1: Course lesson ─────────────────────────────── */
export function ScreenCourse() {
  return (
    <div className="h-full w-full bg-white">
      <StatusBar />
      <div className="px-5 pt-3">
        <div className="flex items-center justify-between">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-sand-100 text-[0.6rem] text-ink-700">←</div>
          <span className="text-[0.6rem] font-semibold tracking-wider text-[#6b6b6b]">MODULE 2 · LESSON 4</span>
          <div className="h-7 w-7" />
        </div>

        <div className="mt-4 h-[98px] rounded-xl bg-gradient-to-br from-ink-900 via-ink-800 to-teal-800 p-3 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full border border-teal-400/25" />
          <div className="absolute right-3 bottom-2 h-10 w-10 rounded-full border border-teal-400/15" />
          <span className="text-[0.55rem] font-medium uppercase tracking-widest text-teal-300">Feature engineering</span>
          <p className="mt-1.5 pr-8 text-[0.72rem] font-medium leading-snug text-white">
            Leakage patterns in tabular data
          </p>
          <div className="mt-2.5 flex items-center gap-1.5">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-teal-400 text-[0.5rem] text-ink-950">▶</span>
            <span className="text-[0.55rem] text-white/55">12:40</span>
          </div>
        </div>

        <div className="mt-3.5 flex items-center gap-2">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-sand-200">
            <div className="h-full w-[62%] rounded-full bg-teal-500" />
          </div>
          <span className="text-[0.56rem] font-semibold text-teal-700">62%</span>
        </div>

        <div className="mt-3 rounded-lg border border-[#ebebe6] bg-sand-50/70 p-2.5">
          <div className="flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded bg-teal-600 text-[0.45rem] text-white">AI</span>
            <span className="text-[0.55rem] font-semibold text-ink-900">Ask about this lesson</span>
          </div>
          <p className="mt-1 text-[0.55rem] leading-relaxed text-[#6b6b6b]">
            &ldquo;Why does this split cause leakage?&rdquo;
          </p>
        </div>

        <p className="mt-3 text-[0.58rem] font-semibold text-ink-900">Run the exercise</p>
        <div className="mt-1.5 rounded-lg bg-ink-950 p-2.5 font-mono text-[0.5rem] leading-relaxed">
          <span className="text-teal-300">df</span>
          <span className="text-white/70"> = </span>
          <span className="text-white/90">load_sales()</span>
          <br />
          <span className="text-teal-300">split</span>
          <span className="text-white/70"> = </span>
          <span className="text-white/90">TimeSplit</span>
          <span className="text-white/70">(</span>
          <span className="text-teal-300">cutoff</span>
          <span className="text-white/70">=</span>
          <span className="text-white/90">&quot;2025-06&quot;</span>
          <span className="text-white/70">)</span>
          <br />
          <span className="text-teal-400">▶ Run</span>
        </div>
      </div>
    </div>
  );
}

/* ── Screen 2: Progress / dashboard ─────────────────────── */
export function ScreenProgress() {
  const bars = [42, 58, 35, 74, 62, 88, 70];
  return (
    <div className="h-full w-full bg-sand-50">
      <StatusBar />
      <div className="px-5 pt-3">
        <p className="text-[0.58rem] font-medium text-[#6b6b6b]">Your learning</p>
        <p className="mt-0.5 text-[0.95rem] font-semibold tracking-tight text-ink-950">Good morning, Ananya</p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-white p-2.5 shadow-[0_1px_2px_rgba(8,38,42,.05)]">
            <p className="text-[1.1rem] font-semibold leading-none text-ink-950">3</p>
            <p className="mt-1 text-[0.53rem] text-[#6b6b6b]">Active courses</p>
          </div>
          <div className="rounded-xl bg-ink-950 p-2.5">
            <p className="text-[1.1rem] font-semibold leading-none text-teal-300">14</p>
            <p className="mt-1 text-[0.53rem] text-white/50">Day streak</p>
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-white p-3 shadow-[0_1px_2px_rgba(8,38,42,.05)]">
          <div className="flex items-center justify-between">
            <p className="text-[0.58rem] font-semibold text-ink-900">Weekly activity</p>
            <span className="text-[0.5rem] text-teal-700">This week</span>
          </div>
          <div className="mt-2.5 flex h-14 items-end gap-1.5">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 5 ? "#14a89a" : "#d3f5ee" }} />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[0.45rem] text-[#767676]">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
        </div>

        <p className="mt-3 text-[0.58rem] font-semibold text-ink-900">Continue</p>
        <div className="mt-1.5 space-y-1.5">
          {[
            { t: "Applied Machine Learning", p: 62, c: "#0b877d" },
            { t: "Backend Systems", p: 34, c: "#14504f" },
          ].map((c) => (
            <div key={c.t} className="rounded-lg bg-white p-2 shadow-[0_1px_2px_rgba(8,38,42,.05)]">
              <div className="flex items-center justify-between">
                <span className="text-[0.55rem] font-medium text-ink-900">{c.t}</span>
                <span className="text-[0.48rem] font-semibold" style={{ color: c.c }}>
                  {c.p}%
                </span>
              </div>
              <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-sand-200">
                <div className="h-full rounded-full" style={{ width: `${c.p}%`, background: c.c }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Screen 3: Contests / sandbox ───────────────────────── */
export function ScreenContest() {
  return (
    <div className="h-full w-full bg-white">
      <StatusBar />
      <div className="px-5 pt-3">
        <div className="flex items-center justify-between">
          <span className="text-[0.72rem] font-semibold text-ink-950">Contest #42</span>
          <span className="rounded-full bg-red-50 px-2 py-0.5 text-[0.5rem] font-semibold text-red-600">LIVE · 21:04</span>
        </div>

        <div className="mt-3 space-y-1.5">
          {[
            { n: "A", t: "Range Queries", s: "Solved", ok: true },
            { n: "B", t: "Graph Reachability", s: "Solved", ok: true },
            { n: "C", t: "Segment Merge", s: "Attempted", ok: false },
            { n: "D", t: "Flow Bound", s: "—", ok: null },
          ].map((p) => (
            <div key={p.n} className="flex items-center gap-2 rounded-lg border border-[#ebebe6] px-2 py-1.5">
              <span className={`grid h-4 w-4 place-items-center rounded text-[0.48rem] font-bold ${p.ok ? "bg-teal-600 text-white" : "bg-sand-100 text-ink-700"}`}>
                {p.n}
              </span>
              <span className="flex-1 text-[0.55rem] text-ink-900">{p.t}</span>
              <span className={`text-[0.48rem] ${p.ok ? "text-teal-700" : "text-[#767676]"}`}>{p.s}</span>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-xl bg-ink-950 p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[0.5rem] font-semibold text-teal-300">Leaderboard</span>
            <span className="text-[0.45rem] text-white/60">1 / 248</span>
          </div>
          <div className="mt-1.5 space-y-1">
            {[
              ["1", "you", "3120"],
              ["2", "r.kumar", "2980"],
              ["3", "s.iyer", "2870"],
            ].map(([r, n, s]) => (
              <div key={r} className="flex items-center gap-2 text-[0.5rem]">
                <span className={r === "1" ? "text-teal-300" : "text-white/60"}>{r}</span>
                <span className={r === "1" ? "font-semibold text-white" : "text-white/65"}>{n}</span>
                <span className="ml-auto text-white/50">{s}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          <div className="rounded-lg bg-teal-50 p-2 text-center">
            <p className="text-[0.62rem] font-semibold text-teal-800">2/4</p>
            <p className="text-[0.45rem] text-teal-700/70">Solved</p>
          </div>
          <div className="rounded-lg bg-sand-100 p-2 text-center">
            <p className="text-[0.62rem] font-semibold text-ink-900">18:12</p>
            <p className="text-[0.45rem] text-[#6b6b6b]">Remaining</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Desktop app frame (for the Platform page) ──────────── */
export function DesktopFrame({ children, label = "app.l-arc" }: { children: ReactNode; label?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#e0e6e3] bg-white shadow-[0_30px_70px_-35px_rgba(8,38,42,.35)]">
      <div className="flex items-center gap-2 border-b border-[#ebebe6] bg-sand-50 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
        </span>
        <span className="mx-auto rounded-md bg-white px-3 py-0.5 text-[0.62rem] text-[#6b6b6b] shadow-[inset_0_0_0_1px_#ebebe6]">
          {label}
        </span>
        <span className="w-10" />
      </div>
      {children}
    </div>
  );
}
