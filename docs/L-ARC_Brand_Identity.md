# L-ARC — Brand Identity

**Document type:** Brand system, voice and usage rules
**Version:** 1.0
**Last updated:** 1 December 2026
**Source of truth:** `src/app/globals.css` (implemented tokens) and the components in `src/components/`.

---

## 1. Brand status

| Asset | State |
|---|---|
| Name | L-ARC (PROJECT CONFIRMED) |
| Name meaning / expansion | NEEDS CONFIRMATION |
| Wordmark | Text-only: `L-ARC` in Inter ExtraBold, tight tracking (`tracking-[-0.06em]`) |
| Symbol / icon mark | NOT AVAILABLE |
| Favicon and app icons | NOT AVAILABLE — `public/` contains only Next.js starter SVGs |
| Brand guidelines document | This document |
| Tagline | PROPOSED: "Learn the skills. Build the proof." |
| Colour system | Implemented |
| Typography | Implemented (Inter) |
| Photography | Two AI-generated placeholders (`learner.jpg`, `team.jpg`) |

The brand is currently a **typographic identity on an edX-derived design system**. That is acceptable for launch, but it is not yet a distinctive brand: a symbol, favicon and original photography are the three highest-value additions.

---

## 2. Name and naming rules

- Always written **L-ARC**, uppercase, with a hyphen. Not "LARC", "L Arc" or "l-arc".
- In running text, "L-ARC" is a singular product name: "L-ARC is…", not "L-ARC are…".
- Do not append descriptors to the wordmark ("L-ARC Learning", "L-ARC EdTech") without confirmation.
- Feature names are lowercase in prose ("the coding sandbox"), title case in navigation.
- The relationship to Lanos IT Solutions must not be implied in the wordmark, lockup or footer until confirmed.

---

## 3. Colour system (implemented)

### 3.1 Core palette

| Token | Hex | Role |
|---|---|---|
| `ink` | `#00262B` | Primary text, dark sections, filled buttons |
| `ink-2` | `#00343B` | Secondary dark surface |
| `ink-3` | `#00525C` | Dark accent, gradients |
| `teal` | `#00698F` | Links, hover states |
| `teal-dark` | `#00506D` | Link hover |
| `cyan` | `#04C5E7` | Announcement bar, selection, highlights |
| `brand` | `#D64000` | Primary CTA (Register, Join for free) |
| `brand-dark` | `#B23500` | CTA hover |
| `brand-soft` | `#FDF1EA` | Tinted surface |
| `muted` | `#4A5B5E` | Secondary text, metadata |

### 3.2 Surfaces

| Token | Hex | Role |
|---|---|---|
| `paper` | `#FFFFFF` | Base page background |
| `putty-50` | `#F9F8F6` | Card background |
| `putty-100` | `#F3F1ED` | Soft section background |
| `putty-200` | `#EDEBE3` | Borders, dividers |
| `putty-300` | `#E3E0D5` | Strong borders, stats band background |

### 3.3 Usage rules

- Orange (`brand`) is reserved for the primary action. One primary CTA per view.
- Cyan is an accent, never a text colour on white (contrast fails).
- Ink on white and white on ink are the default pairings; both pass AA at body sizes.
- Dark sections use white text with `/70`–`/85` opacity for secondary copy.
- Never introduce a new hue outside these tokens. Gradients are limited to ink → teal for product mockups.

---

## 4. Typography (implemented)

| Element | Spec |
|---|---|
| Family | Inter (`next/font`, latin subset), fallback Helvetica Neue, Arial |
| Body | 16px / 1.5 |
| Hero H1 | 56px, weight 900, italic, line-height ~1.1, max ~18 characters per line |
| Section H2 | 36px, weight 700 |
| Large statement H2 | 36px, weight 900, italic (`.h2-xl`) |
| Small centered H2 | 30px, weight 700 (`.h2-sm`) |
| Display heading | weight 900, tight tracking, used on dark bands |
| Card H3 | 16–20px, weight 700 |
| Metadata | 12–14px, `muted` |
| Buttons | 14–16px, weight 500–600 |

**Rules:** no more than two weights per section; italic 900 is reserved for hero and one statement heading; body copy never below 14px on mobile.

---

## 5. Shape, spacing and motion

