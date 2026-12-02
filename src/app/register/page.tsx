import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { AuthForm } from "@/components/forms/auth-form";

export const metadata: Metadata = {
  title: "Create a free account | L-ARC",
  description: "Register for an L-ARC account to explore courses, live classes and practice.",
};

const POINTS = [
  "Explore every course in the catalogue",
  "Join live classes and workshops when they are scheduled",
  "Keep project work and a record of what you completed",
  "Get announcements before public enrolment opens",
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
            Create a free account
          </h1>
          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink/80">
            One account covers courses, practice, live sessions and mentorship.
            Registration is free; individual programmes are priced separately
            when they open.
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
            Already registered?{" "}
            <Link href="/sign-in" className="font-semibold text-teal hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        <div>
          <AuthForm mode="register" />
        </div>
      </div>
    </SiteShell>
  );
}
