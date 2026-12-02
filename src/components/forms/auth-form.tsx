"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";

type Mode = "register" | "sign-in";
type Values = { name: string; email: string; password: string };

export function AuthForm({ mode }: { mode: Mode }) {
  const [values, setValues] = useState<Values>({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof Values, string>> = {};

    if (mode === "register" && values.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (values.password.length < 8) {
      next.password = "Use at least 8 characters.";
    }

    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="card p-6">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-brand">
          Preview only
        </p>
        <h2 className="mt-2 text-xl font-bold text-ink">Accounts are not live yet.</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Your details were validated but not sent anywhere — there is no account
          system on this site yet. When enrolment opens, this form will create a
          real account and email a confirmation.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/courses" className="btn btn-ink btn-sm">
            Browse courses
          </Link>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="btn btn-outline btn-sm"
          >
            Back to form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6">
      <div className="grid gap-4">
        {mode === "register" && (
          <div>
            <label htmlFor="name" className="text-sm font-semibold text-ink">
              Full name
            </label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={update("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="mt-1.5 w-full rounded-lg border border-line-strong bg-white px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
            />
            {errors.name && (
              <p id="name-error" className="mt-1.5 text-xs text-brand">
                {errors.name}
              </p>
            )}
          </div>
        )}

        <div>
          <label htmlFor="email" className="text-sm font-semibold text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="mt-1.5 w-full rounded-lg border border-line-strong bg-white px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-brand">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="text-sm font-semibold text-ink">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={mode === "register" ? "new-password" : "current-password"}
            value={values.password}
            onChange={update("password")}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            className="mt-1.5 w-full rounded-lg border border-line-strong bg-white px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
          />
          {errors.password && (
            <p id="password-error" className="mt-1.5 text-xs text-brand">
              {errors.password}
            </p>
          )}
        </div>
      </div>

      <button type="submit" className="btn btn-red mt-5 w-full justify-center">
        {mode === "register" ? "Create account" : "Sign in"}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Preview form — accounts are not live yet, so nothing is submitted.
      </p>
    </form>
  );
}
