/** Shared review-queue row used by the admin CMS. */

export interface ReviewItem {
  id: string;
  kind: "instructor-application" | "partnership" | "student" | "general" | "technical";
  name: string;
  email: string;
  subject: string;
  status: "new" | "in-review" | "resolved" | "rejected";
  createdAt: string;
}
