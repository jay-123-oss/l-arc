# L-ARC — public website + CMS

Premium EdTech brand site: product showcase, catalogue, events, content hub, lead
generation, and an admin CMS behind it. The protected learning experience is the
mobile app; this repo deliberately does **not** reimplement it.

## Run

```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm start
```

Node 20+. Built on Next.js 16 (App Router, Turbopack), React 19, TypeScript,
Tailwind v4.

## Admin CMS

`/admin` — sign in with the demo credentials shown on the form:

- `admin@l-arc.example.com`
- `larc-admin-demo`

Override with environment variables before deploying:

```bash
ADMIN_EMAIL=you@domain.com
ADMIN_PASSWORD=a-strong-password
ADMIN_SECRET=long-random-string                # signs the session cookie
NEXT_PUBLIC_SITE_URL=https://your-domain.com   # also controls the Secure cookie flag
```

The session cookie is HMAC-signed (`ADMIN_SECRET`), HTTP-only, same-site, 8 hours,
and marked `Secure` only when `NEXT_PUBLIC_SITE_URL` is https.

## What is where

```
src/app/                 routes (public + admin + api)
  page.tsx               home
  about / platform / features(+9) / students / instructors
  courses(+detail) / events(+detail) / pricing / mobile-app
  knowledge-hub(+detail) / success-stories / partnerships
  security / help / contact / login / legal/[slug] / not-found
  admin/                 login + (cms) group: dashboard, courses, events,
                         articles, instructors, enquiries, pages
  api/                   enquiries, registrations, newsletter, track,
                         auth/login, admin (GET read + POST CRUD)
src/components/          design system, cards, forms, device mockups, admin UI
src/lib/                 types, seed data, in-memory store, auth, validation, site config
src/middleware.ts        CMS gate (cookie presence → 307)
```

## Data layer

CMS state lives in an **in-memory store** (`src/lib/store.ts`): courses, events,
articles, instructors, pages, enquiries, registrations. It is seeded from
`src/lib/seed.ts` and **resets when the server restarts**.

That is the documented demo layer. Swapping in Postgres/Prisma means replacing the
`store()` accessors; API routes and pages already read through that module.

## Public/private split

The website shows catalogue, previews, public events, company information and form
submissions. Protected course videos, lessons, the sandbox, live sessions, contests
and progress live in the mobile app after enrolment. `/login` explains this rather
than pretending to be a learner portal.

## Content rules applied

- No invented statistics, learner counts, placements or testimonials. Dashboard
  numbers are computed from the actual catalogue; success stories are marked
  verified with context, activity and outcome.
- Mobile store buttons appear only when real URLs are configured; otherwise the page
  states the listing is pending.
- Pricing shows configured values, and unavailable plans say so.

## Art direction

Paper-first monochrome: warm off-white ground (`#f6f4ef`), soft ink text
(`#22211d` / `#57564f`), one teal accent (`#0e7772` + `#b9e2dd` on dark).
Space Grotesk for display, Geist for body, Geist Mono for labels. Headlines sit
at ~53px desktop / 31px mobile with 0.94 leading — reference-scale, not billboard.

Custom line-art illustrations (`src/components/illustrations.tsx`) carry the
feature sections: single-weight strokes, no gradients, no stock photography and
no fabricated screenshots.

## Motion system

`src/components/motion/kit.tsx` — FadeIn, Stagger/FadeList, WordsReveal, Marquee,
Counter, Parallax, ScrollProgress. `src/components/motion/steps.tsx` — sticky
scrollytelling driven by scroll progress (not per-element intersection).

Rules: transform/opacity only; every component returns static output under
`prefers-reduced-motion`; animations never gate content visibility.

## Verification performed

- 48 routes return 200; unknown slugs return 404.
- Motion verified in-browser: marquee offsets advance, counters animate
  (6 / 63 / ₹0), scroll progress 0.5 → 0.8, scrollytelling active step 01 → 06.
- Reduced-motion emulation: 0 invisible blocks, all content at opacity 1.
- 1440 / 834 / 390 widths: no horizontal overflow on any checked page; headline
  never exceeds 3 lines on mobile.
- Contrast by token design: body text #22211d on #ffffff (≈15:1), secondary
  #5f5f5f on white (≈6.3:1), white on #14130f (≈16:1), teal-700 on paper (≈6.4:1).
- Forms validated server-side: contact, instructor application, partnership, event
  registration (duplicate/team/deadline rules), newsletter.
- CMS CRUD end-to-end: create → visible publicly → unpublish → 404 → republish →
  edit (persisted and reflected on the public page) → delete → 404.
- Admin auth: unauth API 401, wrong password 401, unauth pages 307 to sign-in,
  forged cookie → "Session expired" with no admin data.
- Mobile 390px: no horizontal overflow on any checked page.
- SEO: per-page metadata, canonical, JSON-LD (Organization, Course, Event, Article,
  FAQ, BreadcrumbList), sitemap.xml (41 URLs), robots.txt disallowing /admin and /api.

## Known limitations

- **404 body renders client-side.** The server returns the correct 404 status and
  the browser renders the 404 page, but the streamed HTML shell is empty when
  `notFound()` is thrown inside a dynamic segment (Next 16.5 quirk). Non-JS
  crawlers get the status but not the body.
- In-memory data resets on restart (see Data layer).
- No payment integration; pricing is descriptive, enrolment happens in the app.
- No media uploads; product visuals are rendered UI mockups, not stock photos.
