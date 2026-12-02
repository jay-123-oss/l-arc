"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "default"
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "link"
    | "light-outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
}

const VARIANTS: Record<string, string> = {
  default: "btn btn-ink",
  primary: "btn btn-red",
  secondary: "btn btn-ink",
  outline: "btn btn-outline",
  ghost:
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold text-ink transition-colors hover:text-teal",
  link: "inline-flex items-center gap-1.5 font-semibold text-teal hover:underline underline-offset-4",
  "light-outline": "btn btn-outline-light",
};

const SIZES: Record<string, string> = {
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  ...props
}: ButtonProps) {
  const Comp = href ? "a" : "button";

  return (
    <Comp
      href={href}
      target={target}
      rel={rel}
      className={cn(VARIANTS[variant], SIZES[size], className)}
      {...(props as any)}
    />
  );
}

Button.displayName = "Button";
