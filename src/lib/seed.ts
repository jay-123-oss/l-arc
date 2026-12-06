import type {
  Article,
  Course,
  Enquiry,
  EventItem,
  EventRegistration,
  FeatureInfo,
  Instructor,
  PageRecord,
  PlanInfo,
  Story,
} from "./types";

/* ──────────────────────────────────────────────────────────
   INSTRUCTORS
   ────────────────────────────────────────────────────────── */
export const instructors: Instructor[] = [
  {
    id: "ins-1",
    name: "Dr. Ananya Rao",
    headline: "Applied AI researcher · ex-research engineer, speech systems",
    bio: "Fifteen years building production machine-learning systems. Teaches applied AI with an emphasis on what actually survives contact with real data.",
    expertise: ["Machine Learning", "Deep Learning", "Model Evaluation"],
    status: "approved",
    email: "ananya@example.com",
    initials: "AR",
    accent: "#0b877d",
  },
  {
    id: "ins-2",
    name: "Rohit Malhotra",
    headline: "Staff engineer · distributed systems and backend architecture",
    bio: "Has run payment and messaging infrastructure at scale for a decade. Believes most architecture problems are people problems wearing a technical costume.",
    expertise: ["Backend", "Cloud", "System Design"],
    status: "approved",
    email: "rohit@example.com",
    initials: "RM",
    accent: "#14504f",
  },
  {
    id: "ins-3",
    name: "Priya Nair",
    headline: "Frontend lead · interface craft and interaction design",
    bio: "Builds interfaces that feel inevitable. Focused on accessibility, animation restraint, and the difference between a component library and a design system.",
    expertise: ["Frontend", "Accessibility", "Design Systems"],
    status: "approved",
    email: "priya@example.com",
    initials: "PN",
    accent: "#35c4b2",
  },
  {
    id: "ins-4",
    name: "Arjun Deshmukh",
    headline: "Security engineer · application security and offensive practice",
    bio: "Red-team background turned teacher. Runs the platform's security labs and contests with an emphasis on ethical disclosure.",
    expertise: ["Cybersecurity", "Cryptography", "Pen Testing"],
    status: "approved",
    email: "arjun@example.com",
    initials: "AD",
    accent: "#0d3438",
  },
  {
    id: "ins-5",
    name: "Meera Iyer",
    headline: "Data scientist · analytics and experimentation",
    bio: "Works at the seam between statistics and product decisions. Teaches data science as a discipline of asking better questions.",
    expertise: ["Data Science", "Statistics", "SQL"],
    status: "approved",
    email: "meera@example.com",
    initials: "MI",
    accent: "#0c6b65",
  },
  {
    id: "ins-6",
    name: "Karan Sharma",
    headline: "Competitive programmer · algorithms and contests",
    bio: "Contest veteran and coach. Has prepared students for campus and national-level programming contests for six years.",
    expertise: ["Algorithms", "C++", "Competitive Programming"],
    status: "approved",
    email: "karan@example.com",
    initials: "KS",
    accent: "#14a89a",
  },
];

/* ──────────────────────────────────────────────────────────
   COURSES
   ────────────────────────────────────────────────────────── */
