import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "accent" | "secondary" | "ghost" | "onDark" | "outlineDark";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-[8px] font-medium tracking-[-0.01em] transition-all duration-200 ease-[var(--ease-out-expo)] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap";

const variants: Record<Variant, string> = {
  // Ink is the default action: brand-coloured instead of a generic accent button.
  primary:
    "bg-ink-950 text-white hover:bg-ink-800 shadow-[0_1px_2px_rgba(8,38,42,.25),0_10px_24px_-14px_rgba(8,38,42,.6)] active:translate-y-px",
  accent:
    "bg-teal-600 text-white hover:bg-teal-700 shadow-[0_1px_2px_rgba(8,38,42,.2),0_10px_24px_-14px_rgba(11,135,125,.85)] active:translate-y-px",
  secondary:
    "bg-white text-ink-950 ring-1 ring-[#e8e8e5] hover:ring-ink-950/25 hover:bg-[#f4f4f1] active:translate-y-px",
  ghost: "text-ink-900 hover:bg-sand-100",
  onDark:
    "bg-teal-200 text-ink-950 hover:bg-teal-300 shadow-[0_10px_26px_-16px_rgba(185,226,221,.6)] active:translate-y-px",
  outlineDark: "text-white ring-1 ring-white/25 hover:bg-white/10 hover:ring-white/45",
};

const sizes: Record<Size, string> = {
  sm: "text-[0.82rem] px-3.5 h-9",
  md: "text-[0.9rem] px-5 h-11",
  lg: "text-[0.95rem] px-6 h-[3.1rem]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest} />;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const external = /^(https?:|mailto:|tel:)/.test(href);
  if (external) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
