import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { AuthForm } from "@/components/forms/auth-form";

export const metadata: Metadata = {
  title: "Register your interest | L-ARC",
  description:
    "Register your interest in L-ARC courses and we will tell you when enrolment opens.",
};

const POINTS = [
  "Be told when enrolment opens for the first cohorts",
  "Hear about live classes and workshops before they are public",
  "Get updates on the course catalogue and the mobile app",
  "No payment and no password — an account comes later",
];

export default function RegisterPage() {
  return (
    <SiteShell>
      <div className="shell grid gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-teal">
            Register
          </p>
          <h1 className="display mt-3 max-w-[18ch] text-ink">
            Register your interest
          </h1>
          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink/80">
            Accounts are not open yet. Leave your name and email and we will write
            when enrolment starts — one account will then cover courses, practice,
            live sessions and mentorship.
          </p>

          <ul className="mt-6 space-y-2.5">
            {POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink/80"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {point}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm text-muted">
            Already registered for updates?{" "}
            <Link href="/sign-in" className="font-semibold text-teal hover:underline">
              Sign in
            </Link>{" "}
            opens when accounts do.
          </p>
        </div>

        <div>
          <AuthForm mode="register" />
        </div>
      </div>
    </SiteShell>
  );
}
