import type { Metadata } from "next";
import { store } from "@/lib/store";
import { PagesAdmin } from "@/components/admin/pages-admin";

export const metadata: Metadata = { title: "Pages · Admin", robots: { index: false } };



export default function AdminPagesPage() {
  return <PagesAdmin rows={store().pages} />;
}
