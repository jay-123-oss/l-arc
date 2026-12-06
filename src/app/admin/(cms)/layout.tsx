import type { Metadata } from "next";
import { currentAdmin } from "@/lib/auth";
import { AdminShell } from "@/components/admin/admin-shell";
import { SessionExpired } from "@/components/admin/session-expired";


export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

/**
 * Verifies the session cryptographically. Middleware has already rejected
 * visitors with no cookie, so this branch is reached only by a forged or
 * expired token — rendered as a re-auth prompt rather than a thrown redirect,
 * which under Cache Components would surface as an error shell.
 */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await currentAdmin();
  if (!admin) return <SessionExpired />;
  return <AdminShell email={admin.email}>{children}</AdminShell>;
}
