"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export function LogoMark({ light = false, size }: { light?: boolean; size?: number }) {
  const height = size ?? 26;
  return (
    <span
      className="larc-logo-svg"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        lineHeight: 1,
      }}
    >
      <img
        src="/media/larc-logo.png"
        alt="L-ARC emblem"
        style={{
          height: `${height}px`,
          width: "auto",
          objectFit: "contain",
          filter: light ? "invert(1) brightness(1.1)" : "none",
          mixBlendMode: light ? "screen" : "multiply",
        }}
      />
      <span
        style={{
          fontFamily: "Aime, Georgia, serif",
          fontSize: `${Math.round(height * 0.72)}px`,
          letterSpacing: "0.08em",
          color: light ? "#f2efe9" : "#242424",
          fontWeight: 400,
        }}
      >
        L-ARC
      </span>
    </span>
  );
}

const EXPLORE_GROUPS = [
  {
    heading: "Education & Courses",
    items: [
      { label: "All Courses", desc: "Structured tracks with outcomes", href: "/courses" },
      { label: "Practical Sandbox", desc: "Run code directly inside lessons", href: "/features/practical-sandbox" },
      { label: "Live Classes", desc: "Scheduled sessions with instructors", href: "/features/live-classes" },
      { label: "AI Doubt Solving", desc: "Instant course-grounded help", href: "/features/ai-doubt-solving" },
      { label: "Knowledge Hub", desc: "Engineering guides & deep dives", href: "/knowledge-hub" },
    ],
  },
  {
    heading: "Career & Training",
    items: [
      { label: "Skill Training", desc: "Industry-ready engineering paths", href: "/platform" },
      { label: "Placement Prep", desc: "Timed coding contests & editorials", href: "/features/coding-contests" },
      { label: "Fellowships", desc: "Cohort-based research & fellowships", href: "/partnerships" },
      { label: "Internships", desc: "Student pathways & portfolio proof", href: "/students" },
      { label: "1-on-1 Mentorship", desc: "Direct guidance from practitioners", href: "/features/one-to-one-interaction" },
    ],
  },
  {
    heading: "Workshops & Events",
    items: [
      { label: "Workshops", desc: "Focused single-topic sessions", href: "/features/workshops" },
      { label: "Hackathons", desc: "Team-based building events", href: "/features/hackathons" },
      { label: "Events Calendar", desc: "Upcoming live sessions & contests", href: "/events" },
      { label: "Learning Community", desc: "Searchable peer discussions", href: "/features/learning-community" },
      { label: "Success Stories", desc: "Verified learner outcomes", href: "/success-stories" },
    ],
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setExploreOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin") || pathname === "/login") {
    return null;
  }

  return (
    <header className="larc-navbar-wrap">
      <nav className="larc-navbar" aria-label="Primary navigation">
        {/* Left: Project Name + Logo */}
        <Link href="/" className="larc-brand" aria-label={site.name}>
          <LogoMark size={28} />
        </Link>

        {/* Center: Primary Navigation Links + Explore Hover Mega-Menu */}
        <div className="larc-nav-links">
          <div
            className="larc-explore-trigger"
            onMouseEnter={() => setExploreOpen(true)}
            onMouseLeave={() => setExploreOpen(false)}
          >
            <button
              type="button"
              className={`larc-nav-item larc-explore-btn ${exploreOpen ? "is-active" : ""}`}
              aria-expanded={exploreOpen}
              onClick={() => setExploreOpen((v) => !v)}
            >
              <span>Explore</span>
              <svg
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                style={{
                  transform: exploreOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.25s ease",
                }}
                aria-hidden="true"
              >
                <path d="M2.5 4.5L6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className={`larc-mega-menu ${exploreOpen ? "is-open" : ""}`}>
              <div className="larc-mega-grid">
                {EXPLORE_GROUPS.map((group) => (
                  <div key={group.heading} className="larc-mega-col">
                    <div className="larc-mega-heading">{group.heading}</div>
                    <div className="larc-mega-list">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="larc-mega-link"
                          onClick={() => setExploreOpen(false)}
                        >
                          <span className="larc-mega-title">
                            <span>{item.label}</span>
                            <span style={{ opacity: 0.45, fontSize: "12px" }}>→</span>
                          </span>
                          <span className="larc-mega-desc">{item.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="larc-mega-footer">
                <span>Courses, Fellowships, Placements, Internships &amp; Workshops</span>
                <Link
                  href="/courses"
                  className="larc-mega-cta"
                  onClick={() => setExploreOpen(false)}
                >
                  Browse Full Catalogue →
                </Link>
              </div>
            </div>
          </div>

          <Link href="/courses" className="larc-nav-item">
            Courses
          </Link>
          <Link href="/events" className="larc-nav-item">
            Workshops &amp; Events
          </Link>
          <Link href="/mobile-app" className="larc-nav-item">
            Mobile App
          </Link>
        </div>

        {/* Right: Login & Sign Up */}
        <div className="larc-nav-actions">
          <Link href="/login" className="larc-login-link">
            Login
          </Link>
          <Link href="/login?mode=signup" className="larc-signup-btn">
            Sign Up
          </Link>

          <button
            type="button"
            className="larc-mobile-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            <div className="hamburger_dots">
              <div className="dot" />
              <div className="dot" />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`menu_box_open ${mobileOpen ? "is-open" : ""}`} aria-hidden={!mobileOpen}>
        <div className="wrapper_menu">
          <Link href="/" className="line_menu w-inline-block" onClick={() => setMobileOpen(false)}>
            <div className="number_menu"><div>1.</div></div>
            <div className="menu_link"><div>Home</div></div>
          </Link>
          <Link href="/courses" className="line_menu w-inline-block" onClick={() => setMobileOpen(false)}>
            <div className="number_menu"><div>2.</div></div>
            <div className="menu_link"><div>Courses &amp; Training</div></div>
          </Link>
          <Link href="/events" className="line_menu w-inline-block" onClick={() => setMobileOpen(false)}>
            <div className="number_menu"><div>3.</div></div>
            <div className="menu_link"><div>Workshops &amp; Placements</div></div>
          </Link>
          <Link href="/partnerships" className="line_menu w-inline-block" onClick={() => setMobileOpen(false)}>
            <div className="number_menu"><div>4.</div></div>
            <div className="menu_link"><div>Fellowships &amp; Internships</div></div>
          </Link>
          <Link href="/mobile-app" className="line_menu w-inline-block" onClick={() => setMobileOpen(false)}>
            <div className="number_menu"><div>5.</div></div>
            <div className="menu_link"><div>Mobile App</div></div>
          </Link>
          <Link href="/login" className="line_menu w-inline-block" onClick={() => setMobileOpen(false)}>
            <div className="number_menu"><div>6.</div></div>
            <div className="menu_link"><div>Login / Sign Up</div></div>
          </Link>
        </div>
      </div>
    </header>
  );
}
