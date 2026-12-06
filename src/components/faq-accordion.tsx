"use client";

import { useState } from "react";
import { Minus, Plus } from "@/components/icons";

export function FaqAccordion({
  items,
  defaultOpen = 0,
}: {
  items: { q: string; a: string }[];
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className="divide-y divide-[#ebebe6] overflow-hidden rounded-2xl border border-[#e8e8e5] bg-white">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-btn-${i}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-sand-50/70"
              >
                <span className="text-[0.94rem] font-medium text-ink-950">{item.q}</span>
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sand-100 text-ink-700">
                  {isOpen ? <Minus width={13} height={13} /> : <Plus width={13} height={13} />}
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              hidden={!isOpen}
              className="px-5 pb-4"
            >
              <p className="max-w-[62ch] text-[0.89rem] leading-relaxed text-[#5f5f5f]">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