export const courses: Course[] = [
  {
    id: "crs-1",
    slug: "applied-machine-learning",
    title: "Applied Machine Learning",
    category: "Machine Learning",
    level: "Intermediate",
    summary:
      "Move from notebook experiments to models you can defend: feature design, evaluation, and the failure modes that don't show up in accuracy scores.",
    description:
      "This course is built around the gap between a working demo and a working model. You will build, break, and re-build classification and regression pipelines, learning to reason about leakage, distribution shift, and honest evaluation. Every module closes with a practical exercise in the sandbox so the concepts land as habits rather than notes.",
    outcomes: [
      "Design feature pipelines that survive real-world data",
      "Diagnose leakage and distribution shift before deployment",
      "Build honest evaluation harnesses with proper baselines",
      "Explain model behaviour to non-technical stakeholders",
    ],
    prerequisites: [
      "Comfortable with Python and basic statistics",
      "Basic familiarity with pandas or an equivalent",
      "No prior deep learning experience required",
    ],
    modules: [
      {
        title: "Problem framing and baselines",
        lessons: ["What are we actually predicting?", "Baselines that keep you honest", "The cost of a false positive"],
      },
      {
        title: "Feature engineering and leakage",
        lessons: ["Leakage patterns in tabular data", "Time-aware splits", "Feature stores in miniature"],
      },
      {
        title: "Evaluation and calibration",
        lessons: ["Beyond accuracy", "Calibration curves", "Error analysis that changes decisions"],
      },
      {
        title: "Deployment and monitoring",
        lessons: ["Offline to online", "Monitoring drift", "Rollback strategies"],
      },
    ],
    instructorId: "ins-1",
    language: "English",
    duration: "10 weeks · 4 hrs / week",
    certification: true,
    price: 6400,
    status: "published",
    featured: true,
    faqs: [
      {
        q: "Do I need my own GPU?",
        a: "No. The practical sandbox provides compute for all course exercises. A local machine is useful but not required.",
      },
      {
        q: "Is this a theoretical course?",
        a: "Almost entirely practical. Theory appears only where it changes a decision you have to make.",
      },
    ],
    updatedAt: "2026-11-18",
  },
  {
    id: "crs-2",
    slug: "backend-systems-in-production",
    title: "Backend Systems in Production",
    category: "Cloud Computing",
    level: "Advanced",
    summary:
      "Design, deploy, and operate backend services that stay up: consistency, queues, observability, and the failure drills that teach you what your architecture actually does.",
    description:
      "This is a course about consequences. You will build a small service, deliberately load it, break it in controlled ways, and learn to read the signals that tell you what happened. Designed for engineers who have shipped code and want to own systems.",
    outcomes: [
      "Choose consistency models deliberately, not by habit",
      "Design queues and retries that fail safely",
      "Instrument services so incidents are diagnosable",
      "Run post-incident reviews that change systems",
    ],
    prerequisites: [
      "Professional experience with at least one backend language",
      "Basic familiarity with SQL and HTTP",
      "Comfort reading logs and metrics",
    ],
    modules: [
      {
        title: "Service boundaries",
        lessons: ["What belongs in one service", "Coupling smells", "Contracts over coupling"],
      },
      {
        title: "Data and consistency",
        lessons: ["Transactions and their limits", "Outbox and idempotency", "Eventual consistency in practice"],
      },
      {
        title: "Asynchronous design",
        lessons: ["Queues that don't lose work", "Retries, backoff, dead letters", "Sagas without drama"],
      },
      {
        title: "Running it",
        lessons: ["What to log", "Metrics that answer questions", "Load drills and game days"],
      },
    ],
    instructorId: "ins-2",
    language: "English",
    duration: "12 weeks · 5 hrs / week",
    certification: true,
    price: 8900,
    status: "published",
    featured: true,
    faqs: [
      {
        q: "Which language does the course use?",
        a: "Examples are in Go and TypeScript, but the patterns apply to any backend stack.",
      },
    ],
    updatedAt: "2026-11-02",
  },
  {
    id: "crs-3",
    slug: "modern-frontend-engineering",
    title: "Modern Frontend Engineering",
    category: "Web Development",
    level: "Intermediate",
    summary:
      "Build interfaces that are fast, accessible, and maintainable — from component design to rendering strategy and performance budgets.",
    description:
      "Most frontend courses teach APIs. This one teaches judgment. You will build a design system, a data-heavy application, and an animation system, and learn when each technique is the wrong choice. Accessibility is treated as a constraint, not a feature.",
    outcomes: [
      "Build a design system with real tokens and contracts",
      "Choose rendering strategies with clear trade-offs",
      "Set and defend performance budgets",
      "Ship accessible interfaces by default",
    ],
    prerequisites: ["Working knowledge of HTML, CSS, and JavaScript", "Some React or Vue experience helpful"],
    modules: [
      { title: "Components and systems", lessons: ["Tokens vs components", "Composition patterns", "Constraint by design"] },
      { title: "Rendering strategy", lessons: ["Server, client, and edge", "Hydration costs", "Streaming"] },
      { title: "Performance", lessons: ["Core Web Vitals", "Images and fonts", "Budgets and regressions"] },
      { title: "Accessibility", lessons: ["Semantics first", "Keyboard and focus", "Testing beyond the DOM"] },
    ],
    instructorId: "ins-3",
    language: "English",
    duration: "8 weeks · 4 hrs / week",
    certification: true,
    price: 5900,
    status: "published",
    featured: true,
    faqs: [{ q: "Is this React-specific?", a: "Concepts are framework-agnostic; examples are React-first." }],
    updatedAt: "2026-10-27",
  },
  {
    id: "crs-4",
    slug: "application-security-foundations",
    title: "Application Security Foundations",
    category: "Cybersecurity",
    level: "Beginner",
    summary:
      "Learn how web applications break and how to stop them — from injection and broken authorisation to secure design reviews.",
    description:
      "A hands-on introduction to application security built around a deliberately vulnerable application you will exploit and then repair. Emphasis on understanding causes rather than memorising a vulnerability list.",
    outcomes: [
      "Identify and fix common web vulnerabilities",
      "Model threats for a small application",
      "Run a basic secure design review",
      "Write clear, actionable security findings",
    ],
    prerequisites: ["Basic web development knowledge", "Curiosity and an ethical mindset"],
    modules: [
      { title: "Threat modelling", lessons: ["Assets and trust boundaries", "Attack surfaces", "Design reviews"] },
      { title: "Common classes", lessons: ["Injection", "Broken access control", "Crypto mistakes"] },
      { title: "Defence", lessons: ["Input validation", "Session design", "Logging and detection"] },
    ],
    instructorId: "ins-4",
    language: "English",
    duration: "6 weeks · 3 hrs / week",
    certification: false,
    price: null,
    status: "published",
    featured: true,
    faqs: [{ q: "Is this course really free?", a: "Yes. All lessons, exercises, and the sandbox environment are free of charge." }],
    updatedAt: "2026-11-21",
  },
  {
    id: "crs-5",
    slug: "data-analysis-with-sql",
    title: "Data Analysis with SQL",
    category: "Data Science",
    level: "Beginner",
    summary: "Go from SELECT to real analytical reasoning: joins, windows, cohorts, and the questions behind them.",
    description:
      "A practical course for anyone who has to answer questions with data. Each week starts with a business question and ends with a defensible answer, written in SQL and explained in plain language.",
    outcomes: ["Write non-trivial SQL confidently", "Use window functions for cohort analysis", "Validate an analysis before you trust it"],
    prerequisites: ["None — beginner friendly"],
    modules: [
      { title: "Query fundamentals", lessons: ["SELECT and filtering", "Joins", "Aggregations"] },
      { title: "Analytical SQL", lessons: ["Window functions", "CTEs", "Cohorts and retention"] },
      { title: "Rigour", lessons: ["Sanity checks", "Common traps", "Presenting findings"] },
    ],
    instructorId: "ins-5",
    language: "English",
    duration: "5 weeks · 3 hrs / week",
    certification: true,
    price: 2900,
    status: "published",
    featured: false,
    faqs: [],
    updatedAt: "2026-09-14",
  },
  {
    id: "crs-6",
    slug: "algorithms-for-contests",
    title: "Algorithms for Contests",
    category: "Computer Science",
    level: "Advanced",
    summary: "Structured training for competitive programming: data structures, graph algorithms, and contest strategy.",
    description:
      "A contest-focused course built on weekly problem sets and live virtual contests. The goal is fluency under time pressure, not a survey of topics.",
    outcomes: ["Recognise problem patterns quickly", "Implement core data structures from scratch", "Perform consistently under contest conditions"],
    prerequisites: ["Comfort with one programming language", "Basic complexity analysis"],
    modules: [
      { title: "Core structures", lessons: ["Binary search patterns", "Segment trees", "Union-find"] },
      { title: "Graphs", lessons: ["Traversal patterns", "Shortest paths", "Flows"] },
      { title: "Contest strategy", lessons: ["Reading problems fast", "Partial credit", "Post-contest review"] },
    ],
    instructorId: "ins-6",
    language: "English",
    duration: "10 weeks · 5 hrs / week",
    certification: false,
    price: 4500,
    status: "published",
    featured: false,
    faqs: [],
    updatedAt: "2026-11-09",
  },
  {
    id: "crs-7",
    slug: "deep-learning-practicum",
    title: "Deep Learning Practicum",
    category: "Artificial Intelligence",
    level: "Advanced",
    summary: "Train, evaluate, and debug neural networks on real tasks — with an emphasis on why things fail.",
    description:
      "A practicum rather than a survey. You will implement core architectures, train them on constrained compute, and spend most of the time debugging the failures that tutorials skip.",
    outcomes: ["Implement and train core architectures", "Debug training failures systematically", "Evaluate models beyond a single metric"],
    prerequisites: ["Applied Machine Learning or equivalent", "Solid Python"],
    modules: [
      { title: "Training fundamentals", lessons: ["Optimisers", "Regularisation", "Debugging loss curves"] },
      { title: "Architectures", lessons: ["CNNs", "Sequences", "Attention"] },
      { title: "Evaluation", lessons: ["Held-out rigour", "Robustness", "Reporting"] },
    ],
    instructorId: "ins-1",
    language: "English",
    duration: "12 weeks · 6 hrs / week",
    certification: true,
    price: 9900,
    status: "draft",
    featured: false,
    faqs: [],
    updatedAt: "2026-11-25",
  },
];