| Token | Value |
|---|---|
| Radius small / medium / large / xl | 4 / 8 / 12 / 16 px |
| Pill radius | 94px |
| Card radius in use | 12px |
| Course card height | 332px |
| Header height | 76px |
| Pill button height | 52px (large), 40px (small) |
| Section padding | 56–64px vertical (`py-14`/`py-16`) |
| Grid gutter | 16px (`gap-4`) |
| Content container | `.shell` |
| Standard easing | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Entrance animation | 8–14px rise with opacity, 0.3–0.6s, staggered 40–60ms |
| Hover | Border darkens to ink, link underlines, buttons invert |

**Motion rules:** every animation must respect `prefers-reduced-motion`; no looping decorative animation except the gentle phone float; no parallax; no motion that delays reading.

---

## 6. Voice and tone

### 6.1 Principles

| Principle | In practice |
|---|---|
| Specific over superlative | "Lessons, exercises and a sandbox in one place" beats "world-class learning". |
| Calm confidence | No exclamation marks, no urgency tricks, no countdown language. |
| Learner-respecting | Assume intelligence; explain rather than sell. |
| Honest about state | "In development", "coming soon" and "check the course page" are acceptable sentences. |
| Built around proof | Favour words about making, shipping, practising and showing work. |

### 6.2 Word choices

**Prefer:** learn, practise, build, ship, feedback, progress, course, path, cohort, instructor, mentor, evidence.
**Avoid:** unlock, supercharge, revolutionise, world-class, guaranteed, 100%, best-in-class, disruptive, game-changing, hack (as a growth verb).
**Never use without evidence:** accredited, certified, recognised by employers, placement guarantee, industry-leading.

### 6.3 Sentence patterns

- Headline: short, verb-led, no colon chains. "Learn the skills. Build the proof."
- Subhead: one sentence, states what the product does and for whom.
- Body: 1–3 sentences, active voice, second person.
- CTA: verb + object. "Explore courses", "Join for free", "Talk to our team".

### 6.4 Claims policy

Before any claim ships it needs an owner, a source and a date. If those three do not exist, the claim does not go on the site. This applies to numbers, rankings, partnerships, employer names, certification and outcomes.

---

## 7. Imagery

| Rule | Detail |
|---|---|
| Subject | Real learners, real instructors, real screens in real rooms |
| Treatment | Natural light, warm neutrals, unposed; avoid stock "team high-five" imagery |
| Colour fit | Images should sit beside ink/putty without colour clash; no heavy blue filters |
| Crop | Wide editorial crops for hero and feature panels; portrait acceptable in hero |
| Alt text | Describe what is happening, not "image of" |
| Current placeholders | `learner.jpg` and `team.jpg` are AI-generated and must be replaced with licensed or original photography before launch |

Do not use Lanos photography, learner photographs or employer logos.

---

## 8. Logo and lockup guidance (interim)

- Minimum size: 88px wide on screen.
- Clear space: at least the height of the "L" on all sides.
- On dark backgrounds use white; on light backgrounds use ink. No other colours.
- Do not outline, shadow, stretch, rotate or place on a busy photograph without an overlay.
- Until a symbol exists, do not create a lockup with Lanos or any partner mark.

---

## 9. Digital applications

| Surface | Guidance |
|---|---|
| Website | Ink header/footer, white body, putty section alternation, one orange CTA per screen |
| Social cards | Ink background, white wordmark, one line of copy, no fabricated metrics |
| Email | Same palette, single column, plain-text fallback |
| Certificates | `{{DESIGN PENDING}}` — must include learner name, course, date, assessment result and a verification method |
| App icon | NOT AVAILABLE — needs a symbol before store submission |
| Decks and documents | Ink headings, putty tables, orange reserved for emphasis |

---

## 10. Accessibility standards

- Body text contrast ≥ 4.5:1; large text ≥ 3:1.
- Focus visible on every interactive element (2px ink ring, 3px offset).
- Hit targets ≥ 44×44px on touch.
- Never rely on colour alone to convey state.
- All images need alt text; decorative images use empty alt.
- Motion respects reduced-motion; carousels must be operable by keyboard.
- Target WCAG 2.1 AA; no audit has been performed yet.

---

## 11. Brand gaps

1. Name meaning and approved tagline.
2. Symbol, favicon and app icon.
3. Original photography and image licensing.
4. Confirmed social handles.
5. Confirmed legal entity name for footers and policies.
6. Certificate design and verification URL pattern.
