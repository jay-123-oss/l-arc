import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import { AdminLoginForm } from "@/components/admin/login-form";
import { LogoMark } from "@/components/site-header";



export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const admin = await currentAdmin();
  if (admin) redirect("/admin/dashboard");

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-sand-50 px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-7 flex flex-col items-center text-center">
          <LogoMark size={38} />
          <h1 className="mt-4 text-[1.3rem] font-semibold tracking-tight text-ink-950">L-ARC CMS</h1>
          <p className="mt-1.5 text-[0.86rem] text-[#6b6b6b]">Sign in to manage website content</p>
        </div>

        <div className="rounded-2xl border border-[#e8e8e5] bg-white p-6 shadow-[0_20px_50px_-35px_rgba(8,38,42,.4)]">
          <AdminLoginForm />
        </div>

        <p className="mt-6 rounded-xl border border-[#f0e0c0] bg-[#fffbf2] px-4 py-3 text-center text-[0.76rem] leading-relaxed text-[#8a6d2f]">
          Demo credentials are printed on the sign-in form. Set ADMIN_EMAIL and ADMIN_PASSWORD
          environment variables to replace them before deploying.
        </p>
      </div>
    </div>
  );
}