/* ──────────────────────────────────────────────────────────
   EVENTS
   ────────────────────────────────────────────────────────── */
export const events: EventItem[] = [
  {
    id: "evt-1",
    slug: "build-a-realtime-dashboard",
    title: "Workshop: Build a Real-Time Dashboard",
    type: "Workshop",
    description:
      "A two-day hands-on workshop covering streaming data, incremental rendering, and the performance traps that appear once your dashboard updates every second. You will leave with a working dashboard and a checklist of what to measure.",
    startsAt: "2026-12-13T10:00:00+05:30",
    endsAt: "2026-12-14T16:00:00+05:30",
    mode: "Online",
    location: "L-ARC Live",
    eligibility: "Open to all learners; intermediate frontend knowledge recommended",
    registrationDeadline: "2026-12-11T23:59:00+05:30",
    organizer: "Priya Nair",
    agenda: [
      "Day 1 — Streaming data sources and backpressure",
      "Day 1 — Incremental rendering and virtualisation",
      "Day 2 — Performance instrumentation",
      "Day 2 — Participant builds and review",
    ],
    teamBased: false,
    seats: 120,
    status: "published",
  },
  {
    id: "evt-2",
    slug: "campus-hack-2026",
    title: "Campus Hack 2026",
    type: "Hackathon",
    description:
      "A 36-hour hackathon for college teams solving problems drawn from real community and campus needs. Teams present to a panel of practitioners; judging weighs usefulness over novelty.",
    startsAt: "2027-01-16T09:00:00+05:30",
    endsAt: "2027-01-17T21:00:00+05:30",
    mode: "Hybrid",
    location: "Regional host campuses + online track",
    eligibility: "Teams of 2–4 college students with a valid student ID",
    registrationDeadline: "2027-01-08T23:59:00+05:30",
    organizer: "L-ARC Community Team",
    agenda: [
      "Day 1 — Registration, problem briefing, hacking begins",
      "Day 1 — Mentor office hours",
      "Day 2 — Submission freeze, demos, judging",
      "Day 2 — Results and closing",
    ],
    teamBased: true,
    teamSize: "2–4",
    seats: 300,
    status: "published",
  },
  {
    id: "evt-3",
    slug: "weekly-contest-42",
    title: "Weekly Coding Contest #42",
    type: "Contest",
    description:
      "A 90-minute timed contest with five problems spanning data structures and graph reasoning. After the contest, a full editorial session walks through every accepted approach.",
    startsAt: "2026-12-07T20:00:00+05:30",
    endsAt: "2026-12-07T21:30:00+05:30",
    mode: "Online",
    location: "L-ARC Contest Arena",
    eligibility: "Open to all registered learners",
    registrationDeadline: "2026-12-07T19:45:00+05:30",
    organizer: "Karan Sharma",
    agenda: ["Contest window", "Editorial and discussion"],
    teamBased: false,
    status: "published",
  },
  {
    id: "evt-4",
    slug: "secure-code-review-clinic",
    title: "Live Class: Secure Code Review Clinic",
    type: "Live Class",
    description:
      "A guided code review of participant submissions, focusing on authorisation mistakes and injection risks. Participants are invited to submit code for review in advance.",
    startsAt: "2026-12-19T18:00:00+05:30",
    endsAt: "2026-12-19T19:30:00+05:30",
    mode: "Online",
    location: "L-ARC Live",
    eligibility: "Application Security Foundations learners first",
    registrationDeadline: "2026-12-18T23:59:00+05:30",
    organizer: "Arjun Deshmukh",
    agenda: ["Common authorisation failures", "Live review of submissions", "Open Q&A"],
    teamBased: false,
    seats: 80,
    status: "published",
  },
  {
    id: "evt-5",
    slug: "intro-to-ml-workshop",
    title: "Workshop: Introduction to Machine Learning",
    type: "Workshop",
    description:
      "A beginner workshop covering the core ideas behind machine learning with no mathematics beyond school level. Participants train their first model in the sandbox during the session.",
    startsAt: "2026-10-11T10:00:00+05:30",
    endsAt: "2026-10-11T15:00:00+05:30",
    mode: "Online",
    location: "L-ARC Live",
    eligibility: "Open to all",
    registrationDeadline: "2026-10-09T23:59:00+05:30",
    organizer: "Dr. Ananya Rao",
    agenda: ["What learning means for a machine", "First model in the sandbox", "Where it goes wrong"],
    teamBased: false,
    status: "completed",
    results: "184 participants attended. Session recording and exercise notebook are available to attendees.",
  },
];

