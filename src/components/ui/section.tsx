import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/**
 * Section header. The eyebrow uses a small signal-coloured rule so headings read
 * as editorial pages rather than stacked marketing blocks.
 */
export function SectionHead({
  eyebrow,
  title,
  lede,
  align = "left",
  tone = "light",
  action,
  size = "lg",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: ReactNode;
  size?: "lg" | "md";
}) {
  const isDark = tone === "dark";
  const centered = align === "center";

  return (
    <div
      className={[
        "flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
        centered ? "md:flex-col md:items-center md:text-center" : "",
      ].join(" ")}
    >
      <Reveal className={centered ? "max-w-3xl" : "max-w-[46rem]"}>
        {eyebrow && (
          <p className={`eyebrow mb-5 flex items-center gap-2.5 ${centered ? "justify-center" : ""} ${isDark ? "text-teal-300" : "text-[#5c5c5c]"}`}>
            <span className="inline-block h-[2px] w-5 bg-[var(--color-signal)]" />
            {eyebrow}
          </p>
        )}
        <h2
          className={[
            size === "lg" ? "display-lg" : "display-md",
            isDark ? "text-white" : "text-ink-950",
          ].join(" ")}
        >
          {title}
        </h2>
        {lede && (
          <p
            className={[
              "mt-5 max-w-[56ch] text-[1.02rem] leading-[1.7]",
              centered ? "mx-auto" : "",
              isDark ? "text-white/60" : "text-[#4a4a4a]",
            ].join(" ")}
          >
            {lede}
          </p>
        )}
      </Reveal>

      {action && <div className="shrink-0 md:pb-1">{action}</div>}
    </div>
  );
}

export function Section({
  children,
  className = "",
  tone = "white",
  id,
  dense = false,
}: {
  children: ReactNode;
  className?: string;
  tone?: "white" | "sand" | "cream" | "dark" | "teal";
  id?: string;
  dense?: boolean;
}) {
  const tones = {
    white: "bg-white",
    sand: "bg-sand-50",
    cream: "bg-cream",
    dark: "bg-ink-950 text-white",
    teal: "bg-teal-50",
  } as const;

  return (
    <section id={id} className={`${tones[tone]} ${dense ? "py-14 md:py-20" : "py-20 md:py-28"} ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}
