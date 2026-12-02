import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { AuthForm } from "@/components/forms/auth-form";

export const metadata: Metadata = {
  title: "Sign in | L-ARC",
  description: "Sign in to your L-ARC account.",
};

export default function SignInPage() {
  return (
    <SiteShell>
      <div className="shell grid gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-teal">
            Sign in
          </p>
          <h1 className="display mt-3 max-w-[18ch] text-ink">
            Welcome back
          </h1>
          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink/80">
            Pick up where you left off: courses, exercises, live sessions and the
            projects you have built.
          </p>

          <p className="mt-6 text-sm text-muted">
            New to L-ARC?{" "}
            <Link href="/register" className="font-semibold text-teal hover:underline">
              Register your interest
            </Link>
          </p>

          <p className="mt-6 max-w-[46ch] rounded-lg border border-line bg-putty-50 p-4 text-xs leading-relaxed text-muted">
            Accounts are not live yet. This form validates your details but does
            not sign anyone in, and no credentials are stored.
          </p>
        </div>

        <div>
          <AuthForm mode="sign-in" />
        </div>
      </div>
    </SiteShell>
  );
}
