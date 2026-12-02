"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";

type Mode = "register" | "sign-in";
type Values = { name: string; email: string; password: string; company: string };
type FormError = string | null;

export function AuthForm({ mode }: { mode: Mode }) {
  const isRegister = mode === "register";
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    password: "",
    company: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [formError, setFormError] = useState<FormError>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "duplicate">(
    "idle",
  );
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  const update =
    (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      setFormError(null);
    };

  const validate = () => {
    const next: Partial<Record<keyof Values, string>> = {};
    if (isRegister && values.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!isRegister && values.password.length < 8) {
      next.password = "Use at least 8 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (!isRegister) {
      setPreviewSubmitted(true);
      return;
    }

    setStatus("submitting");
    setFormError(null);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        duplicate?: boolean;
        error?: string;
      };

      if (!response.ok) {
        setStatus("idle");
        setFormError(data.error ?? "Could not save your details. Please try again.");
        return;
      }

      setStatus(data.duplicate ? "duplicate" : "success");
    } catch {
      setStatus("idle");
      setFormError("Network error. Please check your connection and try again.");
    }
  };

  if (status === "success" || status === "duplicate") {
    return (
      <div className="card p-6" role="status">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-teal">
          {status === "success" ? "Saved" : "Already registered"}
        </p>
        <h2 className="mt-2 text-xl font-bold text-ink">
          {status === "success" ? "You're on the list." : "You're already on the list."}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {status === "success"
            ? "We saved your name and email so we can write when enrolment opens. This is a registration of interest — a full account with passwords and course access is not live yet."
            : "This email is already registered for updates. Nothing further is needed; you will hear from us when enrolment opens."}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/courses" className="btn btn-ink btn-sm">
            Browse courses
          </Link>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setValues({ name: "", email: "", password: "", company: "" });
            }}
            className="btn btn-outline btn-sm"
          >
            Use a different email
          </button>
        </div>
      </div>
    );
  }

  if (previewSubmitted) {
    return (
      <div className="card p-6">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-brand">
          Preview only
        </p>
        <h2 className="mt-2 text-xl font-bold text-ink">Sign-in is not live yet.</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Your details were validated but not sent anywhere — accounts do not exist
          yet, so there is nothing to sign in to. Register your interest and we will
          tell you when accounts open.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/register" className="btn btn-ink btn-sm">
            Register your interest
          </Link>
          <button
            type="button"
            onClick={() => setPreviewSubmitted(false)}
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
        {isRegister && (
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

        {!isRegister && (
          <div>
            <label htmlFor="password" className="text-sm font-semibold text-ink">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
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
        )}

        <div className="hidden" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={update("company")}
          />
        </div>
      </div>

      {formError && (
        <p className="mt-4 rounded-lg border border-brand/40 bg-brand/5 px-3 py-2 text-xs leading-relaxed text-brand">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-red mt-5 w-full justify-center disabled:opacity-60"
      >
        {isRegister
          ? status === "submitting"
            ? "Saving…"
            : "Register your interest"
          : "Sign in"}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        {isRegister ? (
          <>
            Accounts are not live yet, so there is no password to choose. We store
            your name and email to contact you when enrolment opens — see the{" "}
            <Link href="/legal/privacy" className="font-semibold text-teal hover:underline">
              privacy policy
            </Link>
            .
          </>
        ) : (
          <>Sign-in is not live yet; this form validates your details only.</>
        )}
      </p>
    </form>
  );
}
