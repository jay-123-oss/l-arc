import Link from "next/link";

/** Segment-level 404 for course URLs that are unpublished or do not exist. */
export default function CourseNotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5 py-16">
      <div className="max-w-md text-center">
        <p className="font-mono text-[0.78rem] tracking-widest text-teal-700">404</p>
        <h1 className="display-md mt-3 text-ink-950">This course is not available</h1>
        <p className="mt-3 text-[0.94rem] leading-relaxed text-[#5f5f5f]">
          The course may have been unpublished, renamed, or the link may be out of date. The
          catalogue always has the current list.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/courses" className="rounded-full bg-teal-600 px-5 py-2.5 text-[0.86rem] font-medium text-white hover:bg-teal-700">
            Browse courses
          </Link>
          <Link href="/contact?kind=student" className="rounded-full border border-[#e8e8e5] px-5 py-2.5 text-[0.86rem] font-medium text-ink-900 hover:border-teal-300">
            Ask support
          </Link>
        </div>
      </div>
    </div>
  );
}
