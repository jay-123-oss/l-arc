# L-ARC — Website Content

**Document type:** Approved English copy deck for the public website
**Version:** 1.0
**Last updated:** 1 December 2026
**Design constraint:** Copy is written for the existing edX-inspired design system (see `L-ARC_Brand_Identity.md`). Do not change layout, typography or colour to fit copy.

**Application status (1 December 2026):** sections 1, 3, 5–7, 9–16 and 19 are applied in `src/`. Placeholder statistics, invented testimonials, fabricated events, fake store links, the Cyber Monday promo and the simulated newsletter were removed. Course cards now use neutral default titles with no third-party brands. `{{PLACEHOLDER}}` fields remain empty until verified data is supplied.

---

## 0. How to use this deck

- Every section maps 1:1 to a component in `src/app/page.tsx`.
- Copy is **original**. No Lanos website text is reproduced.
- Numbers, names, dates, prices and quotes appear only as `{{PLACEHOLDER}}` and must be filled from verified sources. If a value is not confirmed, **delete the number** rather than invent one.
- `[REMOVE]` marks existing site content that must be deleted before launch because it is unverified or fabricated.

### 0.1 Copy rules

| Rule | Reason |
|---|---|
| No learner counts, course counts, ratings or placement percentages until verified | Current numbers are invented |
| No "guaranteed placement", "100% job", "paid internship" | Not confirmed for L-ARC |
| No "accredited", "recognised by employers", "verified certificate" until an assessment and verification system exists | Unsupported credential claim |
| No employer logos | No permission or relationship |
| No app-store wording implying availability | No published app |
| Say "designed to" for planned features, never present tense | Honesty about product state |

---

## 1. Announcement bar

`[REMOVE]` Current: "Cyber Monday is our biggest sale of the year. Save 30% on select courses and programs through December 1." — there is no sale and no date evidence.

**Replacement (safe, evergreen):**
> New here? Explore the L-ARC learning platform — courses, live classes and hands-on practice in one place. **See how it works**

Link: `/platform/how-it-works`. When there is a real launch or offer, use:
> `{{OFFER_HEADLINE}}` **`{{OFFER_DETAIL}}`** `{{CTA_LABEL}}`

---

## 2. Header and navigation

| Element | Copy |
|---|---|
| Wordmark | L-ARC |
| Primary pill | Learn |
| Secondary link | L-ARC for Business |
| Search placeholder | What do you want to learn? |
| Sign in | Sign in |
| Primary button | Register |
| Mega-menu column 1 | Subjects |
| Mega-menu column 2 | Ways to learn |
| Mega-menu column 3 | Popular |
| Mega-menu promo card | Learn by building · Every course includes practice in the coding sandbox. **Explore the platform** |

When a destination page does not exist yet, link it to `/` or label it "Coming soon" rather than shipping a 404.

---

## 3. Homepage hero (PromoHero)

`[REMOVE]` "Flash sale · Save up to 30% on select courses through December 1" and the current edX-derived hero line.

**Eyebrow:** A digital learning ecosystem for builders

**H1:** Learn the skills. Build the proof.

**Subhead:** L-ARC brings structured courses, live classes and hands-on practice into one place — so you can move from understanding a concept to shipping something real.

**Primary CTA:** Explore courses → `/courses`
**Secondary CTA:** Join for free → `/register`

**Hero image alt text:** A learner working through an online lesson on a laptop in a quiet library

### 3.1 Alternate H1 options (for A/B testing later)

1. Learn deeply. Build visibly.
2. From first lesson to first product.
3. Skills you can prove, not just list.

---

## 4. Course explorer (Hero section)

**H2:** Explore courses
**Link:** Browse the full catalogue
**Search placeholder:** What do you want to learn?
**Search button:** Search

**Subject chips:** Artificial Intelligence · Computer Science · Data Science · Business · Design · Healthcare

