import Link from "next/link";
import { LogoMark } from "@/components/site-header";
import { Alert } from "@/components/icons";

/** Shown when a session cookie exists but fails verification (forged or expired). */
export function SessionExpired() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-sand-50 px-5">
      <div className="w-full max-w-sm rounded-2xl border border-[#e8e8e5] bg-white p-6 text-center">
        <div className="flex justify-center">
          <LogoMark size={34} />
        </div>
        <p className="mt-4 flex items-center justify-center gap-2 text-[1rem] font-semibold text-ink-950">
          <Alert width={15} height={15} className="text-[#b8862f]" />
          Session expired
        </p>
        <p className="mt-2 text-[0.85rem] leading-relaxed text-[#5f5f5f]">
          Your administrative session is no longer valid. Sign in again to continue.
        </p>
        <Link
          href="/admin"
          className="mt-5 inline-flex items-center justify-center rounded-full bg-teal-600 px-5 py-2.5 text-[0.86rem] font-medium text-white hover:bg-teal-700"
        >
          Sign in again
        </Link>
      </div>
    </div>
  );
}
