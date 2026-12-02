"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";

const COLUMNS = [
  {
    title: "Learn",
    items: [
      { label: "All courses", href: "/courses" },
      { label: "Subjects", href: "/courses/subjects" },
      { label: "Professional certificates", href: "/courses" },
      { label: "Executive education", href: "/executive-education" },
      { label: "Degrees", href: "/degrees" },
      { label: "Learning paths", href: "/courses/learning-paths" },
    ],
  },
  {
    title: "For learners",
    items: [
      { label: "How it works", href: "/platform/how-it-works" },
      { label: "Student benefits", href: "/for-students" },
      { label: "Mobile app", href: "/app-mobile" },
      { label: "Mentorship", href: "/features/mentorship" },
      { label: "Success stories", href: "/testimonials" },
      { label: "Help centre", href: "/support" },
    ],
  },
  {
    title: "For instructors",
    items: [
      { label: "Become an instructor", href: "/for-instructors" },
      { label: "Course creation", href: "/for-instructors" },
      { label: "Live classes", href: "/features/live-classes" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Events", href: "/events" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About L-ARC", href: "/about" },
      { label: "For business", href: "/for-business" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/about" },
      {
        label: "Contact",
        href: "mailto:jaydeepprajapati30941@gmail.com",
      },
    ],
  },
];

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-ink text-white">
      <div className="shell py-12 lg:py-14">
        <div className="grid gap-10 border-b border-white/15 pb-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="text-[1.5rem] font-extrabold tracking-[-0.06em] text-white">
              L-ARC
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              A digital learning platform for students, instructors and
              organizations — courses, live classes, workshops and hands-on
              practice in one place.
            </p>

            <a
              href="mailto:jaydeepprajapati30941@gmail.com"
              className="mt-4 inline-flex text-sm font-semibold text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              jaydeepprajapati30941@gmail.com
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-bold text-white">{column.title}</h3>
                <ul className="mt-3 space-y-2">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-sm text-white/60 transition-colors hover:text-white hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {year ?? 2026} L-ARC. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {[
              { label: "Terms", href: "/legal/terms" },
              { label: "Privacy", href: "/legal/privacy" },
              { label: "Cookies", href: "/legal/cookies" },
              { label: "Accessibility", href: "/legal/accessibility" },
              { label: "Refunds", href: "/legal/refund" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
