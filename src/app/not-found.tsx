import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex min-h-[62vh] items-center justify-center px-5 py-20">
      <div className="max-w-md text-center">
        <p className="font-mono text-[0.78rem] tracking-widest text-teal-700">404</p>
        <h1 className="display-md mt-3 text-ink-950">This page does not exist</h1>
        <p className="mt-3 text-[0.94rem] leading-relaxed text-[#5f5f5f]">
          The link may be out of date, or the content may have moved. The catalogue and events are
          always the best places to pick up the trail.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/courses" className="rounded-full bg-teal-600 px-5 py-2.5 text-[0.86rem] font-medium text-white hover:bg-teal-700">
            Browse courses
          </Link>
          <Link href="/" className="rounded-full border border-[#e8e8e5] px-5 py-2.5 text-[0.86rem] font-medium text-ink-900 hover:border-teal-300">
            Back to home
          </Link>
          <Link href="/help" className="rounded-full px-5 py-2.5 text-[0.86rem] font-medium text-[#5f5f5f] hover:text-teal-700">
            Help Center
          </Link>
        </div>
      </div>
    </div>
  );
}
