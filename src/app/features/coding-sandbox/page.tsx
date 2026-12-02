import type { Metadata } from "next";
import { ContentPage } from "@/components/layout/content-page";
import { pageContent } from "@/lib/content/pages";

const page = pageContent("features/coding-sandbox");

export const metadata: Metadata = {
  title: `${page.title} | L-ARC`,
  description: page.lede,
};

export default function Page() {
  return <ContentPage slug="features/coding-sandbox" />;
}