/* ──────────────────────────────────────────────────────────
   ARTICLES
   ────────────────────────────────────────────────────────── */
export const articles: Article[] = [
  {
    id: "art-1",
    slug: "why-your-baseline-matters-more-than-your-model",
    title: "Why your baseline matters more than your model",
    excerpt:
      "A well-chosen baseline tells you whether your beautiful model is doing anything at all. Most evaluation failures start here.",
    body: `Most machine learning projects fail before they reach a model. They fail at the baseline.

## The seductive shortcut

It is tempting to skip the simple approach and go straight to the interesting one. The simple approach is boring, and it rarely earns a slide in a presentation. But the baseline is what turns your final number into a statement about the world rather than a statement about your dataset.

## What a baseline actually buys you

A baseline is a claim: *this is what you get without doing any real work*. Once you have that number, every improvement you report is relative to something. Without it, you have no idea whether 91 percent accuracy means anything.

> If a decision tree with three features gets 89 percent and your ensemble gets 91 percent, you have not learned that ensembles are better. You have learned that you added two points of complexity.

## Choosing a baseline that says something

Three baselines are almost always worth computing:

- **The constant predictor** — predict the majority class. This is the floor nobody should be proud of beating.
- **The single-feature rule** — one human-explainable feature, thresholded. This often gets surprisingly far and tells you a lot about the data.
- **The naive time rule** — for temporal problems, predict the last known value. Many forecasting models quietly lose to this.

## When the baseline wins

Sometimes the baseline wins, and this is the most valuable outcome of the exercise. It usually means one of three things: your features are not carrying information, your problem is dominated by a simple trend, or your evaluation is measuring something other than what you care about.

None of these are failures. All of them are cheaper to discover on day one than on month six.

## The habit to build

Make the baseline a deliverable. Put it in the same report as your model. If it embarrasses your model, good — that is exactly the information you needed.`,
    category: "Machine Learning",
    author: "Dr. Ananya Rao",
    authorRole: "Instructor, Applied Machine Learning",
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-22",
    readingMinutes: 6,
    status: "published",
    featured: true,
  },
  {
    id: "art-2",
    slug: "the-cost-of-a-retry",
    title: "The cost of a retry",
    excerpt: "Retries feel free and are not. A short walk through idempotency, amplification, and the moment a retry becomes an outage.",
    body: `A retry is a promise that doing something twice is safe. Most systems make that promise without checking.

## Amplification

When a downstream service slows down, every caller retries. Three retries across three layers becomes nine requests to a service that is already struggling. This is how a small hiccup becomes an outage.

## Idempotency is the precondition

A retry is only safe if the operation is idempotent — running it twice has the same effect as running it once. Reads are naturally idempotent. Writes are not, unless you make them so.

- Use idempotency keys for creates
- Prefer conditional updates over blind writes
- Make deletes idempotent by design

## Backoff and jitter

Fixed-interval retries synchronise your callers into a thundering herd. Exponential backoff with jitter spreads them out. Neither helps if your retry budget is unbounded.

## The retry budget

Every caller should have a retry budget: a ceiling on retries as a fraction of total requests. When the budget is exhausted, fail fast. A fast failure that surfaces the problem is better than a slow failure that hides it.`,
    category: "Cloud Computing",
    author: "Rohit Malhotra",
    authorRole: "Instructor, Backend Systems in Production",
    publishedAt: "2026-11-06",
    updatedAt: "2026-11-06",
    readingMinutes: 5,
    status: "published",
    featured: true,
  },
  {
    id: "art-3",
    slug: "accessibility-is-a-constraint-not-a-feature",
    title: "Accessibility is a constraint, not a feature",
    excerpt: "Teams treat accessibility as a checklist at the end. The teams that get it right treat it as a constraint from the first wireframe.",
    body: `Accessibility added at the end of a project is always expensive and always incomplete. That is not because accessibility is hard; it is because retrofitting any constraint is hard.

## Constraints shape design

A colour contrast requirement is not a feature. It is a constraint, like the width of the screen or the speed of light. Designers who know the constraint from day one design within it naturally. Designers who learn about it in week twelve have to redo colour, hierarchy, and sometimes the whole visual direction.

## Semantics are cheaper than ARIA

The most common accessibility failure is a div doing a button's job. The fix is rarely more attributes; it is usually the right element.

## Test with the keyboard first

Before any automated tool, tab through your interface. If you cannot reach something, a screen reader user cannot either. This one-minute test catches more than most tools.

## Make it part of the definition of done

A ticket is not done when it renders. It is done when it is operable by keyboard, readable by a screen reader, and legible at contrast thresholds. If that is in the definition of done, nobody has to remember it.`,
    category: "Web Development",
    author: "Priya Nair",
    authorRole: "Instructor, Modern Frontend Engineering",
    publishedAt: "2026-10-30",
    updatedAt: "2026-11-03",
    readingMinutes: 4,
    status: "published",
    featured: false,
  },
  {
    id: "art-4",
    slug: "how-we-designed-the-practical-sandbox",
    title: "How we designed the practical sandbox",
    excerpt: "Notes from building a coding environment that is fast enough to think in and isolated enough to trust.",
    body: `A sandbox has two jobs: get out of the way, and never let one learner's code touch another's.

## Speed is a learning feature

Every second between pressing run and seeing output is a second of lost momentum. We optimised for cold start over raw throughput, because most exercises are small and most thinking happens immediately.

## Isolation is not negotiable

Each execution runs in its own container with no network access by default and a hard resource ceiling. Learners can opt into network access per exercise, never globally.

## Reproducibility over flexibility

A fixed toolchain per course means a learner's code behaves the same as their instructor's. This removes an enormous category of confusing bugs that have nothing to do with what they are learning.

## What we deliberately left out

No arbitrary package installation by default. No persistent background processes. No filesystem writes outside the exercise directory. Every restriction exists because it prevented a class of failure that would waste a learner's time.`,
    category: "Platform",
    author: "L-ARC Platform Team",
    authorRole: "Platform Engineering",
    publishedAt: "2026-11-14",
    updatedAt: "2026-11-16",
    readingMinutes: 7,
    status: "published",
    featured: false,
  },
  {
    id: "art-5",
    slug: "evaluating-ai-doubt-solving",
    title: "Evaluating AI doubt solving honestly",
    excerpt: "An AI that answers confidently and wrongly is worse than no AI. How we think about doubt-solving quality.",
    body: `AI assistance in learning has an obvious failure mode: plausible wrong answers delivered with confidence. Any honest evaluation has to start there.

## What we measure

- **Correctness** — is the explanation factually right?
- **Calibration** — does the assistant say when it is unsure?
- **Pedagogy** — does it explain, or does it just answer?
- **Escalation** — does it hand off to an instructor when it should?

## Why confidence is the hardest problem

Large language models are fluent, and fluency reads as confidence. A learner cannot easily tell a good explanation from a well-written bad one. This makes calibration more important than raw accuracy for learners.

## Humans stay in the loop

Every AI interaction is reviewable by the course instructor. When a pattern of low-quality explanations appears, it becomes a teaching signal for the model and for the course.

## We publish the methodology

We do not publish fabricated accuracy numbers. We do publish how we evaluate, so learners and instructors can judge the tooling for themselves.`,
    category: "Artificial Intelligence",
    author: "Dr. Ananya Rao",
    authorRole: "Instructor, Applied Machine Learning",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-02",
    readingMinutes: 6,
    status: "published",
    featured: true,
  },
  {
    id: "art-6",
    slug: "draft-roadmap-2027",
    title: "L-ARC roadmap: 2027 (draft)",
    excerpt: "Internal draft of platform priorities for the coming year.",
    body: `Draft — not for publication.`,
    category: "Announcements",
    author: "L-ARC Team",
    authorRole: "Product",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    readingMinutes: 3,
    status: "draft",
    featured: false,
  },
];

