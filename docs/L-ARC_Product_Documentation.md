# L-ARC — Product Documentation

**Document type:** Product definition, current implementation and roadmap
**Version:** 1.0
**Last updated:** 1 December 2026
**Scope:** The L-ARC web product in this repository and the product direction it represents.

---

## 1. Product summary

L-ARC is intended as a **digital learning ecosystem** for three roles — Student, Instructor and Admin — covering online courses, live classes, workshops, hackathons, one-to-one teacher–student communication, tutorials and learning resources, a coding sandbox, programming contests, AI doubt solving, a student community and a mobile learning application.

The public website is an **organizational and marketing surface**. The **mobile application is intended to be the primary learning platform** (NEEDS CONFIRMATION — no mobile codebase exists in this repository).

### 1.1 The most important statement in this document

**Only the marketing website exists today.** There is no course player, no authentication, no database, no payment flow, no instructor tooling, no AI service, no sandbox runtime and no mobile application in this repository. Every learner-facing capability in this document is marked accordingly.

| Layer | State |
|---|---|
| Marketing website (single page) | Implemented |
| Design system | Implemented |
| Course catalogue data | Seed data only (15 fictional courses) |
| Content management | Type definitions only; not wired to storage |
| Authentication, payments, learning platform, mobile app, AI | Not started |

---

## 2. Implemented surface (PROJECT CONFIRMED)

### 2.1 Stack

| Item | Value |
|---|---|
| Framework | Next.js 16.4.6 (App Router) |
| UI runtime | React 19.3.0 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4.3.3 via `@tailwindcss/turbopack`, tokens in `src/app/globals.css` |
| Animation | `framer-motion` 14 |
| Icons | `lucide-react` |
| Fonts | Inter via `next/font/google` |
| Config | `cacheComponents: true`, `partialPrefetching: true`, custom Turbopack CSS rule |
| Scripts | `dev`, `build`, `start`, `lint` |

### 2.2 Routes

| Route | Status | Notes |
|---|---|---|
| `/` | Implemented | Complete homepage, 16 sections |
| `/courses`, `/search`, `/register`, `/sign-in`, `/about`, `/events`, `/blog`, `/features/*`, `/legal/*`, `/for-business`, `/for-students`, `/for-instructors`, `/degrees`, `/executive-education`, `/partnerships`, `/support`, `/testimonials`, `/platform/how-it-works`, `/app-mobile`, `/offers`, `/courses/subjects`, `/courses/learning-paths` | **404** | Linked from the header, hero, footer and CTAs but not built |
| `/courses`, `/courses/[slug]`, `/courses/subjects`, `/courses/learning-paths` | 200 | Catalogue, 15 course detail pages, subject and path directories |
| `/search`, `/register`, `/sign-in`, `/support`, `/about`, `/events`, `/testimonials`, `/blog`, `/app-mobile` | 200 | Public pages |
| `/for-students`, `/for-instructors`, `/for-business`, `/partnerships`, `/degrees`, `/executive-education` | 200 | Audience pages |
| `/features` + five feature detail pages | 200 | Feature pages |
| `/legal/terms`, `/legal/privacy`, `/legal/cookies`, `/legal/accessibility`, `/legal/refund` | 200 | Draft legal pages (entity details pending) |
| `/platform/how-it-works` | 200 | Platform explainer |
| any unmatched route | 404 | Branded `src/app/not-found.tsx` |

### 2.3 Homepage sections (in render order)

| # | Component | Purpose | Real data? |
|---|---|---|---|
| 1 | `AnnouncementBar` | Dismissible announcement strip | Default copy, no offer claim |
| 2 | `Header` | Sticky nav, Learn mega menu, search, Register, mobile drawer | Navigation only |
| 3 | `PromoHero` | Full-bleed image hero, italic 900 H1, two CTAs | Copy is generic |
| 4 | `Hero` | Course explorer: search, 5 subject chips, 3 cards per tab | **Seed data** — 15 neutral default courses, no third-party brands |
| 5 | `Stats` | Four platform pillars (no counters) | Default copy, no numbers |
| 6 | `Testimonials` | Centered empty state until consented stories exist | Default copy, no quotes |
| 7 | `Benefits` | B2B panel + learner/instructor benefit lists | Generic copy |
| 8 | `PlatformIntro` | Five pillars + image + "Learn by doing" card | No rating claim |
| 9 | `LearningCategories` | Six subject tiles with descriptive topic lines | No course counts |
| 10 | `FeaturedServices` | Eight capability cards | Describes intended features |
| 11 | `HowItWorks` | Four-step learner journey | Generic |
| 12 | `AppPreview` | Phone mockup + App Store / Google Play buttons | **Links to store homepages, not an app** |
| 13 | `Events` | Empty calendar state | No invented events |
| 14 | `Resources` | Knowledge-hub coming-soon state | No articles published |
| 15 | `CTA` | Register band | Nav only |
| 16 | `Footer` | Four link columns, newsletter stub, socials, legal links | Newsletter is client-side only; socials are `#`; legal pages 404 |

