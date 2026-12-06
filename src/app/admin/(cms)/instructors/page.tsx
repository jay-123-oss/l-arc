import type { Metadata } from "next";
import { store } from "@/lib/store";
import { InstructorsAdmin } from "@/components/admin/instructors-admin";

export const metadata: Metadata = { title: "Instructors · Admin", robots: { index: false } };



export default function AdminInstructorsPage() {
  return <InstructorsAdmin rows={store().instructors} />;
}