/* ──────────────────────────────────────────────────────────
   STORIES (verified only)
   ────────────────────────────────────────────────────────── */
export const stories: Story[] = [
  {
    id: "sty-1",
    name: "Sneha Kulkarni",
    role: "Third-year student, Computer Science",
    context:
      "Joined with classroom knowledge of programming but no experience reading or maintaining a real codebase.",
    journey:
      "Started with Data Analysis with SQL, then took Applied Machine Learning, using the sandbox daily between sessions. Used instructor one-to-one sessions to work through two failed project attempts before a third succeeded.",
    outcome:
      "Completed a capstone project on campus energy forecasting that was adopted by the college facilities team for a pilot reading. Course completion certificate issued; no placement claim made.",
    verified: true,
    publishedAt: "2026-11-12",
    initials: "SK",
  },
  {
    id: "sty-2",
    name: "Imran Qureshi",
    role: "Instructor, backend systems",
    context:
      "Working engineer who wanted to teach but had no structured way to build and run a course alongside a full-time role.",
    journey:
      "Applied as instructor, went through the review process, and built Backend Systems in Production over eight weeks with support from the content team. Runs fortnightly one-to-one sessions for learners.",
    outcome:
      "Course is published and running. Instructor feedback informs the platform's review process; compensation terms are private to the instructor.",
    verified: true,
    publishedAt: "2026-10-08",
    initials: "IQ",
  },
  {
    id: "sty-3",
    name: "Team Ternary — Campus Hack 2026",
    role: "Four-person student team",
    context: "Team of four from the same college, no shared hackathon experience before this event.",
    journey:
      "Used the hackathon mentoring sessions to narrow scope from a sprawling idea to one shippable tool. Rebuilt their submission twice after mentor feedback on day one.",
    outcome:
      "Selected as one of three finalist teams. Project work was continued by two members as a course capstone. No prize amount is disclosed publicly.",
    verified: true,
    publishedAt: "2026-11-28",
    initials: "T3",
  },
];