**Card template fields:** course title, provider line, course type, duration and level, price. All values come from the verified catalogue in `L-ARC_Product_Documentation.md` §2.4 — the 15 seed courses must be replaced with real offerings.

**Empty state:** No courses match this subject yet. Browse all courses or tell us what you want to learn.

---

## 5. Statistics band

`[REMOVE]` 50K learners, 84% growth, 400+ courses, 4.9/5 rating, "12,000 learner reviews". None are verified.

**H2:** Learning that fits how you actually build skills
**Link:** See what you can study

**Option A — until numbers are verified (recommended):** replace the four counters with four *facts of substance*, no numeric claims:

| Heading | Supporting line |
|---|---|
| Structured paths | Courses organised from fundamentals to portfolio-level work |
| Practice built in | A coding sandbox inside the lesson, not a separate tool |
| Human support | Instructors and mentors you can reach when you are stuck |
| Learning on the move | The same courses and practice on web and mobile |

**Option B — once verified:** keep the counter component and insert `{{VERIFIED_LEARNERS}}`, `{{VERIFIED_COURSES}}`, `{{VERIFIED_INSTRUCTORS}}`, `{{VERIFIED_RATING}}` with a dated source for each.

---

## 6. Testimonials

`[REMOVE]` All five current quotes and names ("Aarav M.", "Priya S.", "Daniel K.", "Tomas R.", "Sofia L.") are placeholders. Publishing invented learner quotes is misrepresentation.

**H2:** What learners say about L-ARC
**Link:** Read learner stories

**Publishing requirements:** written consent, real name or agreed attribution, the course completed, and the date. Until at least three consented quotes exist, replace the section with:

**H2:** Built with learners, in the open
**Body:** We are onboarding our first cohorts now. Learner stories will be published here as they are completed — with permission, and in the learner's own words.
**CTA:** Join the first cohort

### 6.1 Quote card fields (when real)

`{{QUOTE}}` · `{{NAME}}` · `{{COURSE}}` · `{{CITY, COUNTRY}}` · `{{DATE}}`

---

## 7. Audience benefits (dark section)

**H2:** One platform. Three ways to grow.

**Intro:** Whether you are learning, teaching or running a team, L-ARC is designed to keep the work visible — progress, feedback and outcomes in the same place.

### 7.1 For learners

- Self-paced courses with lessons, readings and exercises
- A coding sandbox that runs in the browser
- Live classes, workshops and hackathons
- One-to-one guidance from instructors
- AI-assisted help when a concept will not click
- A community of learners working on the same problems

**CTA:** Start learning free → `/for-students`

### 7.2 For instructors

- Publish courses and structured learning paths
- Schedule live sessions and workshops
- Review submissions and give targeted feedback
- Message learners directly
- See how learners progress through your material

**CTA:** Teach on L-ARC → `/for-instructors`

### 7.3 For organizations

- Cohorted access to courses and certificate programs
- Progress visibility across a team
- Private workshops and hiring-aligned tracks
- A single place for onboarding and upskilling

**CTA:** Talk to our team → `/for-business`

`[REMOVE]` "Reach learners in more than 30 countries", "Unlimited access", and "Verified certificates" until those are true.

---

## 8. Platform introduction

**H2:** More than a course library — a place to practise
**Link:** More about L-ARC

**Pillars:**
1. Courses built around outcomes, not watch time.
2. Practice in the same place you learn, with a browser-based sandbox.
3. Instructors who are reachable, not just recorded.
4. Events that turn knowledge into something you have shipped.
5. Progress you can see, and work you can show.

**Rating card:** `[REMOVE]` "4.9 / 5 average course rating · Across 12,000 learner reviews". Replace with:

> **Learn by doing**
> Every course is designed to end with something you built.

**Image alt text:** A learner taking notes beside a laptop showing an online lesson

---

## 9. Popular topics

**H2:** Popular topics
**Link:** View all subjects

