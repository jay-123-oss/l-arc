import type { Course } from "@/lib/types";

/**
 * Deterministic cover art for a course.
 *
 * No stock photography: each cover is a layered composition derived from the
 * course category, so every course gets a distinct, on-brand visual that stays
 * identically rendered on server and client.
 */

const PALETTES: Record<string, { a: string; b: string; ink: string }> = {
  "Machine Learning": { a: "#0f3d3a", b: "#080808", ink: "#35c4b2" },
  "Artificial Intelligence": { a: "#123a45", b: "#080808", ink: "#b9e2dd" },
  "Web Development": { a: "#0d4a44", b: "#05171a", ink: "#5fd8c6" },
  Cybersecurity: { a: "#182b30", b: "#050f12", ink: "#35c4b2" },
  "Data Science": { a: "#0b3b3a", b: "#080808", ink: "#7fe9d8" },
  "Cloud Computing": { a: "#0e4444", b: "#080808", ink: "#4ec9b8" },
  "Computer Science": { a: "#143b3c", b: "#05181a", ink: "#b9e2dd" },
  Programming: { a: "#0d3a39", b: "#080808", ink: "#7fe9d8" },
};

function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

export function CourseCover({ course, height = "h-40" }: { course: Course; height?: string }) {
  const pal = PALETTES[course.category] ?? PALETTES["Machine Learning"];
  const seed = hash(course.slug);
  const rot = -(seed % 24) - 8;
  const x1 = 18 + (seed % 26);
  const y1 = 26 + ((seed >> 3) % 22);
  const r2 = 30 + ((seed >> 6) % 26);
  const lines = 4 + (seed % 3);

  return (
    <div
      className={`relative w-full overflow-hidden ${height}`}
      style={{ background: `radial-gradient(120% 120% at 15% 0%, ${pal.a} 0%, ${pal.b} 72%)` }}
      aria-hidden
    >
      {/* concentric rings */}
      <svg className="absolute -right-10 -top-14 h-[15rem] w-[15rem] opacity-[0.22]" viewBox="0 0 200 200" fill="none">
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx="100" cy="100" r={44 + i * 22} stroke={pal.ink} strokeWidth="1" />
        ))}
      </svg>

      {/* rotated plate */}
      <div
        className="absolute left-[12%] top-[18%] h-[64%] w-[52%] rounded-[14px] border opacity-40"
        style={{ borderColor: pal.ink, transform: `rotate(${rot}deg)` }}
      />

      {/* stacked bars = "content" */}
      <div className="absolute bottom-6 left-6 flex items-end gap-1.5">
        {Array.from({ length: lines }).map((_, i) => {
          const h = 14 + ((seed >> i) % 30);
          return (
            <span
              key={i}
              className="w-[7px] rounded-sm"
              style={{ height: h, background: pal.ink, opacity: 0.25 + (i % 3) * 0.22 }}
            />
          );
        })}
      </div>

      {/* light falloff */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(${r2}% ${r2}% at ${x1}% ${y1}%, rgba(53,196,178,.18), transparent 68%)`,
        }}
      />
      {/* bottom scrim so the chip row stays legible */}
      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent" />

      {/* category + price are rendered by the card, above this layer */}
    </div>
  );
}
