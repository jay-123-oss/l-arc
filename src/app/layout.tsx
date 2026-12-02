import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "L-ARC | Learn the skills. Build the proof.",
  description:
    "L-ARC is a digital learning platform combining structured courses, live classes, hands-on practice and instructor support for students, instructors and organizations.",
  keywords: [
    "L-ARC",
    "online learning",
    "coding courses",
    "live classes",
    "coding sandbox",
    "mentorship",
    "AI doubt solving",
  ].join(", "),
  openGraph: {
    title: "L-ARC — a digital learning ecosystem",
    description:
      "Courses, live classes, workshops and a coding sandbox in one place. Learn deeply, build visibly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-paper text-body antialiased">
        {children}
      </body>
    </html>
  );
}
