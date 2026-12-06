import Link from "next/link";
import { iconMap, type IconName, ArrowRight } from "./icons";
import { Reveal } from "./ui/reveal";
import { features } from "@/lib/seed";

/**
 * Capability list rendered as editorial rows rather than interchangeable tiles:
 * a numbered rail on the left, capability + one-line promise on the right.
 */
export function EcosystemGrid({ compact = false }: { compact?: boolean }) {
  const groups = [
    { key: "learning", label: "Learn", desc: "Structured content and scheduled instruction" },
    { key: "practice", label: "Practice", desc: "Hands-on environments and timed challenges" },
    { key: "community", label: "Connect", desc: "People working on the same problems" },
  ] as const;

  return (
    <div className="space-y-14">
      {groups.map((g, gi) => {
        const items = features.filter((f) => f.group === g.key);
        return (
          <div key={g.key}>
            <Reveal className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-[#ebebe6] pb-4">
              <span className="font-mono text-[0.7rem] tracking-[0.2em] text-[var(--color-signal)]">
                {String(gi + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[1.05rem] font-medium tracking-[-0.01em] text-ink-950">{g.label}</h3>
              <span className="text-[0.84rem] text-[#6b6b6b]">{g.desc}</span>
              <span className="ml-auto text-[0.72rem] uppercase tracking-[0.16em] text-[#8f8f8f]">
                {items.length} capabilities
              </span>
            </Reveal>

            <div className={`grid gap-x-8 gap-y-0 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
              {items.map((f, i) => {
                const Icon = iconMap[f.icon as IconName] ?? iconMap.book;
                return (
                  <Reveal key={f.slug} delay={i * 45}>
                    <Link
                      href={`/features/${f.slug}`}
                      className="group flex h-full items-start gap-3 border-t border-[#ebebe6] py-5 transition-colors first:border-t-0 sm:border-t"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cream text-ink-800 ring-1 ring-[#e8e8e5] transition-all group-hover:bg-ink-950 group-hover:text-teal-300 group-hover:ring-ink-950">
                        <Icon width={15} height={15} />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-1.5 text-[0.93rem] font-medium text-ink-950">
                          {f.title}
                          <ArrowRight
                            width={11}
                            height={11}
                            className="-translate-x-1 text-teal-700 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                          />
                        </span>
                        <span className="mt-1 block text-[0.8rem] leading-relaxed text-[#5c5c5c]">
                          {f.tagline}
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