| Topic | Count line |
|---|---|
| Artificial Intelligence | `{{N}} courses` |
| Computer Science | `{{N}} courses` |
| Data Science | `{{N}} courses` |
| Business | `{{N}} courses` |
| Design | `{{N}} courses` |
| Healthcare | `{{N}} courses` |

`[REMOVE]` 120 / 210 / 95 / 150 / 60 / 45 — invented counts.

**Until counts exist,** replace the count line with a descriptive line, for example "Python, ML foundations, applied AI" or "Programming, algorithms, systems" — and show the count only once the catalogue supports it.

---

## 10. Featured services

**H2:** Everything you need to learn and grow
**Link:** Explore all features

| Card | Title | Description |
|---|---|---|
| 1 | Online courses | Self-paced lessons with readings, exercises and checkpoints. |
| 2 | Live classes | Scheduled instructor-led sessions with questions answered in real time. |
| 3 | Coding sandbox | Write, run and share code in the browser — no local setup. |
| 4 | Hackathons and contests | Time-boxed challenges with leaderboards and feedback. |
| 5 | AI doubt assistance | Course-aware help with concepts and debugging, with an instructor fallback. |
| 6 | Mentorship | One-to-one sessions for direction, review and accountability. |
| 7 | Certificates | A record of what you completed and what you built. |
| 8 | Workshops | Practical, project-based sessions led by practitioners. |

**Footnote (recommended):** Features are being released progressively. Check each course page for what is included.

---

## 11. How it works

**H2:** Your learning journey, in four steps
**Link:** See the full journey

| Step | Title | Body |
|---|---|---|
| 01 | Explore | Browse courses by subject, level and goal. You can look around without an account. |
| 02 | Register | Create your account and enrol in the course or path that fits your schedule. |
| 03 | Learn and practise | Work through lessons, join live sessions, write code in the sandbox and ask for help when you need it. |
| 04 | Show your work | Finish the assessments, keep the projects, and carry a record of what you completed. |

---

## 12. Mobile app

**H2:** Learning that travels with you

**Body:** The L-ARC mobile app is being built for the way learning actually happens — in short sessions, between other commitments. Pick up a lesson, review a concept, run a quick exercise.

**Features:**
- Continue where you left off, on any device
- Download lessons for offline study
- Alerts before live classes begin
- Practice in the sandbox from your phone
- Progress and streaks in one view

**CTA until the app is live:**
> **Coming soon on iOS and Android.** Get notified when the app launches. → `{{WAITLIST_LINK}}`

`[REMOVE]` The App Store and Google Play buttons currently link to the store homepages; the "Free to download · iOS 14+ · Android 8+" line is unverified. Re-enable both buttons only with real listing URLs.

**Phone mockup labels:** Welcome back · My learning · Continue learning · Lesson `{{N}}` of `{{N}}` · `{{N}}`% · Learning streak

Use real course titles in the mockup, not "CS50's Introduction to AI with Python", which belongs to another provider.

---

## 13. Events

`[REMOVE]` Global Hackathon 2026 (17 Oct), AI Engineering Bootcamp (5 Nov), Frontend Masters Conference (22 Nov) — invented events with past dates.

**H2:** Upcoming events
**Link:** View all events

**Empty state (use until a real calendar exists):**
> **No events scheduled right now.** Workshops and hackathons are announced to registered learners first. Create a free account to hear about the next one.

**Event card fields:** `{{MONTH}}` `{{DAY}}` · `{{TYPE}}` · `{{TITLE}}` · `{{FORMAT AND DURATION}}` · `{{ONE_LINE_DESCRIPTION}}` · `{{REGISTER_LINK}}`

Types: Workshop · Hackathon · Contest · Live class · Conference.

---

## 14. Resources

**H2:** Resources for learners
**Link:** Visit the knowledge hub

Publish only articles that exist. Suggested first four, matched to the current product story:

