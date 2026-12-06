import type { Metadata } from "next";
import { store } from "@/lib/store";
import { ArticlesAdmin } from "@/components/admin/articles-admin";

export const metadata: Metadata = { title: "Articles · Admin", robots: { index: false } };



export default function AdminArticlesPage() {
  return <ArticlesAdmin rows={store().articles} />;
}
