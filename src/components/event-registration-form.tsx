"use client";

import { useState } from "react";
import Link from "next/link";
import { Field, TextInput } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Check, Alert } from "@/components/icons";

export function EventRegistrationForm({
  eventSlug,
  eventTitle,
  teamBased,
  closed,
}: {
  eventSlug: string;
  eventTitle: string;
  teamBased: boolean;
  closed: boolean;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState("");

  if (closed) {
    return (
      <div className="rounded-2xl border border-[#e8e8e5] bg-sand-50 p-5">
        <p className="flex items-center gap-2 text-[0.88rem] font-semibold text-ink-950">
          <Alert width={15} height={15} className="text-[#6b6b6b]" />
          Registration closed
        </p>
        <p className="mt-2 text-[0.83rem] leading-relaxed text-[#5f5f5f]">
          The registration deadline for this event has passed. Follow{" "}
          <Link href="/events" className="font-medium text-teal-700 underline underline-offset-2">
            upcoming events
          </Link>{" "}
          for what is next.
        </p>
      </div>
    );
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-teal-600 text-white">
          <Check width={18} height={18} />
        </span>
        <p className="mt-4 text-[1rem] font-semibold text-teal-950">You are registered</p>
        <p className="mt-2 text-[0.88rem] leading-relaxed text-teal-900/80">
          Your spot for {eventTitle} is confirmed. Joining instructions will be sent to your email
          before the session. You can check the details on the event page any time.
        </p>
      </div>
    );
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    setErrors({});
    setGlobalError("");

    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventSlug,
          name: form.get("name"),
          email: form.get("email"),
          teamName: form.get("teamName"),
          organisation: form.get("organisation"),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        else setGlobalError(data.error ?? "Registration failed. Please try again.");
        setState("error");
        return;
      }
      setState("done");
    } catch {
      setGlobalError("Network error. Please try again.");
      setState("error");
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div>
        <h3 className="text-[1rem] font-semibold text-ink-950">Register for this event</h3>
        <p className="mt-1 text-[0.82rem] text-[#6b6b6b]">Free registration. Confirmation arrives by email.</p>
      </div>

      <Field label="Full name" htmlFor="reg-name" error={errors.name} required>
        <TextInput id="reg-name" name="name" autoComplete="name" placeholder="Your name" error={errors.name} />
      </Field>

      <Field label="Email" htmlFor="reg-email" error={errors.email} required hint="Joining links go to this address.">
        <TextInput id="reg-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email} />
      </Field>

      {teamBased && (
        <Field label="Team name" htmlFor="reg-team" error={errors.teamName} required hint="All members should register with the same team name.">
          <TextInput id="reg-team" name="teamName" placeholder="e.g. Team Ternary" error={errors.teamName} />
        </Field>
      )}

      <Field label="College or organisation" htmlFor="reg-org" hint="Optional.">
        <TextInput id="reg-org" name="organisation" placeholder="Institution name" />
      </Field>

      {globalError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-[0.82rem] font-medium text-red-700">
          {globalError}
        </p>
      )}

      <Button type="submit" disabled={state === "sending"} className="w-full">
        {state === "sending" ? "Registering…" : "Confirm registration"}
      </Button>
      <p className="text-[0.72rem] leading-relaxed text-[#767676]">
        By registering you agree to the event rules and our{" "}
        <Link href="/legal/privacy" className="underline underline-offset-2">
          privacy policy
        </Link>
        . You can withdraw at any time.
      </p>
    </form>
  );
}
