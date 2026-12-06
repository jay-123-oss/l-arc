export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Instructor {
  id: string;
  name: string;
  headline: string;
  bio: string;
  expertise: string[];
  status: "approved" | "pending" | "rejected";
  email: string;
  links?: { label: string; url: string }[];
  initials: string;
  accent: string;
}

export interface CourseModule {
  title: string;
  lessons: string[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: string;
  level: CourseLevel;
  summary: string;
  description: string;
  outcomes: string[];
  prerequisites: string[];
  modules: CourseModule[];
  instructorId: string;
  language: string;
  duration: string;
  certification: boolean;
  price: number | null; // null = free
  status: "published" | "draft" | "archived";
  featured: boolean;
  faqs: { q: string; a: string }[];
  updatedAt: string;
}

export type EventType = "Workshop" | "Hackathon" | "Live Class" | "Contest";

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  type: EventType;
  description: string;
  startsAt: string; // ISO
  endsAt: string;
  mode: "Online" | "On campus" | "Hybrid";
  location: string;
  eligibility: string;
  registrationDeadline: string;
  organizer: string;
  agenda: string[];
  teamBased: boolean;
  teamSize?: string;
  seats?: number;
  status: "published" | "draft" | "completed";
  results?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  status: "published" | "draft";
  featured: boolean;
}

export interface Story {
  id: string;
  name: string;
  role: string;
  context: string;
  journey: string;
  outcome: string;
  verified: boolean;
  publishedAt: string;
  initials: string;
}

export type EnquiryKind =
  | "general"
  | "student"
  | "instructor-application"
  | "partnership"
  | "technical";

export interface Enquiry {
  id: string;
  kind: EnquiryKind;
  name: string;
  email: string;
  organisation?: string;
  subject: string;
  message: string;
  meta?: Record<string, string>;
  status: "new" | "in-review" | "resolved" | "rejected";
  createdAt: string;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  name: string;
  email: string;
  teamName?: string;
  organisation?: string;
  createdAt: string;
}

export interface FeatureInfo {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  problem: string;
  howItWorks: string[];
  capabilities: string[];
  studentBenefits: string[];
  instructorBenefits: string[];
  related: string[];
  icon: string;
  group: "learning" | "practice" | "community";
}

export interface PlanInfo {
  id: string;
  name: string;
  target: string;
  price: string;
  cadence: string;
  included: string[];
  limits: string[];
  cta: string;
  featured: boolean;
  statusNote?: string;
}

export interface PageRecord {
  id: string;
  slug: string;
  title: string;
  status: "published" | "draft";
  updatedAt: string;
  sections: string[];
}
