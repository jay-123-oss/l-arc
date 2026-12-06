import type { SVGProps } from "react";

/**
 * Original line-art illustrations for L-ARC.
 *
 * Single-weight strokes on a paper ground, teal used only for the active
 * element in each scene. No gradients, no stock art, no fabricated UI claims —
 * these describe the concept, not a screenshot.
 */

const ink = "#26251f";
const teal = "#0e7772";
const soft = "#b9e2dd";
const hair = "#d8d3c6";

type P = SVGProps<SVGSVGElement>;

function Frame({ children, ...p }: P & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 360 240"
      fill="none"
      stroke={ink}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...p}
    >
      {children}
    </svg>
  );
}

/* ── Sandbox: code panel with a running cursor ─────────── */
export function ArtSandbox(p: P) {
  return (
    <Frame {...p}>
      <rect x="18" y="30" width="324" height="180" rx="10" fill="#ffffff" />
      <path d="M18 56h324" stroke={hair} />
      <circle cx="34" cy="43" r="3.2" fill={soft} stroke="none" />
      <circle cx="46" cy="43" r="3.2" fill={hair} stroke="none" />
      <circle cx="58" cy="43" r="3.2" fill={hair} stroke="none" />

      <g stroke={ink}>
        <path d="M40 78h74" stroke={teal} />
        <path d="M40 96h112" />
        <path d="M56 114h88" stroke={hair} />
        <path d="M56 132h126" stroke={hair} />
        <path d="M72 150h64" stroke={hair} />
        <path d="M40 168h46" stroke={teal} />
      </g>

      <rect x="216" y="74" width="108" height="58" rx="7" fill="#f6f4ef" stroke={hair} />
      <path d="M228 92h60M228 104h84M228 116h38" stroke={hair} />

      <rect x="216" y="146" width="108" height="44" rx="7" fill={soft} stroke="none" />
      <path d="M230 168h44" stroke={teal} />
      <rect x="286" y="162" width="26" height="12" rx="6" fill={teal} stroke="none" />
      <circle cx="300" cy="168" r="3.4" fill="#fff" stroke="none" />
    </Frame>
  );
}

/* ── AI: question, answer, escalation ──────────────────── */
export function ArtAI(p: P) {
  return (
    <Frame {...p}>
      <rect x="40" y="42" width="180" height="54" rx="14" fill="#ffffff" />
      <path d="M40 96l-2 14 16-14" fill="#ffffff" stroke={ink} />
      <path d="M60 62h108M60 76h74" stroke={ink} />

      <rect x="140" y="112" width="180" height="72" rx="14" fill={soft} stroke={teal} />
      <path d="M320 184l2 14-16-14" fill={soft} stroke={teal} />
      <path d="M160 136h128M160 150h96M160 164h58" stroke={teal} />

      <circle cx="306" cy="52" r="16" fill="#ffffff" />
      <path d="M306 44v10M306 60v.5" stroke={teal} />
    </Frame>
  );
}

/* ── Live class: a room of connected tiles ─────────────── */
export function ArtLive(p: P) {
  return (
    <Frame {...p}>
      <rect x="30" y="34" width="300" height="172" rx="12" fill="#ffffff" />
      <rect x="46" y="50" width="150" height="96" rx="8" fill="#f6f4ef" stroke={hair} />
      <path d="M60 132l30-34 26 22 26-30 26 34" stroke={teal} />
      <circle cx="171" cy="74" r="12" fill={soft} stroke="none" />

      <rect x="210" y="50" width="103" height="44" rx="8" fill="#ffffff" stroke={hair} />
      <circle cx="228" cy="68" r="8" stroke={hair} />
      <path d="M246 72h48" stroke={hair} />

      <rect x="210" y="102" width="103" height="44" rx="8" fill="#ffffff" stroke={hair} />
      <circle cx="228" cy="120" r="8" stroke={hair} />
      <path d="M246 124h40" stroke={hair} />

      <path d="M46 160h240" stroke={hair} />
      <circle cx="66" cy="176" r="6" fill={teal} stroke="none" />
      <path d="M82 176h60" stroke={hair} />
      <rect x="262" y="164" width="46" height="22" rx="11" fill={teal} stroke="none" />
      <path d="M275 175h20" stroke="#fff" />
    </Frame>
  );
}