/* ──────────────────────────────────────────────────────────
   FEATURES
   ────────────────────────────────────────────────────────── */
export const features: FeatureInfo[] = [
  {
    slug: "online-courses",
    title: "Online Courses",
    tagline: "Structured, sequential learning that builds",
    summary:
      "Courses are organised into modules and lessons with clear outcomes, so progress means something specific rather than a percentage bar.",
    problem:
      "Most online learning is a pile of videos. Without structure, learners skip to the interesting parts, skip the foundations, and stall at the first real problem.",
    howItWorks: [
      "Every course begins with explicit outcomes and prerequisites so you know what you are getting into.",
      "Lessons are sequenced; later modules assume earlier ones and say so.",
      "Progress is tracked per lesson and per outcome, not just as watch time.",
      "Instructors can see where learners stall and adjust the course.",
    ],
    capabilities: [
      "Module and lesson organisation",
      "Outcome-based progress tracking",
      "Resume-where-you-left-off across devices",
      "Course completion records",
    ],
    studentBenefits: [
      "A clear path instead of a content dump",
      "Progress you can point to when you have to explain what you know",
      "Pick up exactly where you stopped",
    ],
    instructorBenefits: [
      "See where learners drop off",
      "Update lessons without rebuilding the course",
      "Reuse module structure across related courses",
    ],
    related: ["practical-sandbox", "live-classes", "ai-doubt-solving"],
    icon: "book",
    group: "learning",
  },
  {
    slug: "live-classes",
    title: "Live Classes",
    tagline: "Scheduled sessions with real instructors",
    summary:
      "Live sessions for explanation, discussion, and the questions that only come up when you are stuck in front of code.",
    problem:
      "Recorded content cannot answer the question you have right now. Live sessions exist to close that gap.",
    howItWorks: [
      "Instructors schedule sessions against course topics.",
      "Learners see upcoming sessions on the website and join from the app.",
      "Sessions are interactive: questions, live problem-solving, and review.",
      "Recordings are made available to attending learners where the instructor permits.",
    ],
    capabilities: ["Scheduled sessions", "Interactive Q&A", "Attendee-only recordings", "Session-linked exercises"],
    studentBenefits: ["Immediate answers", "Structured discussion", "Accountability of a schedule"],
    instructorBenefits: ["Direct feedback from learners", "Lower preparation overhead than recording", "Build a teaching rhythm"],
    related: ["one-to-one-interaction", "ai-doubt-solving", "workshops"],
    icon: "video",
    group: "learning",
  },
  {
    slug: "workshops",
    title: "Workshops",
    tagline: "Focused, practical sessions on a single topic",
    summary: "Short, intensive sessions that take you from unfamiliar to functional on one specific skill.",
    problem:
      "Some skills do not need a ten-week course. They need four hours of focused, hands-on work.",
    howItWorks: [
      "Workshops are topic-scoped and time-boxed.",
      "Participants build something specific during the session.",
      "Registration is public on the events page; capacity may be limited.",
      "Materials remain available to participants afterwards.",
    ],
    capabilities: ["Topic-scoped sessions", "Public registration", "Hands-on exercises", "Participant materials"],
    studentBenefits: ["Quick skill acquisition", "Low commitment to explore a topic", "Direct access to an expert"],
    instructorBenefits: ["Low-overhead teaching format", "Test ideas before building a course", "Meet potential course learners"],
    related: ["hackathons", "live-classes", "online-courses"],
    icon: "spark",
    group: "practice",
  },
  {
    slug: "hackathons",
    title: "Hackathons",
    tagline: "Build something real, against a clock",
    summary: "Team-based events where learners build working projects and present them to practitioners.",
    problem:
      "Individual exercises build skill. Building a working thing with other people under pressure builds judgment.",
    howItWorks: [
      "Events are announced with problem themes and eligibility.",
      "Teams register and build over the event window.",
      "Mentors are available during the event for guidance.",
      "Teams demo to a panel; results and highlights are published afterwards.",
    ],
    capabilities: ["Team registration", "Mentor support", "Demo and judging", "Published results"],
    studentBenefits: ["Portfolio work", "Team experience", "Feedback from practitioners"],
    instructorBenefits: ["Mentor learners in a different format", "Meet engaged learners", "Contribute problems"],
    related: ["workshops", "coding-contests", "learning-community"],
    icon: "trophy",
    group: "practice",
  },
  {
    slug: "ai-doubt-solving",
    title: "AI Doubt Solving",
    tagline: "Contextual help, with an instructor behind it",
    summary:
      "AI-assisted explanations that are grounded in your course material, reviewable by the instructor, and honest about uncertainty.",
    problem: "Learners get stuck and wait. Waiting for an answer is where most learners stop learning.",
    howItWorks: [
      "Ask a question from inside a lesson in the app.",
      "The assistant answers using the course material and says when it is unsure.",
      "Unsatisfactory answers can be escalated to the instructor.",
      "Instructors can see patterns of confusion and improve the lesson.",
    ],
    capabilities: ["In-lesson questioning", "Course-grounded answers", "Escalation to instructor", "Uncertainty signalling"],
    studentBenefits: ["Get unstuck faster", "Answers tied to what you are learning", "A human fallback"],
    instructorBenefits: ["See confusion patterns", "Fewer repeated questions", "Course material improves over time"],
    related: ["one-to-one-interaction", "online-courses", "practical-sandbox"],
    icon: "ai",
    group: "learning",
  },
  {
    slug: "practical-sandbox",
    title: "Practical Sandbox",
    tagline: "Run code without leaving the lesson",
    summary: "An isolated, fast environment for running exercises directly inside your course.",
    problem:
      "Installing toolchains is where most beginners quit. The gap between reading code and running code should not be setup work.",
    howItWorks: [
      "Every exercise has a prepared environment.",
      "Press run; see output; iterate.",
      "Each session is isolated with hard resource limits.",
      "Progress on exercises is recorded against the lesson.",
    ],
    capabilities: ["Prepared environments", "Fast cold starts", "Isolated execution", "Exercise progress records"],
    studentBenefits: ["No setup", "Fast iteration", "Practice that matches the lesson"],
    instructorBenefits: ["Exercise authoring", "Consistent environment for all learners", "Visible exercise outcomes"],
    related: ["coding-contests", "online-courses", "ai-doubt-solving"],
    icon: "terminal",
    group: "practice",
  },
  {
    slug: "coding-contests",
    title: "Coding Contests",
    tagline: "Timed problems, honest leaderboards",
    summary: "Regular timed contests with editorials, so the contest is the start of learning rather than the end.",
    problem: "Practice without pressure rarely forces the kind of thinking contests demand.",
    howItWorks: [
      "Contests run on a fixed schedule with published rules.",
      "Problems are graded by test cases; leaderboards update during the contest.",
      "An editorial session follows each contest.",
      "Your contest history is visible to you in the app.",
    ],
    capabilities: ["Timed contests", "Live leaderboards", "Post-contest editorials", "Personal contest history"],
    studentBenefits: ["Sharper problem-solving under time", "Peer benchmark without vanity metrics", "Structured review"],
    instructorBenefits: ["Practice problem authoring", "See which concepts are weak", "Community engagement"],
    related: ["practical-sandbox", "hackathons", "learning-community"],
    icon: "code",
    group: "practice",
  },
  {
    slug: "learning-community",
    title: "Learning Community",
    tagline: "People learning the same things, right now",
    summary: "Discussion channels tied to courses where questions, answers, and shared work are visible.",
    problem: "Learning alone is slow. The learner who has solved your problem is usually one question away.",
    howItWorks: [
      "Each course has its own discussion space.",
      "Questions and answers are searchable.",
      "Instructors participate directly.",
      "Useful answers are surfaced; noise is not.",
    ],
    capabilities: ["Course discussion spaces", "Searchable answers", "Instructor participation", "Answer quality signals"],
    studentBenefits: ["Answers from peers", "Ask without waiting for a session", "Learn from others' mistakes"],
    instructorBenefits: ["Visible areas of confusion", "Community-built knowledge", "Lower support load"],
    related: ["live-classes", "ai-doubt-solving", "hackathons"],
    icon: "users",
    group: "community",
  },
  {
    slug: "one-to-one-interaction",
    title: "One-to-One Interaction",
    tagline: "Direct time with your instructor",
    summary: "Individual sessions for the problems that are too specific for a class or a forum.",
    problem: "Some blockers are personal: your dataset, your project, your specific misunderstanding.",
    howItWorks: [
      "Book a session with your course instructor.",
      "Bring a specific problem; sessions are focused.",
      "Instructors set availability per course.",
      "Follow-ups can continue in the course discussion.",
    ],
    capabilities: ["Session booking", "Focused problem sessions", "Instructor-set availability", "Discussion follow-up"],
    studentBenefits: ["Unblock a specific problem", "Guidance on your own work", "Feedback you cannot get in a group"],
    instructorBenefits: ["Deep visibility into individual progress", "Strong teaching relationships", "Fewer repeated class questions"],
    related: ["live-classes", "ai-doubt-solving", "online-courses"],
    icon: "chat",
    group: "community",
  },
];

