"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Field, TextInput } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/icons";

export function AdminLoginForm() {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Sign in failed.");
        setState("error");
        return;
      }
      router.replace("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setState("error");
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <Field label="Email" htmlFor="adm-email" required>
        <TextInput id="adm-email" name="email" type="email" autoComplete="username" placeholder="admin@l-arc.example.com" required />
      </Field>
      <Field label="Password" htmlFor="adm-password" required>
        <TextInput id="adm-password" name="password" type="password" autoComplete="current-password" placeholder="••••••••" required />
      </Field>

      {error && (
        <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-[0.82rem] font-medium text-red-700">
          <Alert width={14} height={14} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}

      <Button type="submit" className="w-full" disabled={state === "sending"}>
        {state === "sending" ? "Signing in…" : "Sign in"}
      </Button>

      <div className="rounded-lg bg-sand-50 px-3 py-2.5 text-[0.72rem] leading-relaxed text-[#6b6b6b]">
        <p className="font-semibold text-ink-800">Demo credentials</p>
        <p className="mt-1 font-mono">admin@l-arc.example.com</p>
        <p className="font-mono">larc-admin-demo</p>
      </div>
    </form>
  );
}
