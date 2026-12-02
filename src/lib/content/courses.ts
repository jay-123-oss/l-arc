export type Course = {
  id: string;
  title: string;
  org: string;
  type: "Course" | "Professional Certificate" | "MicroMasters" | "Executive Education";
  subject: string;
  meta: string;
  icon: "brain" | "code" | "chart" | "briefcase" | "palette" | "pulse";
  from: string;
  to: string;
};

export const COURSE_TABS = [
  "Artificial Intelligence",
  "Computer Science",
  "Data Science",
  "Business",
  "Design",
] as const;

export type CourseTab = (typeof COURSE_TABS)[number];

/**
 * Default catalogue for the homepage course explorer.
 * Titles are generic L-ARC descriptions, not confirmed offerings. Replace with
 * the verified catalogue before launch (see docs/L-ARC_Information_Gaps.md Q7).
 */
export const COURSES: Course[] = [
  // Artificial Intelligence
  {
    id: "ai-1",
    title: "Artificial Intelligence Foundations",
    org: "L-ARC",
    type: "Course",
    subject: "Artificial Intelligence",
    meta: "Self-paced · Beginner",
    icon: "brain",
    from: "#00474f",
    to: "#0a7a72",
  },
  {
    id: "ai-2",
    title: "Applied Machine Learning",
    org: "L-ARC",
    type: "Course",
    subject: "Artificial Intelligence",
    meta: "Self-paced · Intermediate",
    icon: "brain",
    from: "#2b1d4f",
    to: "#6b3fa0",
  },
  {
    id: "ai-3",
    title: "Generative AI for Business",
    org: "L-ARC",
    type: "Course",
    subject: "Artificial Intelligence",
    meta: "Self-paced · Advanced",
    icon: "briefcase",
    from: "#7a211c",
    to: "#c4472f",
  },

  // Computer Science
  {
    id: "cs-1",
    title: "Programming Foundations with Python",
    org: "L-ARC",
    type: "Course",
    subject: "Computer Science",
    meta: "Self-paced · Beginner",
    icon: "code",
    from: "#003a4a",
    to: "#0d6c8a",
  },
  {
    id: "cs-2",
    title: "Full-Stack Web Development",
    org: "L-ARC",
    type: "Course",
    subject: "Computer Science",
    meta: "Self-paced · Intermediate",
    icon: "code",
    from: "#232a4d",
    to: "#3f5fbd",
  },
  {
    id: "cs-3",
    title: "Algorithms and Data Structures",
    org: "L-ARC",
    type: "Course",
    subject: "Computer Science",
    meta: "Self-paced · Advanced",
    icon: "code",
    from: "#123a33",
    to: "#2f7d5b",
  },

  // Data Science
  {
    id: "ds-1",
    title: "Data Science Foundations",
    org: "L-ARC",
    type: "Course",
    subject: "Data Science",
    meta: "Self-paced · Beginner",
    icon: "chart",
    from: "#3a2c05",
    to: "#a97a12",
  },
  {
    id: "ds-2",
    title: "Applied Statistics with Python",
    org: "L-ARC",
    type: "Course",
    subject: "Data Science",
    meta: "Self-paced · Intermediate",
    icon: "chart",
    from: "#06304a",
    to: "#1d7aa8",
  },
  {
    id: "ds-3",
    title: "Data Analytics for Decisions",
    org: "L-ARC",
    type: "Course",
    subject: "Data Science",
    meta: "Self-paced · Intermediate",
    icon: "chart",
    from: "#4a1f33",
    to: "#a8396a",
  },

  // Business
  {
    id: "biz-1",
    title: "Business Management Foundations",
    org: "L-ARC",
    type: "Course",
    subject: "Business",
    meta: "Self-paced · Beginner",
    icon: "briefcase",
    from: "#12322b",
    to: "#3d7a5a",
  },
  {
    id: "biz-2",
    title: "Strategy for Emerging Leaders",
    org: "L-ARC",
    type: "Course",
    subject: "Business",
    meta: "Self-paced · Advanced",
    icon: "briefcase",
    from: "#412c10",
    to: "#9c6b21",
  },
  {
    id: "biz-3",
    title: "Product Management in Practice",
    org: "L-ARC",
    type: "Course",
    subject: "Business",
    meta: "Self-paced · Intermediate",
    icon: "briefcase",
    from: "#2a2e4d",
    to: "#5a5fb0",
  },

  // Design
  {
    id: "des-1",
    title: "UI/UX: Research to Prototype",
    org: "L-ARC",
    type: "Course",
    subject: "Design",
    meta: "Self-paced · Beginner",
    icon: "palette",
    from: "#4a1a3d",
    to: "#b0468c",
  },
  {
    id: "des-2",
    title: "Design Systems and Interface Craft",
    org: "L-ARC",
    type: "Course",
    subject: "Design",
    meta: "Self-paced · Intermediate",
    icon: "palette",
    from: "#083444",
    to: "#2a7f9c",
  },
  {
    id: "des-3",
    title: "Accessible Product Design",
    org: "L-ARC",
    type: "Course",
    subject: "Design",
    meta: "Self-paced · All levels",
    icon: "palette",
    from: "#3c2a0c",
    to: "#96601a",
  },
];

export function coursesBySubject(subject: string) {
  return COURSES.filter((c) => c.subject === subject);
}
