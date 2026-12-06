"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";

/**
 * Sticky scrollytelling. The heading pins while steps highlight in sequence as
 * the list passes the middle of the viewport. Driven by scroll progress of the
 * list itself (deterministic), not per-element intersection.
 */
export function ScrollSteps({ steps }: { steps: { title: string; body: string; meta: string }[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 45%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)));
    setActive(idx);
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <p className="eyebrow flex items-center gap-2.5 text-teal-700">
          <span className="inline-block h-[2px] w-5 bg-teal-500" />
          How it works
        </p>
        <h2 className="display-lg mt-5 text-ink-950">
          From discovery
          <br />
          to something you can show
        </h2>
        <p className="mt-5 max-w-[38ch] text-[1rem] leading-[1.7] text-[#4a4a4a]">
          Six steps, in order. Scroll through them — each one depends on the last.
        </p>
        <p className="mt-8 font-mono text-[0.72rem] tracking-[0.18em] text-[#767676]">
          {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
        </p>
      </div>

      <ol ref={listRef} className="relative">
        <span aria-hidden className="absolute left-0 top-2 h-full w-px bg-[#e4e5e3]" />
        <motion.span
          aria-hidden
          style={{ scaleY: reduce ? 1 : lineScale }}
          className="absolute left-0 top-2 h-full w-px origin-top bg-teal-500"
        />

        {steps.map((s, i) => {
          const isActive = i === active;
          const isDone = i < active;
          return (
            <motion.li
              key={s.title}
              animate={{
                opacity: reduce ? 1 : isActive ? 1 : isDone ? 0.55 : 0.28,
                x: reduce ? 0 : isActive ? 8 : 0,
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative py-6 pl-0 sm:pl-9"
            >
              <span
                aria-hidden
                className={`absolute left-0 top-8 h-1.5 w-1.5 -translate-x-[3px] rounded-full transition-colors duration-300 ${
                  isActive ? "bg-teal-500" : isDone ? "bg-teal-300" : "bg-[#d8d8d3]"
                }`}
              />
              <div className="flex items-baseline gap-4">
                <span className={`font-mono text-[0.7rem] tracking-[0.2em] ${isActive ? "text-teal-700" : "text-[#767676]"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.64rem] uppercase tracking-[0.16em] text-[#767676]">{s.meta}</span>
              </div>
              <h3 className="mt-2.5 text-[clamp(1.25rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] text-ink-950">
                {s.title}
              </h3>
              <p className="mt-2 max-w-[46ch] text-[0.95rem] leading-relaxed text-[#5f5f5f]">{s.body}</p>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
