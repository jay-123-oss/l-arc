"use client";

import type { ReactNode, InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";

const fieldCls =
  "w-full rounded-xl border border-[#e8e8e5] bg-white px-3.5 py-2.5 text-[0.92rem] text-ink-900 shadow-[0_1px_1px_rgba(8,38,42,.03)] transition-colors placeholder:text-[#767676] hover:border-[#c9d3cf] focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/15 disabled:bg-sand-50";

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline gap-1 text-[0.82rem] font-medium text-ink-900">
        {label}
        {required && (
          <span className="text-teal-600" aria-hidden>
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-[0.76rem] text-[#6b6b6b]">{hint}</p>}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-[0.78rem] font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput({ error, ...props }: InputHTMLAttributes<HTMLInputElement> & { error?: string }) {
  return (
    <input
      {...props}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${props.id}-error` : undefined}
      className={`${fieldCls} ${error ? "border-red-400 focus:border-red-500 focus:ring-red-500/15" : ""} ${props.className ?? ""}`}
    />
  );
}

export function TextArea({ error, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: string }) {
  return (
    <textarea
      rows={5}
      {...props}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${props.id}-error` : undefined}
      className={`${fieldCls} resize-y ${error ? "border-red-400 focus:border-red-500 focus:ring-red-500/15" : ""} ${props.className ?? ""}`}
    />
  );
}

export function Select({ error, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { error?: string }) {
  return (
    <select
      {...props}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${props.id}-error` : undefined}
      className={`${fieldCls} cursor-pointer appearance-none bg-[url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7875' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")] bg-[length:16px] bg-[right_0.85rem_center] bg-no-repeat pr-10 ${error ? "border-red-400" : ""}`}
    >
      {children}
    </select>
  );
}
