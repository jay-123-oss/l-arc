"use client";

import { useState } from "react";
import { ArrowRight, Check } from "./icons";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setState("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setState("done");
      setEmail("");
      setMessage("You're on the list. Check your inbox for confirmation.");
    } catch {
      setState("error");
      setMessage("Network error. Please try again.");
    }
  }

  if (state === "done") {
    return (
      <p className="flex items-center gap-2 rounded-xl border border-teal-400/30 bg-teal-400/10 px-3.5 py-3 text-[0.85rem] text-teal-200">
        <Check width={16} height={16} />
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1 pl-4 transition-colors focus-within:border-teal-400/60">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="h-9 min-w-0 flex-1 bg-transparent text-[0.86rem] text-white outline-none placeholder:text-white/55"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-400 text-ink-950 transition-colors hover:bg-teal-300 disabled:opacity-50"
          aria-label="Subscribe"
        >
          <ArrowRight width={15} height={15} />
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="text-[0.78rem] text-red-300">
          {message}
        </p>
      )}
      <p className="text-[0.72rem] leading-relaxed text-white/50">
        Occasional updates only. Unsubscribe any time.
      </p>
    </form>
  );
}
