# L-ARC — Source References

**Document type:** Source register and verification log
**Version:** 1.0
**Last updated:** 1 December 2026
**Research date:** 1 December 2026

---

## 1. Source inventory

| ID | Source | URL | Type | Retrieved |
|---|---|---|---|---|
| S1 | Lanos homepage | https://www.lanositsolutions.com/ | Official website | 1 Dec 2026 |
| S2 | Lanos EdTech division | https://www.lanositsolutions.com/edtech | Official website | 1 Dec 2026 |
| S3 | Lanos course catalogue | https://www.lanositsolutions.com/edtech/courses | Official website | 1 Dec 2026 |
| S4 | Lanos IT Solutions division | https://www.lanositsolutions.com/solutions | Official website | 1 Dec 2026 |
| S5 | Lanos R&D division | https://www.lanositsolutions.com/research | Official website | Attempted 1 Dec 2026 — returned non-text/encoded content |
| S6 | Lanos About page | https://www.lanositsolutions.com/about | Official website | Attempted — HTTP 404 |
| S7 | Lanos `/rd` alias | https://www.lanositsolutions.com/rd | Official website | Attempted — HTTP 404 |
| S8 | L-ARC repository `src/app/*` | local | Project source | 1 Dec 2026 |
| S9 | L-ARC repository `src/components/**` | local | Project source | 1 Dec 2026 |
| S10 | L-ARC repository `src/lib/content/*` | local | Project source | 1 Dec 2026 |
| S11 | L-ARC repository `src/app/globals.css` | local | Project source | 1 Dec 2026 |

---

## 2. Claim register

Every factual statement used in the L-ARC documents is listed with its source and status.

### 2.1 Organization identity

| # | Information | Source | Type | Status |
|---|---|---|---|---|
| 1 | Company trades as "Lanos IT Solutions" | S1 | Official | VERIFIED |
| 2 | Describes itself as "EdTech, Software Systems & Research" | S1 | Official | VERIFIED |
| 3 | Located in Sagar, Madhya Pradesh, India 470004 | S1 | Official | VERIFIED |
| 4 | Contact email `contact@lanositsolutions.com` | S1 | Official | VERIFIED |
| 5 | Secondary email `hello@lanos.in` | S4 | Official | VERIFIED |
| 6 | Street address "10th Battalion Road, Makronia, Sagar M.P." appears in course copy | S2 | Official | VERIFIED (copy only) |
| 7 | Legal form "Lanos IT Solutions Pvt. Ltd." appears in course copy | S2 | Official | VERIFIED (copy only; no registration proof) |
| 8 | CIN, GSTIN, incorporation date, founders | — | — | NOT AVAILABLE |
| 9 | Mission / vision / values as published statements | S1, S2, S4 | Official | NOT AVAILABLE (no formal statements exist) |
| 10 | Official social accounts | S1 | Official | NOT AVAILABLE (links point to bare domains) |

### 2.2 Divisions and services

| # | Information | Source | Type | Status |
|---|---|---|---|---|
| 11 | Three divisions: EdTech, IT Solutions, R&D | S1 | Official | VERIFIED |
| 12 | IT stack: Spring Boot microservices, React/Next.js, AWS, Docker, Kubernetes, MySQL, OpenAI | S4 | Official | VERIFIED |
| 13 | R&D areas: AI, BCI/EEG, operating systems, IoT and drone systems | S1 | Official | VERIFIED |
| 14 | "10+ Active Products", "99.9% Uptime SLA", "3× Faster Delivery" | S4 | Marketing claim | VERIFIED AS CLAIM (not audited) |
| 15 | "40+ companies" referral network, "100% placement", "guaranteed paid internships" | S1, S2 | Marketing claim | VERIFIED AS CLAIM (not audited) |
| 16 | "₹1Cr+ turnover" startup support track | S2 | Marketing claim | VERIFIED AS CLAIM |
| 17 | "8+ Tech Tracks", "7 Career Steps", "3 Outcome Paths" | S2 | Marketing claim | VERIFIED AS CLAIM |
| 18 | Employer names TCS, Tech Mahindra, Infosys, Wipro, Cisco, Cognizant, Rockton | S1 | Marketing claim | VERIFIED AS CLAIM (no permission evidence) |
| 19 | Learner and client testimonials | S1, S2 | Marketing claim | VERIFIED AS CLAIM (not independently verified) |

### 2.3 Courses

