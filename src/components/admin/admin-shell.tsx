"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { LogoMark } from "@/components/site-header";
import { Dashboard, Layers, Book, Calendar, Inbox, ArrowUpRight, Logout, Menu, X, Users } from "@/components/icons";

const items = [
  { href: "/admin/dashboard", label: "Dashboard", icon: Dashboard },
  { href: "/admin/courses", label: "Courses", icon: Book },
  { href: "/admin/events", label: "Events", icon: Calendar },
  { href: "/admin/articles", label: "Articles", icon: Layers },
  { href: "/admin/instructors", label: "Instructors", icon: Users },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/pages", label: "Pages", icon: Layers },
];

export function AdminShell({ children, email }: { children: ReactNode; email: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/auth/login", { method: "DELETE" });
    router.replace("/admin");
    router.refresh();
  }

  const nav = (
    <nav className="space-y-0.5">
      {items.map((it) => {
        const Icon = it.icon;
        const active = pathname === it.href || pathname.startsWith(it.href + "/");
        return (
          <Link
            key={it.href}
            href={it.href}
            onClick={() => setOpen(false)}
            className={[
              "flex items-center gap-2.5 rounded-lg px-3 py-2 text-[0.86rem] transition-colors",
              active ? "bg-white/10 font-medium text-white" : "text-white/60 hover:bg-white/5 hover:text-white",
            ].join(" ")}
            aria-current={active ? "page" : undefined}
          >
            <Icon width={15} height={15} />
            {it.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-sand-50">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-56 flex-col bg-ink-950 px-3 py-4 lg:flex">
        <Link href="/admin/dashboard" className="mb-6 flex items-center gap-2 px-2">
          <LogoMark size={26} light />
          <span className="text-[0.92rem] font-semibold text-white">L-ARC CMS</span>
        </Link>
        {nav}
        <div className="mt-auto space-y-2 border-t border-white/10 pt-4">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-[0.8rem] text-white/50 transition-colors hover:text-white"
          >
            <ArrowUpRight width={13} height={13} />
            View website
          </Link>
          <p className="truncate px-3 text-[0.7rem] text-white/50">{email}</p>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[0.8rem] text-white/50 transition-colors hover:bg-white/5 hover:text-white"
          >
            <Logout width={13} height={13} />
            Sign out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-[#e8e8e5] bg-white px-4 lg:hidden">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <LogoMark size={24} />
          <span className="text-[0.88rem] font-semibold text-ink-950">L-ARC CMS</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open admin menu"
          className="grid h-9 w-9 place-items-center rounded-full text-ink-900 hover:bg-sand-100"
        >
          <Menu width={19} height={19} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink-950/50" onClick={() => setOpen(false)} aria-hidden />
          <div className="absolute inset-y-0 left-0 flex w-64 flex-col bg-ink-950 px-3 py-4">
            <div className="mb-5 flex items-center justify-between px-2">
              <span className="text-[0.9rem] font-semibold text-white">L-ARC CMS</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="text-white/60">
                <X width={18} height={18} />
              </button>
            </div>
            {nav}
            <button
              type="button"
              onClick={logout}
              className="mt-auto flex items-center gap-2 rounded-lg px-3 py-2 text-[0.8rem] text-white/60"
            >
              <Logout width={13} height={13} />
              Sign out
            </button>
          </div>
        </div>
      )}

      <main className="lg:pl-56">
        <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-9">{children}</div>
      </main>
    </div>
  );
}
