export const site = {
  name: "L-ARC",
  legalName: "L-ARC Learning",
  tagline: "Learn Beyond Boundaries. Build Beyond Possibilities.",
  description:
    "L-ARC connects structured courses, practical sandbox practice, live instruction, and collaborative events into one learning ecosystem — public on the web, hands-on in the app.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://l-arc.example.com",
  email: "hello@l-arc.example.com",
  appStoreUrl: null as string | null,
  playStoreUrl: null as string | null,
} as const;

/** Primary navigation. `columns` render as a mega-menu; plain links do not. */
export const nav = [
  { label: "Platform", href: "/platform" },
  {
    label: "Features",
    href: "/features",
    columns: [
      {
        title: "Learning",
        links: [
          { label: "Online Courses", href: "/features/online-courses", desc: "Structured modules with outcomes" },
          { label: "Live Classes", href: "/features/live-classes", desc: "Scheduled sessions with instructors" },
          { label: "AI Doubt Solving", href: "/features/ai-doubt-solving", desc: "Contextual help inside lessons" },
        ],
      },
      {
        title: "Practice",
        links: [
          { label: "Practical Sandbox", href: "/features/practical-sandbox", desc: "Run code in the lesson" },
          { label: "Coding Contests", href: "/features/coding-contests", desc: "Timed problems and editorials" },
          { label: "Workshops", href: "/features/workshops", desc: "Focused single-topic sessions" },
          { label: "Hackathons", href: "/features/hackathons", desc: "Team-based building events" },
        ],
      },
      {
        title: "Community",
        links: [
          { label: "Learning Community", href: "/features/learning-community", desc: "Course discussion spaces" },
          { label: "One-to-One", href: "/features/one-to-one-interaction", desc: "Direct time with instructors" },
        ],
      },
    ],
  },
  {
    label: "Explore",
    href: "/courses",
    columns: [
      {
        title: "Discover",
        links: [
          { label: "All Courses", href: "/courses", desc: "Public catalogue" },
          { label: "Events & Contests", href: "/events", desc: "Workshops and hackathons" },
          { label: "Knowledge Hub", href: "/knowledge-hub", desc: "Articles and guides" },
        ],
      },
      {
        title: "Proof",
        links: [
          { label: "Success Stories", href: "/success-stories", desc: "Verified learner outcomes" },
          { label: "Pricing", href: "/pricing", desc: "Plans and access" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "/knowledge-hub",
    columns: [
      {
        title: "Learn",
        links: [
          { label: "Knowledge Hub", href: "/knowledge-hub", desc: "Articles by instructors" },
          { label: "Success Stories", href: "/success-stories", desc: "Verified outcomes" },
          { label: "Events", href: "/events", desc: "Workshops and hackathons" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Help Center", href: "/help", desc: "Answers and troubleshooting" },
          { label: "Contact", href: "/contact", desc: "Talk to the right team" },
          { label: "Mobile App", href: "/mobile-app", desc: "Download and install" },
        ],
      },
    ],
  },
  { label: "For Students", href: "/students" },
  { label: "For Instructors", href: "/instructors" },
  {
    label: "About",
    href: "/about",
    columns: [
      {
        title: "L-ARC",
        links: [
          { label: "About Us", href: "/about", desc: "Story, mission and vision" },
          { label: "Security & Trust", href: "/security", desc: "Data protection practices" },
          { label: "Partnerships", href: "/partnerships", desc: "Colleges and organisations" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Help Center", href: "/help", desc: "FAQ and troubleshooting" },
          { label: "Contact", href: "/contact", desc: "Talk to the right team" },
          { label: "Mobile App", href: "/mobile-app", desc: "Download and install" },
        ],
      },
    ],
  },
] as const;

export const footer = {
  platform: [
    { label: "Platform", href: "/platform" },
    { label: "Features", href: "/features" },
    { label: "Courses", href: "/courses" },
    { label: "Events", href: "/events" },
    { label: "Pricing", href: "/pricing" },
    { label: "Mobile App", href: "/mobile-app" },
  ],
  learn: [
    {
    label: "Resources",
    href: "/knowledge-hub",
    columns: [
      {
        title: "Learn",
        links: [
          { label: "Knowledge Hub", href: "/knowledge-hub", desc: "Articles by instructors" },
          { label: "Success Stories", href: "/success-stories", desc: "Verified outcomes" },
          { label: "Events", href: "/events", desc: "Workshops and hackathons" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Help Center", href: "/help", desc: "Answers and troubleshooting" },
          { label: "Contact", href: "/contact", desc: "Talk to the right team" },
          { label: "Mobile App", href: "/mobile-app", desc: "Download and install" },
        ],
      },
    ],
  },
  { label: "For Students", href: "/students" },
    { label: "For Instructors", href: "/instructors" },
    { label: "Knowledge Hub", href: "/knowledge-hub" },
    { label: "Success Stories", href: "/success-stories" },
    { label: "Help Center", href: "/help" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Partnerships", href: "/partnerships" },
    { label: "Security", href: "/security" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/legal/privacy" },
    { label: "Terms of Service", href: "/legal/terms" },
    { label: "Cookie Policy", href: "/legal/cookies" },
    { label: "Refund Policy", href: "/legal/refunds" },
  ],
};