### 2.4 Content and data model

- `src/lib/content/courses.ts` — `Course` type, 5 subject tabs, 15 courses. Every course is a design placeholder (invented titles, durations, institutions such as "L-ARC Faculty of Computing").
- `src/lib/content/storage.ts` — CMS types (`PageContent`, `SectionContent`, `SEOConfig`, `ContentState`), section ordering and default homepage content. Functions such as `updatePage`, `addSection` and `togglePublish` are empty stubs. There is no persistence layer.
- The legacy `src/pages` directory (search, admin panel, invalid API route) was removed on 2 December 2026. Every route now lives in `src/app`.

### 2.5 Implemented interaction and accessibility behaviour

| Behaviour | Status |
|---|---|
| Mega menu (hover/click, Escape, closes on leave) | Implemented |
| Mobile drawer with scroll lock and Escape | Implemented |
| Search field and submit → `/search?q=` | Implemented (target route 404s) |
| Subject tabs filtering course cards with layout animation | Implemented |
| Testimonial carousel arrows | Implemented |
| Newsletter subscribe | Removed — no backend or list |
| Reduced-motion support | Implemented via `useReducedMotion` |
| Visible focus rings, tablist semantics, aria labels | Implemented |
| Responsive layout | Implemented; only 757px and 1216px verified |

---

## 3. Feature status matrix

`I` = implemented, `P` = planned/positioned only, `—` = not specified.

| Capability | Web | Mobile | Status | Evidence |
|---|---|---|---|---|
| Marketing site | I | — | Implemented | This repository |
| Course catalogue browsing | I (seed) | P | Presentational only | `courses.ts` |
| Course detail page | P | P | Not started | No route |
| Course player / lessons | P | P | Not started | No route |
| Student / Instructor / Admin roles | P | P | Not started | No auth, no RBAC |
| Live classes | P | P | Not started | Marketing card only |
| Workshops | P | P | Not started | Marketing card only |
| Hackathons | P | P | Not started | Marketing card only |
| One-to-one teacher–student messaging | P | P | Not started | No messaging system |
| Tutorials and learning resources | P | P | Not started | `Resources` section only |
| Coding sandbox | P | P | Not started | No execution runtime |
| Programming contests | P | P | Not started | No judging system |
| AI doubt solving | P | P | Not started | No model integration |
| Student community | P | P | Not started | No forum or feed |
| Certificates | P | P | Not started | No assessment or verification |
| Enrolment and payments | P | P | Not started | No checkout |
| Mobile application | P | P | Not started | No mobile codebase |
| Admin CMS | P | — | Types only | `storage.ts` stubs |
| Notifications | P | P | Not started | — |
| Analytics / dashboards | P | — | Not started | — |

**Rule for all public copy:** anything marked `P` may be described as part of the platform vision ("designed to", "built around"), never as something a user can do today.

---

## 4. Roles and permissions (PROPOSED)

No role system is implemented. This is the intended model for design and future build.

| Capability | Student | Instructor | Admin |
|---|---|---|---|
| Browse catalogue | Yes | Yes | Yes |
| Enrol / pay | Yes | — | Yes (manual) |
| Access lessons, sandbox, contests | Own enrolments | Own courses | All |
| Join live classes, workshops, hackathons | Registered events | Host | Manage |
| Message the other party | Assigned instructors | Assigned students | Audit |
| Create and publish courses | — | Yes, with approval | Yes |
| Grade, issue certificates | View only | Yes | Yes |
| Manage users, roles, refunds, content | — | — | Yes |
| View analytics | Own progress | Own course | Platform |

Open design questions: whether instructors are employees, contracted creators or marketplace sellers; whether Admin includes sub-roles (content, support, finance); whether institutions get a fourth role.

---

## 5. Mobile application

| Item | Status |
|---|---|
| Codebase in this repository | NOT AVAILABLE |
| Platform targets | iOS and Android stated in site copy and store buttons |
| Primary-platform claim ("mobile app is the primary learning platform") | NEEDS CONFIRMATION |
| Store listings | NOT AVAILABLE — buttons link to `apps.apple.com` and `play.google.com` root domains |
| Minimum OS stated on site | iOS 14+, Android 8+ (unverified marketing copy) |
| Offline downloads, live-class alerts, mobile sandbox | PROPOSED |

Until a real listing exists, the site must not imply the app is downloadable. Recommended interim treatment is in `L-ARC_Website_Content.md` §12.

---

## 6. AI and technology (PROPOSED)

Intended capabilities: course-aware doubt solving, concept explanation, debugging help, practice generation and instructor assistance (summaries, question drafting).

