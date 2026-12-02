import * as React from "react";
import { AnnouncementBar } from "@/components/sections/announcement-bar";
import { Header } from "@/components/navigation/header";
import Footer from "@/components/layout/footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