| Tag | Title | Description |
|---|---|---|
| Guide | How to learn programming without tutorials forever | A practical path from guided exercises to solving problems on your own. |
| Platform | What a coding sandbox changes about learning | Why running code inside the lesson shortens the gap between reading and doing. |
| Tutorial | Preparing for your first hackathon | How to scope an idea, split the work and ship something in 48 hours. |
| Careers | How to talk about projects in an interview | Turning coursework into evidence of how you think and build. |

Each card needs a real URL before publication. `[REMOVE]` read-time values until the articles exist.

---

## 15. Closing CTA

**H2:** Start with one course. Keep what you build.

**Body:** Create a free account to explore the catalogue, join a live session and see how L-ARC fits the way you learn.

**Primary:** Join for free → `/register`
**Secondary:** Explore courses → `/courses`

---

## 16. Footer

**Description:** L-ARC is a digital learning platform for students, instructors and organizations — courses, live classes, workshops and hands-on practice in one place.

**Newsletter:** Stay updated · placeholder "Your email address" · success message "You're subscribed. Look out for our next email." (Do not ship until the form posts to a real list.)

**Column links:** Keep the information architecture, but only link pages that exist. Suggested temporary handling: group unbuilt destinations under "Coming soon" with plain text instead of links.

**Legal row:** Terms · Privacy · Cookies · Accessibility · Refunds. These pages are mandatory before accounts or payments launch.

**Copyright:** © `{{YEAR}}` L-ARC. All rights reserved.

**Socials:** Only add accounts that exist. Remove the LinkedIn / YouTube / Instagram / X chips while they point at `#`.

---

## 17. FAQ (new page — recommended)

| Question | Answer |
|---|---|
| What is L-ARC? | L-ARC is a digital learning platform that combines structured courses with live teaching, hands-on practice and instructor support. |
| Who is it for? | Students, early-career professionals and career switchers building technology and business skills, plus instructors and organizations. |
| Do I need prior experience? | No. Courses state their level, and beginner tracks start from fundamentals. |
| How do courses work? | Each course combines lessons, exercises and practice. Live sessions and mentorship are included where the course page says so. |
| Will I get a certificate? | Courses that include assessment issue a record of completion. Check the individual course page for what is included. |
| Can I learn on my phone? | The platform is designed to work on mobile web, with a dedicated mobile app in development. |
| How much does it cost? | `{{PRICING_ANSWER}}` |
| What is the refund policy? | `{{REFUND_ANSWER}}` |
| Can my organization buy seats? | Yes — talk to our team about cohorted access and private workshops. |
| How do I teach on L-ARC? | Apply through the instructor page; courses are reviewed before publication. |

---

## 18. Contact section

**Heading:** Talk to us

**Body:** Questions about a course, a cohort for your team, or teaching on L-ARC — send a message and we will respond.

**Fields:** Name · Email · Phone (optional) · What do you want to learn or build? · Message

**Submit:** Send message

**Details:** `{{OFFICIAL_EMAIL}}` · `{{OFFICIAL_PHONE}}` · `{{OFFICIAL_ADDRESS}}` · `{{SUPPORT_HOURS}}`

**Do not** copy Lanos's address, email or phone into L-ARC without written confirmation.

---

## 19. Metadata

**Title:** L-ARC | Learn the skills. Build the proof.
**Description:** L-ARC is a digital learning platform combining structured courses, live classes, hands-on practice and instructor support for students, instructors and organizations.
**OG title:** L-ARC — a digital learning ecosystem
**OG description:** Courses, live classes, workshops and a coding sandbox in one place. Learn deeply, build visibly.
**Keywords:** L-ARC, online learning, coding courses, live classes, coding sandbox, mentorship, AI doubt solving

`[REMOVE]` "degrees", "MicroMasters", "executive education" and "professional certificates" from metadata and navigation until those products exist. They are edX-specific product names with no L-ARC equivalent.
