"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, Search, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const SUBJECTS = [
  { label: "Artificial Intelligence", href: "/courses?subject=Artificial%20Intelligence" },
  { label: "Computer Science", href: "/courses?subject=Computer%20Science" },
  { label: "Data Science", href: "/courses?subject=Data%20Science" },
  { label: "Business", href: "/courses?subject=Business" },
  { label: "Design", href: "/courses?subject=Design" },
  { label: "Healthcare", href: "/courses?subject=Healthcare" },
];

const WAYS = [
  { label: "All courses", href: "/courses" },
  { label: "Subjects", href: "/courses/subjects" },
  { label: "Learning paths", href: "/courses/learning-paths" },
  { label: "Executive education", href: "/executive-education" },
  { label: "Degrees", href: "/degrees" },
];

const POPULAR = [
  { label: "Python", href: "/search?q=Python" },
  { label: "Machine learning", href: "/search?q=Machine" },
  { label: "Web development", href: "/search?q=Web" },
  { label: "Product management", href: "/search?q=Product" },
  { label: "UI/UX design", href: "/search?q=Design" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileLearn, setMobileLearn] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [query, setQuery] = useState("");
  const reduced = useReducedMotion();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLearnOpen(false);
        setMobileOpen(false);
        setMobileSearch(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search");
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white transition-shadow duration-200",
        scrolled
          ? "border-[#e3e0d5] shadow-[0_6px_18px_-14px_rgba(0,38,43,0.45)]"
          : "border-line",
      )}
      onMouseLeave={() => setLearnOpen(false)}
    >
      <div className="shell flex h-[76px] items-center gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="L-ARC home">
          <span className="text-[1.4rem] font-extrabold tracking-[-0.06em] text-ink">
            L-ARC
          </span>
        </Link>

        {/* Learn trigger — edX uses a filled pill here */}
        <div className="hidden md:block">
          <button
            type="button"
            aria-expanded={learnOpen}
            onClick={() => setLearnOpen((v) => !v)}
            onMouseEnter={() => setLearnOpen(true)}
            className="flex h-10 items-center gap-2 rounded-[94px] border-2 border-ink bg-ink px-5 text-[0.95rem] font-medium text-white transition-colors hover:bg-white hover:text-ink"
          >
            Learn
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                learnOpen && "rotate-180",
              )}
            />
          </button>
        </div>

        <Link
          href="/for-business"
          onMouseEnter={() => setLearnOpen(false)}
          className="hidden text-[0.875rem] font-medium text-ink transition-colors hover:text-teal md:block"
        >
          L-ARC for Business
        </Link>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMobileSearch((v) => !v)}
            aria-label="Search"
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-putty-100"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <Link
            href="/sign-in"
            className="hidden px-3 py-2 text-sm font-medium text-ink transition-colors hover:text-teal sm:block"
          >
            Sign in
          </Link>
          <Link href="/register" className="btn btn-red btn-sm ml-1 hidden sm:inline-flex">
            Register
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="ml-1 grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-putty-100 md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Search bar */}
      <AnimatePresence>
        {mobileSearch && (
          <motion.form
            onSubmit={submitSearch}
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line bg-white"
          >
            <div className="shell flex items-center gap-2 py-3">
              <Search className="h-4 w-4 shrink-0 text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What do you want to learn?"
                aria-label="Search courses"
                className="w-full bg-transparent py-1 text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <button type="submit" className="btn btn-ink btn-sm">
                Search
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Learn mega menu */}
      <AnimatePresence>
        {learnOpen && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_24px_50px_-36px_rgba(0,38,43,0.5)] md:block"
          >
            <div className="shell grid grid-cols-12 gap-8 py-8">
              <div className="col-span-3">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink/45">
                  Subjects
                </p>
                <ul className="mt-4 space-y-2.5">
                  {SUBJECTS.map((s) => (
                    <li key={s.label}>
                      <Link
                        href={s.href}
                        onClick={() => setLearnOpen(false)}
                        className="text-sm text-ink transition-colors hover:text-teal hover:underline"
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-3">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink/45">
                  Ways to learn
                </p>
                <ul className="mt-4 space-y-2.5">
                  {WAYS.map((s) => (
                    <li key={s.label}>
                      <Link
                        href={s.href}
                        onClick={() => setLearnOpen(false)}
                        className="text-sm text-ink transition-colors hover:text-teal hover:underline"
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-3">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink/45">
                  Popular
                </p>
                <ul className="mt-4 space-y-2.5">
                  {POPULAR.map((s) => (
                    <li key={s.label}>
                      <Link
                        href={s.href}
                        onClick={() => setLearnOpen(false)}
                        className="text-sm text-ink transition-colors hover:text-teal hover:underline"
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-3">
                <div className="rounded-lg bg-putty-100 p-5">
                  <p className="text-sm font-bold text-ink">
                    Learn by building
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    Every course includes practice in the coding sandbox.
                  </p>
                  <Link
                    href="/courses"
                    onClick={() => setLearnOpen(false)}
                    className="link-arrow mt-4 text-xs"
                  >
                    Explore the platform
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-white md:hidden"
          >
            <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-line px-4">
              <span className="text-xl font-extrabold tracking-[-0.06em] text-ink">
                L-ARC
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-putty-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5">
              <form onSubmit={submitSearch} className="flex items-center border border-ink/40 rounded-lg px-3">
                <Search className="h-4 w-4 text-muted" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What do you want to learn?"
                  className="w-full bg-transparent px-2 py-2.5 text-sm focus:outline-none"
                />
              </form>

              <ul className="mt-5 divide-y divide-line border-y border-line">
                <li>
                  <button
                    type="button"
                    onClick={() => setMobileLearn((v) => !v)}
                    className="flex w-full items-center justify-between py-4 text-base font-semibold text-ink"
                  >
                    Learn
                    <ChevronDown
                      className={cn("h-4 w-4 transition-transform", mobileLearn && "rotate-180")}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileLearn && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        {[...SUBJECTS, ...WAYS].map((s) => (
                          <li key={s.label}>
                            <Link
                              href={s.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-2 pl-3 text-sm text-muted"
                            >
                              {s.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
                {[
                  { label: "L-ARC for Business", href: "/for-business" },
                  { label: "For Students", href: "/for-students" },
                  { label: "Instructors", href: "/for-instructors" },
                  { label: "Events", href: "/events" },
                ].map((n) => (
                  <li key={n.label}>
                    <Link
                      href={n.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-4 text-base font-semibold text-ink"
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid gap-3">
                <Link href="/register" className="btn btn-ink w-full" onClick={() => setMobileOpen(false)}>
                  Register
                </Link>
                <Link
                  href="/sign-in"
                  className="btn btn-outline w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign in
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
