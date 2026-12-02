import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="shell flex flex-col items-start py-20 sm:py-24">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-teal">
          404
        </p>
        <h1 className="display mt-3 max-w-[20ch] text-ink">
          This page does not exist
        </h1>
        <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink/80">
          The link may be out of date, or the page may not be published yet. The
          course catalogue is the best place to start.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/courses" className="btn btn-ink">
            Browse courses
          </Link>
          <Link href="/" className="btn btn-outline">
            Go to the homepage
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
