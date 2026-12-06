"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname === "/login") {
    return null;
  }

  return (
    <div className="footer">
      <div className="wrapper_footer">
        <div className="menus">
          <div className="left_app">
            <div className="footer_app">
              Take your practice
              <br />
              with you
            </div>
            <Link href="/mobile-app" className="app_download w-inline-block">
              <div className="ios_icon">
                <svg viewBox="0 0 24 24" fill="currentColor" className="image" aria-hidden="true">
                  <path d="M16.5 3.5h-9A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V6a2.5 2.5 0 0 0-2.5-2.5Zm-3.2 14.3h-2.6a.6.6 0 0 1 0-1.2h2.6a.6.6 0 0 1 0 1.2Z" />
                </svg>
              </div>
              <div className="txt_app">
                <div className="dw_txt">Explore the</div>
                <div className="app_store_txt">L-ARC App</div>
              </div>
            </Link>
          </div>

          <div className="right_footer">
            <div className="menu_box_f">
              <div className="title_footer">Navigate</div>
              <div className="f_list_links">
                <Link href="/" className="f_link w-inline-block">
                  <div>Home</div>
                </Link>
                <Link href="/courses" className="f_link w-inline-block">
                  <div>Courses</div>
                </Link>
                <Link href="/platform" className="f_link w-inline-block">
                  <div>Platform</div>
                </Link>
                <Link href="/events" className="f_link w-inline-block">
                  <div>Events</div>
                </Link>
                <Link href="/knowledge-hub" className="f_link w-inline-block">
                  <div>Knowledge Hub</div>
                </Link>
                <Link href="/about" className="f_link w-inline-block">
                  <div>About</div>
                </Link>
                <Link href="/help" className="f_link w-inline-block">
                  <div>FAQ</div>
                </Link>
                <Link href="/contact" className="f_link w-inline-block">
                  <div>Contact</div>
                </Link>
              </div>
            </div>

            <div className="menu_box_f">
              <div className="title_footer">Links</div>
              <div className="f_list_links">
                <Link href="/students" className="f_link w-inline-block">
                  <div>For Students</div>
                </Link>
                <Link href="/instructors" className="f_link w-inline-block">
                  <div>For Instructors</div>
                </Link>
                <Link href="/fellowship" className="f_link w-inline-block">
                  <div>Fellowships</div>
                </Link>
                <Link href="/partnerships" className="f_link w-inline-block">
                  <div>Partnerships</div>
                </Link>
                <Link href="/pricing" className="f_link w-inline-block">
                  <div>Pricing</div>
                </Link>
              </div>
            </div>

            <div className="menu_box_f">
              <div className="social_links">
                <Link href="/mobile-app" className="social_circle w-inline-block" aria-label="Mobile App">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#242424" strokeWidth="1.5" className="image">
                    <rect x="6" y="2" width="12" height="20" rx="2.5" />
                    <line x1="10" y1="18" x2="14" y2="18" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="last_line">
          <div className="f_link">
            <span>{new Date().getFullYear()}</span> © {site.legalName}
          </div>
          <div className="right_last">
            <div className="pp_links">
              <Link href="/security" className="f_link w-inline-block">
                <div>Security &amp; Trust</div>
              </Link>
              <Link href="/legal/privacy" className="f_link w-inline-block">
                <div>Privacy Policy</div>
              </Link>
            </div>
            <div className="f_link credits">
              Built for{" "}
              <Link href="/about" className="spec_f_link">
                L-ARC Ecosystem
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