Required before any AI feature ships:
1. Model provider, hosting and cost model.
2. Prompt and retrieval design grounded in course content.
3. Abuse limits, rate limits and per-user quotas.
4. Data handling: what learner content is sent to the model, retention and consent.
5. Academic-integrity policy (guidance versus answer-giving).
6. Human escalation path to an instructor.
7. Disclosure that responses can be wrong.

No AI provider is integrated. No API key or model configuration exists in this project.

---

## 7. Security, privacy and compliance

| Area | Current state |
|---|---|
| Authentication | Not implemented |
| Authorization / RBAC | Not implemented |
| Data storage | None; no database configured |
| Payment data | Not applicable; no payments |
| Transport security | Deployment-dependent; site not deployed |
| Privacy policy, terms, refund, cookie policy | Linked in footer; **pages 404** |
| Consent / cookie banner | Not implemented |
| Age policy / minors | Not defined |
| Data residency | Not defined |
| Accessibility conformance | Partial implementation, no audit |

**Assessment:** the site cannot lawfully collect accounts, payments or learner data in its current state. Legal pages and a consent approach must exist before enrolment goes live.

### 7.1 Security certifications to verify before claiming

ISO 27001, SOC 2, GDPR/DPDP compliance statements, penetration-test results. None are claimed today; keep it that way until independently verified.

---

## 8. Business model (PROPOSED — NEEDS CONFIRMATION)

No pricing, revenue or payment system exists. Candidate models, for owner decision:

| Model | Description | Considerations |
|---|---|---|
| Per-course purchase | One-time fee per course | Simplest; matches Indian edtech buying behaviour |
| Subscription (learner) | Monthly/annual all-access | Predictable revenue; needs catalogue depth |
| Cohort / bootcamp fee | Fixed-term, instructor-led, higher price | Higher margin; operationally heavy |
| B2B seat licences | Institution or employer buys seats | Longer sales cycle; strongest revenue per deal |
| Certification fee | Assessment plus verifiable credential | Requires assessment integrity |
| Free + paid upgrade | Free lessons, paid certificate or mentorship | Good acquisition; needs conversion design |
| Marketplace commission | Instructor sets price, platform takes a share | Requires payouts, tax handling, quality control |

Not recorded anywhere: prices, discounts, refund window, currency strategy, tax handling, instructor revenue share.

---

## 9. Technical debt and known gaps

| Priority | Item | Impact |
|---|---|---|
| P0 | All internal links except `/` return 404 | Site appears broken to any visitor who clicks |
| P0 | ~~Placeholder statistics, testimonials, events and ratings published as fact~~ — **resolved 1 Dec 2026**: replaced with neutral default copy | Re-add only with verified, dated sources |
| P0 | No legal pages behind footer links | Compliance blocker for accounts/payments |
| P1 | ~~Legacy `src/pages` routes are dead code~~ — **resolved 2 Dec 2026**: directory removed | — |
| P1 | Duplicate `metadata` exports in `layout.tsx` and `page.tsx` | Inconsistent titles/descriptions |
| P1 | Store buttons link to generic app stores | Misleading until an app exists |
| P1 | No real course data model or backend | Blocks every learner feature |
| P2 | Newsletter form does not submit anywhere | Silent data loss expectation |
| P2 | No OG image, sitemap, robots, canonical URLs | Weak sharing and indexing |
| P2 | Mobile breakpoints below 757px unverified | Risk of layout defects on common phones |
| P2 | Unused starter assets in `public/` | Minor bundle/repo noise |

---

## 10. Roadmap (PROPOSED)

| Phase | Scope | Depends on |
|---|---|---|
| 0 — Truth pass | Replace placeholder stats/testimonials/events, fix links or mark "coming soon", add legal pages | Owner confirmation of facts |
| 1 — Catalogue | `/courses`, `/courses/[slug]`, subject pages, real course data | Course content and pricing |
| 2 — Accounts | `/register`, `/sign-in`, student profile, email verification | Legal entity, policies, auth provider |
| 3 — Learning | Enrolment, lesson player, progress, sandbox, assessments, certificates | Content production, code-runner infrastructure |
| 4 — Teaching | Instructor dashboard, live class scheduling, messaging, grading | Instructor onboarding |
| 5 — Community | Contests, hackathons, leaderboards, discussion | Moderation capacity |
| 6 — AI | Course-grounded doubt solving with quotas and escalation | Content corpus, provider, policy |
| 7 — Mobile | React Native or equivalent app, offline downloads, push | Stable web API surface |
| 8 — Business | Payments, B2B seats, analytics, institution portal | Pricing decisions |

Sequencing rationale: truth and compliance first, then catalogue, then accounts, then the learning loop. Mobile last because it should consume a stable API rather than lead it.

---

## 11. Local development

```bash
npm install
npm run dev -- --hostname 127.0.0.1 --port 3000
npm run build
npx tsc --noEmit
```

Verified state at the time of writing: `npx tsc --noEmit` exits 0, `npm run build` exits 0, `/` returns HTTP 200, console is clean. Only `/` resolves; every other internal link 404s.
