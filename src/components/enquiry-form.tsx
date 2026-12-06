"use client";

import { useState } from "react";
import Link from "next/link";
import { Field, TextInput, TextArea, Select } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "@/components/icons";

export type EnquiryVariant = "contact" | "instructor" | "partnership";

const KINDS: Record<EnquiryVariant, { value: string; label: string }[]> = {
  contact: [
    { value: "general", label: "General enquiry" },
    { value: "student", label: "Student support" },
    { value: "instructor-application", label: "Instructor question" },
    { value: "partnership", label: "Partnership" },
    { value: "technical", label: "Technical support" },
  ],
  instructor: [{ value: "instructor-application", label: "Instructor application" }],
  partnership: [{ value: "partnership", label: "Partnership enquiry" }],
};

const COPY: Record<EnquiryVariant, { title: string; sub: string; cta: string; doneTitle: string; doneBody: string }> = {
  contact: {
    title: "Send a message",
    sub: "Pick the category that fits best so it reaches the right team.",
    cta: "Send message",
    doneTitle: "Message received",
    doneBody: "Your enquiry is in the queue and routed to the right team. Expect a reply within two working days.",
  },
  instructor: {
    title: "Instructor application",
    sub: "Applications are reviewed by the team. Approval, not self-service, grants platform access.",
    cta: "Submit application",
    doneTitle: "Application submitted",
    doneBody:
      "Your application is now in the review queue. You will hear back by email once it has been reviewed. Platform access is granted only after approval.",
  },
  partnership: {
    title: "Partnership enquiry",
    sub: "Tell us about your institution and what you are trying to achieve.",
    cta: "Send enquiry",
    doneTitle: "Enquiry received",
    doneBody: "The partnerships team will review your enquiry and get in touch to discuss next steps.",
  },
};

export function EnquiryForm({
  variant = "contact",
  defaultKind,
  defaultSubject,
}: {
  variant?: EnquiryVariant;
  defaultKind?: string;
  defaultSubject?: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState("");
  const kinds = KINDS[variant];
  const copy = COPY[variant];


  if (state === "done") {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50 p-7">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-teal-600 text-white">
          <Check width={19} height={19} />
        </span>
        <p className="mt-4 text-[1.1rem] font-semibold text-teal-950">{copy.doneTitle}</p>
        <p className="mt-2 max-w-[50ch] text-[0.9rem] leading-relaxed text-teal-900/80">{copy.doneBody}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/courses" className="text-[0.84rem] font-medium text-teal-800 underline underline-offset-2">
            Browse courses
          </Link>
          <Link href="/" className="text-[0.84rem] font-medium text-teal-800 underline underline-offset-2">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    setErrors({});
    setGlobalError("");

    const payload = {
      kind: String(form.get("kind") ?? kinds[0].value),
      name: form.get("name"),
      email: form.get("email"),
      organisation: form.get("organisation"),
      subject: form.get("subject"),
      message: form.get("message"),
      expertise: form.get("expertise"),
      experience: form.get("experience"),
      portfolio: form.get("portfolio"),
    };

    try {
      // Same-origin only. Enquiry data is personal: it must never be sent to a
      // third-party host from the browser.
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => null);

      if (!res) {
        setGlobalError("Network error. Please check your connection and try again.");
        setState("error");
        return;
      }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.errors) setErrors(data.errors);
        else setGlobalError(data.error ?? "Submission failed. Please try again.");
        setState("error");
        return;
      }
      setState("done");
    } catch {
      setGlobalError("Something went wrong. Please try again.");
      setState("error");
    }
  }

  const isInstructor = variant === "instructor";

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div>
        <h2 className="text-[1.1rem] font-semibold text-ink-950">{copy.title}</h2>
        <p className="mt-1 text-[0.84rem] leading-relaxed text-[#6b6b6b]">{copy.sub}</p>
      </div>

      {kinds.length > 1 ? (
        <Field label="Category" htmlFor="enq-kind" required>
          <Select id="enq-kind" name="kind" defaultValue={defaultKind ?? kinds[0].value}>
            {kinds.map((k) => (
              <option key={k.value} value={k.value}>
                {k.label}
              </option>
            ))}
          </Select>
        </Field>
      ) : (
        <input type="hidden" name="kind" value={kinds[0].value} />
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="enq-name" error={errors.name} required>
          <TextInput id="enq-name" name="name" autoComplete="name" placeholder="Your name" error={errors.name} />
        </Field>
        <Field label="Email" htmlFor="enq-email" error={errors.email} required>
          <TextInput id="enq-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email} />
        </Field>
      </div>

      {(variant === "partnership" || variant === "contact") && (
        <Field
          label="Organisation"
          htmlFor="enq-org"
          error={errors.organisation}
          required={variant === "partnership"}
          hint={variant === "contact" ? "Optional — helpful for institutional questions." : undefined}
        >
          <TextInput id="enq-org" name="organisation" placeholder="College, company or community" error={errors.organisation} />
        </Field>
      )}

      {isInstructor && (
        <>
          <Field label="Area of expertise" htmlFor="enq-expertise" error={errors.expertise} required>
            <TextInput id="enq-expertise" name="expertise" placeholder="e.g. Distributed systems, Go, storage" error={errors.expertise} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Years of experience" htmlFor="enq-exp" hint="Optional.">
              <TextInput id="enq-exp" name="experience" placeholder="e.g. 8 years" />
            </Field>
            <Field label="Portfolio or profile" htmlFor="enq-portfolio" error={errors.portfolio} hint="Full URL.">
              <TextInput id="enq-portfolio" name="portfolio" type="url" placeholder="https://…" error={errors.portfolio} />
            </Field>
          </div>
        </>
      )}

      <Field label="Subject" htmlFor="enq-subject" error={errors.subject} required>
        <TextInput
          id="enq-subject"
          name="subject"
          defaultValue={defaultSubject}
          placeholder={isInstructor ? "What would you like to teach?" : "Brief summary of your enquiry"}
          error={errors.subject}
        />
      </Field>

      <Field
        label={isInstructor ? "Tell us about your teaching interest" : "Message"}
        htmlFor="enq-message"
        error={errors.message}
        required
        hint="At least 20 characters."
      >
        <TextArea
          id="enq-message"
          name="message"
          placeholder={
            isInstructor
              ? "What course would you teach, who is it for, and what would learners be able to do afterwards?"
              : "Give us as much context as you can so we can help on the first reply."
          }
          error={errors.message}
        />
      </Field>

      {globalError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2.5 text-[0.83rem] font-medium text-red-700">
          {globalError}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button type="submit" size="lg" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : copy.cta}
          {state !== "sending" && <ArrowRight width={15} height={15} />}
        </Button>
        <p className="text-[0.74rem] text-[#767676]">
          We use your details only to respond. See the{" "}
          <Link href="/legal/privacy" className="underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