/* ──────────────────────────────────────────────────────────
   PLANS
   ────────────────────────────────────────────────────────── */
export const plans: PlanInfo[] = [
  {
    id: "plan-free",
    name: "Free Access",
    target: "For anyone exploring the platform",
    price: "Free",
    cadence: "No card required",
    included: [
      "Free courses including Application Security Foundations",
      "Public events and weekly contests",
      "Practical sandbox within free courses",
      "Learning community access",
    ],
    limits: ["Paid courses not included", "No certification on free courses"],
    cta: "Start free",
    featured: false,
  },
  {
    id: "plan-individual",
    name: "Individual Learning",
    target: "For learners committing to a course",
    price: "₹2,900 – ₹9,900",
    cadence: "Per course, one-time",
    included: [
      "Full access to the chosen course",
      "Live classes and one-to-one sessions for that course",
      "AI doubt solving",
      "Course completion certificate where offered",
      "Permanent access to course materials",
    ],
    limits: ["Access scoped to the purchased course", "Certificates only where the course offers them"],
    cta: "Explore courses",
    featured: true,
  },
  {
    id: "plan-premium",
    name: "Premium Learning",
    target: "For learners working across multiple tracks",
    price: "₹14,900",
    cadence: "Per 6 months",
    included: [
      "Access to all published courses",
      "Priority one-to-one booking",
      "All workshops and contests included",
      "Certificates on all certifying courses",
    ],
    limits: ["Renews every 6 months", "Excludes institutional programmes"],
    cta: "Contact for availability",
    featured: false,
    statusNote: "Availability is limited during the current term; request access from the contact form.",
  },
  {
    id: "plan-event",
    name: "Event-Based Access",
    target: "For participants of specific events",
    price: "Free – ₹1,500",
    cadence: "Per event",
    included: ["Access to the specific workshop or hackathon", "Event materials", "Community access during the event"],
    limits: ["No course access", "Materials may expire after the event"],
    cta: "Browse events",
    featured: false,
  },
  {
    id: "plan-institution",
    name: "Institutional & College Plans",
    target: "For colleges and organisations",
    price: "Custom",
    cadence: "Annual, by agreement",
    included: [
      "Seats for a defined cohort of learners",
      "Campus workshops and hackathons",
      "Instructor collaboration and training",
      "Programme-level reporting",
    ],
    limits: ["Seat and term defined in agreement", "Requires institutional onboarding"],
    cta: "Talk to partnerships",
    featured: false,
  },
];