/* ── Contest: leaderboard with a rising bar ────────────── */
export function ArtContest(p: P) {
  return (
    <Frame {...p}>
      <path d="M40 196h280" stroke={hair} />
      {[
        [64, 92],
        [104, 126],
        [144, 74],
        [184, 148],
        [224, 108],
        [264, 170],
      ].map(([x, y], i) => (
        <g key={x}>
          <rect x={x} y={y} width="24" height={196 - y} rx="5" fill={i === 3 ? teal : "#ffffff"} stroke={i === 3 ? teal : hair} />
          {i === 3 && <path d={`M${x + 12} ${y - 12}v8`} stroke={teal} />}
        </g>
      ))}
      <path d="M64 74l40 34 40-52 40 74 40-40 40 62" stroke={teal} strokeDasharray="4 5" />
      <circle cx="196" cy="136" r="5" fill="#fff" stroke={teal} />
    </Frame>
  );
}

/* ── Community: nodes sharing one answer ───────────────── */
export function ArtCommunity(p: P) {
  return (
    <Frame {...p}>
      <circle cx="180" cy="120" r="54" fill="#ffffff" />
      <circle cx="180" cy="120" r="26" fill={soft} stroke={teal} />
      <path d="M170 120h20M180 110v20" stroke={teal} />

      {[
        [78, 60],
        [282, 60],
        [78, 182],
        [282, 182],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="20" fill="#ffffff" stroke={ink} />
          <path d={`M${x} ${y - 6}v12M${x - 6} ${y}v12`} opacity="0" />
          <circle cx={x} cy={y - 4} r="5" stroke={hair} />
          <path d={`M${x - 9} ${y + 9}a9 9 0 0 1 18 0`} stroke={hair} />
          <path d={`M${x} ${y}`} stroke={hair} />
        </g>
      ))}

      <path d="M96 72l58 34M264 72l-58 34M96 170l58-34M264 170l-58-34" stroke={hair} strokeDasharray="3 6" />
    </Frame>
  );
}

/* ── One-to-one: two seats, one conversation ───────────── */
export function ArtOneToOne(p: P) {
  return (
    <Frame {...p}>
      <circle cx="118" cy="96" r="22" fill="#ffffff" />
      <path d="M86 158a32 32 0 0 1 64 0" fill="#ffffff" />
      <circle cx="242" cy="96" r="22" fill={soft} stroke={teal} />
      <path d="M210 158a32 32 0 0 1 64 0" fill={soft} stroke={teal} />

      <path d="M150 88h48M150 104h30" stroke={teal} strokeDasharray="4 5" />
      <circle cx="180" cy="92" r="13" fill="#fff" stroke={hair} />
      <path d="M174 92h12M180 86v12" stroke={hair} />

      <path d="M60 190h240" stroke={hair} />
    </Frame>
  );
}

/* ── Hero: the "arc" — a learning path that curves upward ─ */
export function ArtArc(p: P) {
  return (
    <svg viewBox="0 0 420 300" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
      <path
        d="M20 250C80 250 96 120 170 120s84 58 130 58 78-42 100-96"
        stroke={ink}
        strokeWidth="1.4"
        strokeDasharray="6 8"
      />
      <path d="M20 250C80 250 96 120 170 120s84 58 130 58" stroke={teal} strokeWidth="1.8" />

      {[
        [20, 250],
        [170, 120],
        [300, 178],
        [400, 82],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="10" fill="#fff" stroke={i === 1 ? teal : ink} strokeWidth="1.5" />
          <circle cx={x} cy={y} r="3.4" fill={i === 1 ? teal : hair} stroke="none" />
        </g>
      ))}

      <rect x="112" y="34" width="150" height="46" rx="9" fill="#ffffff" stroke={hair} />
      <path d="M128 52h86M128 66h52" stroke={hair} />
      <rect x="286" y="212" width="112" height="44" rx="9" fill="#fff" stroke={hair} />
      <path d="M302 230h56M302 244h34" stroke={hair} />
      <circle cx="372" cy="234" r="10" fill={soft} stroke="none" />
    </svg>
  );
}