| # | Information | Source | Type | Status |
|---|---|---|---|---|
| 20 | Four tracks: Fast Track (5), Modern Frameworks (3), Full Stack (2), Placement Support (1) | S3 | Official | VERIFIED |
| 21 | Ten named courses with listed prices | S2, S3 | Official | VERIFIED |
| 22 | Delivery described as offline + online, centred on Sagar (M.P.) | S2 | Official | VERIFIED |
| 23 | Offline internship opportunity at Lanos after full-stack courses | S2 | Marketing claim | VERIFIED AS CLAIM |

### 2.4 L-ARC product

| # | Information | Source | Type | Status |
|---|---|---|---|---|
| 24 | Next.js 16.4.6, React 19, TypeScript 5, Tailwind 4 | S8 (package.json) | Project | PROJECT CONFIRMED |
| 25 | 16 homepage sections exist | S8, S9 | Project | PROJECT CONFIRMED |
| 26 | Only `/` resolves; all other internal links 404 | S8, runtime check | Project | PROJECT CONFIRMED |
| 27 | 15 seed courses with invented titles | S10 (`courses.ts`) | Project | PROJECT CONFIRMED |
| 28 | Stats, testimonials, events, ratings are placeholders | S9 | Project | PROJECT CONFIRMED |
| 29 | CMS types exist but persistence is stubbed | S10 (`storage.ts`) | Project | PROJECT CONFIRMED |
| 30 | Legacy `src/pages` routes are dead code | S8 | Project | PROJECT CONFIRMED |
| 31 | Design tokens: ink #00262B, teal #00698F, cyan #04C5E7, brand #D64000, putty #F9F8F6/#F3F1ED/#E3E0D5 | S11 | Project | PROJECT CONFIRMED |
| 32 | Inter font; 94px pill radius; 12px card radius; 56px italic 900 hero | S11, S9 | Project | PROJECT CONFIRMED |

### 2.5 Proposed content (explicitly not factual)

| # | Information | Status |
|---|---|---|
| 33 | Target audiences and their needs | PROPOSED |
| 34 | Revenue model options | PROPOSED |
| 35 | Role and permission matrix | PROPOSED |
| 36 | Roadmap phases | PROPOSED |
| 37 | AI capability scope | PROPOSED |
| 38 | Tagline "Learn the skills. Build the proof." | PROPOSED |
| 39 | All website copy in `L-ARC_Website_Content.md` | PROPOSED ORIGINAL COPY |

---

## 3. Research limitations

| Limitation | Impact |
|---|---|
| `/about` returns 404; `/rd` returns 404 | No founder, history, mission, vision, team or company milestone data could be verified. |
| `/research` returned encoded/non-text content on retrieval | R&D information is taken from the homepage summary only; no project, publication or lab detail confirmed. |
| `/contact` not fetched as a page; contact data taken from homepage footer | Email and address are verified; phone number and support hours remain unknown. |
| Social links point to bare domains | No official accounts could be identified. |
| No legal or registration lookup was performed | Any company registration claim remains unverified by design; this register records only what the website states. |
| No independent verification of marketing claims | All Lanos statistics, placement claims, testimonials and employer logos are recorded as claims, not facts. |
| L-ARC has no documentation in the repository | Product scope is derived from the marketing site and the stated product direction; every unbuilt capability is marked planned. |
| No mobile codebase, API, database or auth in the repository | Mobile app and platform capabilities cannot be described as implemented. |

---

## 4. Cross-document consistency rules applied

1. **Lanos facts carry a Lanos label.** No Lanos statistic, testimonial, employer name, price or registration detail appears as an L-ARC fact.
2. **Implemented versus planned is explicit everywhere.** The product documentation marks each capability `I` (implemented) or `P` (planned); website copy says "designed to" for planned features.
3. **Placeholders are labelled as placeholders.** Any invented number, quote or event is marked `[REMOVE]` in the copy deck and listed in gaps Q14.
4. **One status vocabulary.** VERIFIED / PROJECT CONFIRMED / PROPOSED / NEEDS CONFIRMATION / NOT AVAILABLE, used identically in all six documents.
5. **No claim without owner, source and date.** Claims policy is stated in the Brand Identity §6.4.

---

## 5. Maintenance

- Re-verify S1–S4 when Lanos publishes new pages (About, R&D, Contact, pricing).
- Add a row to §2 for every new factual claim published on the L-ARC site, with its source and date.
- Review this register before each launch milestone and whenever pricing, placement or certification language changes.
- If the L-ARC / Lanos relationship is confirmed, update Company Profile §4 and re-audit every Lanos claim before reuse.
