import type { Metadata } from "next";
import { store } from "@/lib/store";
import { EnquiriesAdmin } from "@/components/admin/enquiries-admin";

export const metadata: Metadata = { title: "Enquiries · Admin", robots: { index: false } };



export default function AdminEnquiriesPage() {
  return <EnquiriesAdmin rows={store().enquiries} />;
}
