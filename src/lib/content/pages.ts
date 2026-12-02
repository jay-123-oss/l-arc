export type PageAction = {
  label: string;
  href: string;
  variant?: "ink" | "red" | "outline";
};

export type PageSection = {
  heading: string;
  body?: string[];
  bullets?: string[];
};

export type PageFaq = { q: string; a: string };

export type PageContent = {
  eyebrow: string;
  title: string;
  lede: string;
  actions?: PageAction[];
  sections: PageSection[];
  faq?: PageFaq[];
  note?: string;
};

export const PAGES: Record<string, PageContent> = {
  about: {
    eyebrow: "About",
    title: "A learning platform built around practice",
    lede:
      "L-ARC is a digital learning ecosystem for students, instructors and organizations. Courses, live classes, workshops and a coding sandbox live in one place, so learning ends with something you built rather than something you watched.",
    actions: [
      { label: "Explore courses", href: "/courses", variant: "ink" },
      { label: "How it works", href: "/platform/how-it-works", variant: "outline" },
    ],
    sections: [
      {
        heading: "Why it exists",
        body: [
          "Most online learning is split across too many tools: a video platform, a separate note app, a code editor you configure yourself, a chat group for questions. The overhead is where momentum dies.",
          "L-ARC brings the whole loop — learn, practise, ask, build, show — into a single product so the only thing you have to manage is the work itself.",
        ],
      },
      {
        heading: "What the platform covers",
        bullets: [
          "Structured courses with lessons, readings and exercises",
          "A browser-based coding sandbox inside the lesson",
          "Live classes, workshops and hackathons",
          "Mentorship and one-to-one guidance",
          "AI-assisted help for concepts that need a second explanation",
          "Tooling for instructors and organizations",
        ],
      },
      {
        heading: "Where we are now",
        body: [
          "L-ARC is being built in the open. This site describes the platform as designed; features are published as they become available, and every claim on a page is meant to be checkable rather than aspirational.",
        ],
      },
    ],
    note:
      "Company and legal details for L-ARC are being confirmed. This page avoids unverified claims until those details are published.",
  },

  "for-students": {
    eyebrow: "For learners",
    title: "Learn the skill, then prove it",
    lede:
      "Pick a subject, follow a structured path, and practise in the same place you learn. Bring questions to instructors and mentors instead of collecting them.",
    actions: [
      { label: "Browse courses", href: "/courses", variant: "ink" },
      { label: "Register your interest", href: "/register", variant: "red" },
    ],
    sections: [
      {
        heading: "What learning looks like",
        bullets: [
          "Short lessons with exercises you complete as you go",
          "A sandbox for code, so setup never blocks the first lesson",
          "Live sessions for the questions that need a person",
          "Mentorship for direction, feedback and accountability",
          "A portfolio of work you can show, not just a completion screen",
        ],
      },
      {
        heading: "Built for people with a schedule",
        body: [
          "Courses are self-paced by default, with scheduled live sessions you can join when it suits you. The mobile app is in development for short, between-commitments sessions.",
        ],
      },
      {
        heading: "Support that is actually reachable",
        body: [
          "Instructors answer questions in the course space. Mentors review work and help you decide what to build next. AI assistance is available for the first pass when nobody is online.",
        ],
      },
    ],
  },

  "for-instructors": {
    eyebrow: "For instructors",
    title: "Teach without fighting the tooling",
    lede:
      "Publish courses, run live sessions, review submissions and see how learners progress — without stitching together five separate products.",
    actions: [
      { label: "Talk to the team", href: "/support", variant: "ink" },
      { label: "See the platform", href: "/features", variant: "outline" },
    ],
    sections: [
      {
        heading: "What you get",
        bullets: [
          "Course authoring with lessons, readings and exercises",
          "Live class scheduling with automatic reminders",
          "Submission review with targeted written feedback",
          "Direct messaging with learners in your course",
          "Progress visibility across a cohort",
        ],
      },
      {
        heading: "How publishing works",
        body: [
          "Instructors publish courses and learning paths, then schedule live sessions and workshops against them. Learners see everything in one catalogue, filtered by subject.",
        ],
      },
      {
        heading: "What we ask of instructors",
        body: [
          "Teach what you actually do. Courses are reviewed before publishing for accuracy and clarity, and instructors are expected to answer questions in their course space.",
        ],
      },
    ],
    note: "Instructor applications are not open yet. Use the support page to register interest.",
  },

  "for-business": {
    eyebrow: "L-ARC for Business",
    title: "Training that maps to the work",
    lede:
      "Give a team structured courses, live workshops and visibility into progress — in one place, aligned to the skills your work actually needs.",
    actions: [
      { label: "Talk to our team", href: "/support", variant: "ink" },
      { label: "Browse the catalogue", href: "/courses", variant: "outline" },
    ],
    sections: [
      {
        heading: "What teams use it for",
        bullets: [
          "Onboarding new engineers, analysts and designers",
          "Upskilling an existing team onto a new stack",
          "Structured practice ahead of a project or migration",
          "Private workshops built around a real problem",
          "Hiring-aligned tracks for internship pipelines",
        ],
      },
      {
        heading: "Visibility without surveillance",
        body: [
          "Managers see completion, submissions and assessment outcomes — the work itself, not activity timers. Learners keep access to their own work and progress.",
        ],
      },
      {
        heading: "How engagements start",
        body: [
          "We start with a short conversation about the skills gap, then propose a track, a timeline and a review cadence. Pilot cohorts come first; wider rollout follows only if the pilot earns it.",
        ],
      },
    ],
    note: "Business plans and pricing are not published yet. Contact is via the support page.",
  },

  "platform/how-it-works": {
    eyebrow: "Platform",
    title: "How L-ARC works",
    lede:
      "Four steps: choose a path, learn with practice built in, get help from people, and finish with work you can show.",
    actions: [
      { label: "Start with a course", href: "/courses", variant: "ink" },
      { label: "See the features", href: "/features", variant: "outline" },
    ],
    sections: [
      {
        heading: "1. Choose a path",
        body: [
          "Subjects are organised into paths, so a course is never an isolated video. You can see what comes before it and what it leads to.",
        ],
      },
      {
        heading: "2. Learn with practice built in",
        body: [
          "Lessons alternate between explanation and doing. Exercises run in a browser sandbox, so there is nothing to install before the first line of code.",
        ],
        bullets: [
          "Short lessons with checks for understanding",
          "Exercises and projects in the sandbox",
          "Readings kept next to the lesson they support",
        ],
      },
      {
        heading: "3. Get help from people",
        body: [
          "Live classes, workshops and mentorship cover the moments when a recorded explanation is not enough. AI assistance handles the first pass when nobody is online.",
        ],
      },
      {
        heading: "4. Finish with something you built",
        body: [
          "Courses end with a project and an assessment. You keep the work and a record of what you completed.",
        ],
      },
    ],
  },

  features: {
    eyebrow: "Features",
    title: "Everything the learning loop needs",
    lede:
      "One product for lessons, practice, live teaching, feedback and progress — designed to remove the seams where learners usually drop off.",
    sections: [
      {
        heading: "Learn",
        bullets: [
          "Structured courses and learning paths",
          "Lessons with readings and comprehension checks",
          "Progress that survives switching devices",
        ],
      },
      {
        heading: "Practise",
        bullets: [
          "Browser-based coding sandbox",
          "Exercises and graded submissions",
          "Project work that stays in your account",
        ],
      },
      {
        heading: "Get help",
        bullets: [
          "Live classes and recorded sessions",
          "Mentorship and one-to-one guidance",
          "AI assistance for the first explanation",
        ],
      },
      {
        heading: "Show your work",
        bullets: [
          "A record of completed courses and assessments",
          "A portfolio of projects you built",
          "Instructor feedback attached to submissions",
        ],
      },
    ],
    actions: [
      { label: "Explore courses", href: "/courses", variant: "ink" },
      { label: "Mentorship", href: "/features/mentorship", variant: "outline" },
    ],
    note: "Features are published as they become available; this page describes the platform design.",
  },

  "features/mentorship": {
    eyebrow: "Features · Mentorship",
    title: "Someone who has done the work",
    lede:
      "Mentorship is for direction and feedback: what to build next, why an approach is wrong, and how to present the result.",
    sections: [
      {
        heading: "What mentorship covers",
        bullets: [
          "Reviewing project work with specific, written feedback",
          "Choosing what to learn next when a path branches",
          "Debugging approach and problem decomposition",
          "Preparing for interviews and portfolio reviews",
        ],
      },
      {
        heading: "How sessions run",
        body: [
          "Sessions are booked inside the platform and run one-to-one or in small groups. Notes and action items stay attached to your course so they are not lost in a chat thread.",
        ],
      },
      {
        heading: "Availability",
        body: [
          "Mentor availability is published per subject. Where a subject has no mentor yet, the course space and live classes remain the support route.",
        ],
      },
    ],
    actions: [{ label: "Browse courses", href: "/courses", variant: "ink" }],
  },

  "features/live-classes": {
    eyebrow: "Features · Live classes",
    title: "Scheduled teaching, not a lonely playlist",
    lede:
      "Live classes and workshops run alongside self-paced courses, with reminders, recordings and questions collected in advance.",
    sections: [
      {
        heading: "What a live session includes",
        bullets: [
          "A scheduled slot with a reminder before it starts",
          "Questions collected ahead of the session",
          "Recording and notes published afterwards",
          "Follow-up exercises tied to the recording",
        ],
      },
      {
        heading: "Workshops and hackathons",
        body: [
          "Workshops are built around a single outcome — a deployed page, a working model, a reviewed prototype. Hackathons run over a short window with mentors on call and a review at the end.",
        ],
      },
      {
        heading: "Where to find them",
        body: [
          "Sessions appear on the events page and inside the relevant course. No sessions are scheduled at the moment; announcements go to registered learners first.",
        ],
      },
    ],
    actions: [
      { label: "See events", href: "/events", variant: "ink" },
      { label: "Register your interest", href: "/register", variant: "outline" },
    ],
  },

  partnerships: {
    eyebrow: "Partnerships",
    title: "Build a track with us",
    lede:
      "We work with teams, institutions and employers who want learning tied to real work rather than generic content libraries.",
    sections: [
      {
        heading: "What a partnership can be",
        bullets: [
          "A private cohort on an existing course track",
          "A custom path built around your stack or process",
          "Workshops and hackathons with your problems as the brief",
          "Internship and hiring pipelines with shared review",
        ],
      },
      {
        heading: "How we start",
        body: [
          "A short scoping conversation, a written outline of outcomes and constraints, then a pilot. Success is measured against the outcome you named, not hours watched.",
        ],
      },
    ],
    actions: [{ label: "Talk to the team", href: "/support", variant: "ink" }],
    note: "Partnership terms are agreed per engagement; no standard pricing is published.",
  },

  "executive-education": {
    eyebrow: "Executive education",
    title: "Short, applied programmes for working teams",
    lede:
      "Intensive programmes for people who need to make decisions about technology, data and product — not become full-time engineers.",
    sections: [
      {
        heading: "Designed around decisions",
        body: [
          "Sessions focus on what a decision-maker needs: how a system works, what it costs, where it fails, and which questions to ask the team building it.",
        ],
        bullets: [
          "Applied sessions with worked examples",
          "Case discussion drawn from real constraints",
          "Short assignments between sessions",
          "A closing brief you can take back to your team",
        ],
      },
      {
        heading: "Availability",
        body: [
          "Executive programmes are planned and not yet scheduled. Dates, format and pricing will be published here when they are confirmed.",
        ],
      },
    ],
    actions: [
      { label: "Browse courses", href: "/courses", variant: "ink" },
      { label: "Register interest", href: "/support", variant: "outline" },
    ],
    note: "No executive programme is currently open for enrolment.",
  },

  degrees: {
    eyebrow: "Degrees",
    title: "Degrees are not offered yet",
    lede:
      "L-ARC currently publishes courses and learning paths. Accredited degree programmes require a partner institution and accreditation, and neither is in place — so nothing here is advertised as a degree.",
    sections: [
      {
        heading: "What exists today",
        bullets: [
          "Self-paced courses across five subjects",
          "Learning paths that combine several courses",
          "Workshops, live classes and mentorship",
        ],
      },
      {
        heading: "Why this page exists",
        body: [
          "Rather than remove the route or fill it with placeholder programmes, this page states the position plainly: no degree is offered, no credit is awarded, and no accreditation claim is made.",
        ],
      },
    ],
    actions: [
      { label: "See what is available", href: "/courses", variant: "ink" },
      { label: "Learning paths", href: "/courses/learning-paths", variant: "outline" },
    ],
  },

  "app-mobile": {
    eyebrow: "Mobile",
    title: "The app is in development",
    lede:
      "The L-ARC mobile app is being built for short sessions: pick up a lesson, review a concept, run a quick exercise. It is not published on any store yet.",
    sections: [
      {
        heading: "Planned for the first release",
        bullets: [
          "Continue a lesson across devices",
          "Offline downloads for lessons and readings",
          "Live class reminders",
          "Sandbox access from phone and tablet",
        ],
      },
      {
        heading: "Status",
        body: [
          "There is no App Store or Google Play listing. Store links will appear on this page when a build is actually available — not before.",
        ],
      },
    ],
    actions: [
      { label: "Register your interest", href: "/register", variant: "ink" },
      { label: "Use the web platform", href: "/courses", variant: "outline" },
    ],
  },

  blog: {
    eyebrow: "Blog",
    title: "Writing, when there is something to say",
    lede:
      "Guides on learning programming, preparing for hackathons and presenting your work. No placeholder articles: the first pieces are being written now.",
    sections: [
      {
        heading: "What will be published",
        bullets: [
          "How to learn programming without collecting tutorials",
          "Preparing for a hackathon when you are still learning",
          "Presenting project work so it reads as evidence",
          "Choosing what to learn next after a first course",
        ],
      },
      {
        heading: "Until then",
        body: [
          "The course catalogue and the platform pages are the best description of what L-ARC does. When articles are published, they will appear here with a date and an author.",
        ],
      },
    ],
    actions: [{ label: "Browse courses", href: "/courses", variant: "ink" }],
  },

  support: {
    eyebrow: "Support",
    title: "How can we help?",
    lede:
      "Answers to the questions we are asked most, and a route to a person when the answer is not here.",
    sections: [
      {
        heading: "Contact",
        body: [
          "Write to jaydeepprajapati30941@gmail.com for support, enrolment questions or partnership enquiries. Every message goes to that inbox and is answered from it.",
        ],
      },
    ],
    faq: [
      {
        q: "Is L-ARC free?",
        a: "Registration is free. Individual courses and programmes will be priced separately; pricing is not published yet, so nothing is charged today.",
      },
      {
        q: "Are the courses live?",
        a: "Courses are being prepared for the first cohorts. The catalogue on this site shows the subjects and course structure; enrolment opens when a course is ready.",
      },
      {
        q: "Do I get a certificate?",
        a: "Courses are designed to end with a project and an assessment, and you keep a record of what you completed. Formal accreditation is not claimed.",
      },
      {
        q: "Is the mobile app available?",
        a: "Not yet. The app is in development and has no store listing.",
      },
      {
        q: "Can my team get a private cohort?",
        a: "Yes, that is what L-ARC for Business is for. Engagement starts with a scoping conversation about the skills gap.",
      },
      {
        q: "How do I teach on L-ARC?",
        a: "Instructor applications are not open yet. The instructor page describes what publishing involves.",
      },
    ],
    actions: [
      { label: "Register your interest", href: "/register", variant: "ink" },
      { label: "Read about the platform", href: "/platform/how-it-works", variant: "outline" },
    ],
    note: "Support is handled by email at jaydeepprajapati30941@gmail.com.",
  },

  events: {
    eyebrow: "Events",
    title: "Upcoming events",
    lede: "Workshops, hackathons and live classes appear here once a date is confirmed.",
    sections: [
      {
        heading: "Nothing scheduled right now",
        body: [
          "No events are currently on the calendar. Sessions are announced to registered learners first, then published here with a date, format and what you will leave with.",
        ],
      },
    ],
    actions: [
      { label: "Get announcements", href: "/register", variant: "ink" },
      { label: "See live classes", href: "/features/live-classes", variant: "outline" },
    ],
  },

  testimonials: {
    eyebrow: "Learner stories",
    title: "Stories, published with permission",
    lede:
      "We are onboarding our first cohorts. Learner stories will appear here as they are completed — in the learner's own words, with their consent.",
    sections: [
      {
        heading: "Why this page is empty",
        body: [
          "Reviews written before anyone has taken a course are not evidence of anything. This page stays empty until there are real learners who agree to be quoted.",
        ],
      },
    ],
    actions: [{ label: "Join the first cohort", href: "/register", variant: "ink" }],
  },

  "legal/terms": {
    eyebrow: "Legal",
    title: "Terms of use",
    lede:
      "These terms cover use of this website and the L-ARC platform. They are being finalised ahead of public enrolment.",
    sections: [
      {
        heading: "Status of this document",
        body: [
          "This is a working draft. It does not yet name the operating entity, jurisdiction or governing law because those details are being confirmed. It should not be relied on as a final agreement.",
        ],
      },
      {
        heading: "Using the site",
        bullets: [
          "Content is provided for learning and information",
          "Accounts must be created with accurate details",
          "Course materials may not be redistributed commercially",
          "Abuse of the platform or other learners ends access",
        ],
      },
      {
        heading: "Changes",
        body: [
          "These terms will be replaced with a final version, including entity details and a contact address, before any paid enrolment opens.",
        ],
      },
    ],
    note: "Draft — not legal advice, and not a final agreement.",
  },

  "legal/privacy": {
    eyebrow: "Legal",
    title: "Privacy policy",
    lede:
      "What this website collects, why, and what it does not do. Being finalised alongside the platform's account system.",
    sections: [
            {
        heading: "What this site collects now",
        bullets: [
          "If you register your interest: the name and email address you enter",
          "That entry is stored in a Cloudflare D1 database operated for this site",
          "The email is used to contact you about enrolment and platform updates",
          "No analytics or advertising trackers are installed",
          "No passwords are collected, because accounts are not open yet",
        ],
      },

      {
        heading: "What will be collected at launch",
        body: [
          "Account details, course progress, submissions and support messages will be stored to run the service. The policy will state retention periods, processors and how to request deletion before enrolment opens.",
        ],
      },

      {
        heading: "Your control",
        body: [
          "You can ask for your registration to be removed at any time by replying to any email you receive from L-ARC, or by writing to jaydeepprajapati30941@gmail.com. A self-service deletion and export route will be published with the account system.",
        ],
      },
    ],
    note: "Draft — contact for data requests: jaydeepprajapati30941@gmail.com. The final policy will name the data controller.",
  },

  "legal/cookies": {
    eyebrow: "Legal",
    title: "Cookies",
    lede:
      "This site does not set advertising or analytics cookies. What is stored, and why, is listed below.",
    sections: [
      {
        heading: "What is stored",
        bullets: [
          "No analytics cookies",
          "No advertising or third-party tracking cookies",
          "Only strictly necessary storage once accounts exist",
        ],
      },
      {
        heading: "The registration form",
        body: [
          "Registering your interest sends your name and email to this site's server, where they are stored in a database so we can contact you. No cookie is set by that form, and the sign-in form does not submit anything because accounts are not live.",
        ],
      },
    ],
    note: "Draft — will be updated if analytics or account sessions are introduced.",
  },

  "legal/accessibility": {
    eyebrow: "Legal",
    title: "Accessibility",
    lede:
      "The platform is built with keyboard navigation, visible focus states, semantic headings and reduced-motion support. This statement records where it stands.",
    sections: [
      {
        heading: "What is in place",
        bullets: [
          "Semantic landmarks and heading order",
          "Visible focus rings on interactive elements",
          "Reduced-motion support for animated sections",
          "Text contrast checked against the design tokens",
          "Form fields with programmatic labels",
        ],
      },
      {
        heading: "Known gaps",
        body: [
          "A full audit against WCAG 2.2 AA has not been completed. Mobile layouts below 757px and the sandbox interface still need review. Findings will be published here.",
        ],
      },
    ],
    note: "Draft — an audit report will replace this summary.",
  },

  "legal/refund": {
    eyebrow: "Legal",
    title: "Refunds",
    lede:
      "No payment is taken on this site today. A refund policy will be published before any paid enrolment opens.",
    sections: [
      {
        heading: "Current position",
        body: [
          "Registration is free and no paid product is available, so there is nothing to refund. Any page describing a price is describing a planned offering, not a live charge.",
        ],
      },
      {
        heading: "What the policy will cover",
        bullets: [
          "The window in which a refund can be requested",
          "How access is affected after a refund",
          "How cohort-based programmes are handled",
          "The process and expected response time",
        ],
      },
    ],
    note: "Draft — no refund terms apply until paid enrolment exists.",
  },

  "features/online-courses": {
    eyebrow: "Features · Courses",
    title: "Courses that assume you will do the work",
    lede:
      "Every course is built as a sequence of short lessons with exercises attached, so progress means you completed something rather than watched something.",
    sections: [
      {
        heading: "Structure",
        bullets: [
          "Short lessons with a single idea each",
          "Readings kept next to the lesson they support",
          "A check for understanding before moving on",
          "A project that closes the course",
        ],
      },
      {
        heading: "Pacing",
        body: [
          "Courses are self-paced by default, with scheduled live sessions for questions. Progress is saved across devices, so a short session still moves the course forward.",
        ],
      },
      {
        heading: "What you keep",
        body: [
          "Your exercises, projects and instructor feedback stay in your account after the course ends.",
        ],
      },
    ],
    actions: [{ label: "Browse courses", href: "/courses", variant: "ink" }],
  },

  "features/coding-sandbox": {
    eyebrow: "Features · Sandbox",
    title: "A code editor inside the lesson",
    lede:
      "The sandbox runs in the browser, so the first exercise starts immediately — no installs, no environment setup, no version mismatches.",
    sections: [
      {
        heading: "What it does",
        bullets: [
          "Write and run code without leaving the lesson",
          "See output and errors next to the exercise",
          "Save work to your account as you go",
          "Start from a working example when you are stuck",
        ],
      },
      {
        heading: "Limits, stated plainly",
        body: [
          "A browser sandbox is not a production environment. Long-running jobs, large datasets and system-level work need your own machine; the course says so where it matters.",
        ],
      },
    ],
    actions: [
      { label: "See courses", href: "/courses", variant: "ink" },
      { label: "All features", href: "/features", variant: "outline" },
    ],
  },

  "features/ai-doubt": {
    eyebrow: "Features · AI help",
    title: "Help that explains, not answers",
    lede:
      "AI assistance is available for the moment a concept will not click — as an explanation and a worked example, not a finished answer to paste.",
    sections: [
      {
        heading: "How it is used",
        bullets: [
          "Ask about a concept covered in the current lesson",
          "Get a second explanation and a smaller example",
          "Ask for a hint on an exercise instead of the solution",
          "Escalate to an instructor when the answer is still unclear",
        ],
      },
      {
        heading: "What it will not do",
        body: [
          "It will not complete graded submissions for you, and it is not a substitute for instructor feedback on project work.",
        ],
      },
      {
        heading: "Your data",
        body: [
          "Questions are tied to the lesson context. The privacy policy will state what is retained for improving explanations before this feature is enabled for learners.",
        ],
      },
    ],
    note: "AI assistance is part of the platform design and is not enabled on this site yet.",
  },

  "features/contests": {
    eyebrow: "Features · Contests",
    title: "Contests that test the work, not the trivia",
    lede:
      "Short, timed challenges judged on the result: a working solution, a clear explanation and code someone else can read.",
    sections: [
      {
        heading: "How a contest runs",
        bullets: [
          "A brief and a fixed time window",
          "Submission through the same sandbox you learn in",
          "Review against stated criteria, published with the brief",
          "Feedback on every submission, not just the winner",
        ],
      },
      {
        heading: "Why they exist",
        body: [
          "A deadline is the fastest way to find out whether a concept is understood. Contests also produce portfolio work with a date attached.",
        ],
      },
    ],
    note: "No contest is scheduled at the moment. Dates are announced on the events page.",
    actions: [
      { label: "See events", href: "/events", variant: "ink" },
      { label: "All features", href: "/features", variant: "outline" },
    ],
  },

  "features/workshops-hackathons": {
    eyebrow: "Features · Workshops",
    title: "Workshops and hackathons with a real brief",
    lede:
      "A workshop ends with one working artifact. A hackathon ends with a reviewed project and feedback you can act on.",
    sections: [
      {
        heading: "Workshops",
        body: [
          "A single outcome, a short session and follow-up exercises: deploy a page, train a small model, review a prototype. Materials and notes are published afterwards.",
        ],
      },
      {
        heading: "Hackathons",
        bullets: [
          "A brief and a time window, announced in advance",
          "Mentors available during the build",
          "A short review at the end with written feedback",
          "Work that stays in your portfolio",
        ],
      },
    ],
    note: "Nothing is scheduled yet. Announcements go to registered learners first.",
    actions: [
      { label: "Register your interest", href: "/register", variant: "ink" },
      { label: "See live classes", href: "/features/live-classes", variant: "outline" },
    ],
  },
};

export function pageContent(slug: string): PageContent {
  const page = PAGES[slug];
  if (!page) {
    throw new Error(`Unknown page content: ${slug}`);
  }
  return page;
}