/* ──────────────────────────────────────────────────────────
   CMS PAGES
   ────────────────────────────────────────────────────────── */
export const pages: PageRecord[] = [
  { id: "pg-1", slug: "/", title: "Home", status: "published", updatedAt: "2026-12-03", sections: ["Hero", "Platform intro", "Ecosystem", "How it works", "Featured courses", "Upcoming events", "CTA"] },
  { id: "pg-2", slug: "/about", title: "About Us", status: "published", updatedAt: "2026-11-29", sections: ["Story", "Mission", "Vision", "Values", "Timeline"] },
  { id: "pg-3", slug: "/platform", title: "Platform", status: "published", updatedAt: "2026-11-26", sections: ["Architecture", "Roles", "Website vs app", "Screens"] },
  { id: "pg-4", slug: "/features", title: "Features", status: "published", updatedAt: "2026-11-26", sections: ["Feature grid"] },
  { id: "pg-5", slug: "/students", title: "For Students", status: "published", updatedAt: "2026-11-24", sections: ["Journey", "Benefits", "FAQ"] },
  { id: "pg-6", slug: "/instructors", title: "For Instructors", status: "published", updatedAt: "2026-11-24", sections: ["Why teach", "Process", "Application form"] },
  { id: "pg-7", slug: "/courses", title: "Courses", status: "published", updatedAt: "2026-12-01", sections: ["Catalogue", "Filters"] },
  { id: "pg-8", slug: "/events", title: "Events", status: "published", updatedAt: "2026-12-02", sections: ["Upcoming", "Past"] },
  { id: "pg-9", slug: "/pricing", title: "Pricing", status: "published", updatedAt: "2026-11-30", sections: ["Plans", "FAQ"] },
  { id: "pg-10", slug: "/mobile-app", title: "Mobile App", status: "published", updatedAt: "2026-11-27", sections: ["Overview", "Features", "Requirements", "Install"] },
  { id: "pg-11", slug: "/knowledge-hub", title: "Knowledge Hub", status: "published", updatedAt: "2026-12-02", sections: ["Articles"] },
  { id: "pg-12", slug: "/success-stories", title: "Success Stories", status: "published", updatedAt: "2026-11-28", sections: ["Stories"] },
  { id: "pg-13", slug: "/partnerships", title: "Partnerships", status: "published", updatedAt: "2026-11-20", sections: ["Models", "Enquiry form"] },
  { id: "pg-14", slug: "/security", title: "Security & Trust", status: "published", updatedAt: "2026-11-18", sections: ["Practices", "Policies"] },
  { id: "pg-15", slug: "/help", title: "Help Center", status: "published", updatedAt: "2026-11-15", sections: ["FAQ", "Support routes"] },
  { id: "pg-16", slug: "/contact", title: "Contact", status: "published", updatedAt: "2026-11-15", sections: ["Enquiry form", "Departments"] },
  { id: "pg-17", slug: "/legal/privacy", title: "Privacy Policy", status: "draft", updatedAt: "2026-11-10", sections: ["Policy"] },
];

/* ──────────────────────────────────────────────────────────
   SEED ENQUIRIES / REGISTRATIONS
   ────────────────────────────────────────────────────────── */
export const enquiries: Enquiry[] = [
  {
    id: "enq-1",
    kind: "partnership",
    name: "Dr. S. Menon",
    email: "principal@example-college.edu",
    organisation: "Example Institute of Technology",
    subject: "Campus workshop series for third-year students",
    message:
      "We would like to explore a workshop series on backend systems for around 120 third-year students in the coming term.",
    status: "new",
    createdAt: "2026-12-02T10:14:00+05:30",
  },
  {
    id: "enq-2",
    kind: "instructor-application",
    name: "Nikhil Verma",
    email: "nikhil@example.com",
    subject: "Instructor application — distributed systems",
    message: "Eight years building and running distributed storage. Would like to teach a short course on storage internals.",
    meta: { expertise: "Distributed systems, Go, storage", experience: "8 years", portfolio: "https://example.com/nikhil" },
    status: "in-review",
    createdAt: "2026-11-29T16:40:00+05:30",
  },
  {
    id: "enq-3",
    kind: "student",
    name: "Tanvi Joshi",
    email: "tanvi@example.com",
    subject: "Course access after purchase",
    message: "I purchased Applied Machine Learning yesterday but cannot see lessons in the app yet.",
    status: "resolved",
    createdAt: "2026-11-27T09:05:00+05:30",
  },
];

export const registrations: EventRegistration[] = [
  { id: "reg-1", eventId: "evt-1", name: "Aditya P.", email: "aditya@example.com", createdAt: "2026-11-30T11:00:00+05:30" },
  { id: "reg-2", eventId: "evt-2", name: "Riya M.", email: "riya@example.com", teamName: "Team Ternary", organisation: "Example College", createdAt: "2026-12-01T14:22:00+05:30" },
  { id: "reg-3", eventId: "evt-3", name: "Faiz A.", email: "faiz@example.com", createdAt: "2026-12-03T20:05:00+05:30" },
];
