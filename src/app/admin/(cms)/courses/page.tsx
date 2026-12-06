import type { Metadata } from "next";
import { store } from "@/lib/store";
import { CoursesAdmin } from "@/components/admin/courses-admin";

export const metadata: Metadata = { title: "Courses · Admin", robots: { index: false } };



export default function AdminCoursesPage() {
  const s = store();
  return (
    <CoursesAdmin
      rows={s.courses}
      instructorOptions={s.instructors.map((i) => ({ value: i.id, label: `${i.name} (${i.status})` }))}
    />
  );
}
