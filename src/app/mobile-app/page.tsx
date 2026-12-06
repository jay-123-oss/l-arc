import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHead } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { PhoneFrame, ScreenCourse, ScreenProgress, ScreenContest } from "@/components/ui/device";
import { site } from "@/lib/site";
import { Check, Alert, Phone, Play, Layers, Terminal, AI, Video, Trophy } from "@/components/icons";

export const metadata: Metadata = {
  title: "Mobile App",
  description:
    "Download the L-ARC mobile application: courses, sandbox, live sessions, contests and progress. System requirements and installation guide.",
  alternates: { canonical: "/mobile-app" },
};

const appFeatures = [
  { t: "Structured lessons", d: "Video, notes and exercises in the order they were designed.", icon: Play },
  { t: "Practical sandbox", d: "Run exercises without installing anything.", icon: Terminal },
  { t: "AI doubt solving", d: "Ask inside the lesson; escalate to your instructor.", icon: AI },
  { t: "Live classes", d: "Join scheduled sessions and ask questions live.", icon: Video },
  { t: "Contests and events", d: "Timed problems, leaderboards and hackathon updates.", icon: Trophy },
  { t: "Progress tracking", d: "Per-lesson and per-outcome, synced across devices.", icon: Layers },
];

export default function MobileAppPage() {
  const available = Boolean(site.appStoreUrl || site.playStoreUrl);

  return (
    <>
      <PageHero
        eyebrow="Mobile application"
        title="The protected learning experience"
        lede="Everything that requires an account — lessons, the sandbox, live sessions, contests and progress — lives in the app. This page is how you get it."
        trail={[{ label: "Mobile App" }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/mobile-app#install" size="lg">
            <Phone width={15} height={15} />
            Installation guide
          </ButtonLink>
          <ButtonLink href="/platform" variant="secondary" size="lg">
            Website vs app
          </ButtonLink>
        </div>
      </PageHero>

      {/* Showcase */}
      <Section tone="white">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHead
              eyebrow="What is inside"
              title="Built around doing, not watching"
              lede="The app assumes you will be running code, not just reading about it — so the sandbox sits one tap away from every lesson."
            />
            <div className="mt-9 grid gap-x-6 gap-y-6 sm:grid-cols-2">
              {appFeatures.map((f, i) => {
                const Icon = f.icon;
                return (
                  <Reveal key={f.t} delay={i * 45}>
                    <div className="flex gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700">
                        <Icon width={15} height={15} />
                      </span>
                      <div>
                        <p className="text-[0.9rem] font-semibold text-ink-950">{f.t}</p>
                        <p className="mt-0.5 text-[0.82rem] leading-relaxed text-[#5f5f5f]">{f.d}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delay={80} className="flex justify-center gap-3">
            <PhoneFrame className="h-[24rem] w-[12rem]" tilt={-4}>
              <ScreenCourse />
            </PhoneFrame>
            <PhoneFrame className="mt-10 h-[24rem] w-[12rem]" tilt={4}>
              <ScreenProgress />
            </PhoneFrame>
          </Reveal>
        </div>
      </Section>

      {/* Download / availability */}
      <Section tone="sand" id="install">
        <SectionHead
          eyebrow="Get the app"
          title="Availability and installation"
          lede="Release status is stated honestly below. Where builds are not yet public, the route to access is enrolment."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {/* Android */}
          <Reveal>
            <div className="flex h-full flex-col rounded-2xl border border-[#e8e8e5] bg-white p-6">
              <div className="flex items-center justify-between">
                <p className="text-[0.95rem] font-semibold text-ink-950">Android</p>
                <span
                  className={[
                    "rounded-full px-2.5 py-0.5 text-[0.64rem] font-semibold uppercase tracking-wider",
                    site.playStoreUrl ? "bg-teal-50 text-teal-800" : "bg-sand-100 text-[#6b6b6b]",
                  ].join(" ")}
                >
                  {site.playStoreUrl ? "Available" : "Not yet public"}
                </span>
              </div>
              <p className="mt-3 flex-1 text-[0.85rem] leading-relaxed text-[#5f5f5f]">
                {site.playStoreUrl
                  ? "Install directly from Google Play."
                  : "The Android build is not on Google Play yet. Enrolled learners receive access instructions by email."}
              </p>
              <div className="mt-5">
                {site.playStoreUrl ? (
                  <ButtonLink href={site.playStoreUrl} className="w-full">
                    Open Google Play
                  </ButtonLink>
                ) : (
                  <ButtonLink href="/contact?kind=student&subject=Android+app+access" variant="secondary" className="w-full">
                    Request access
                  </ButtonLink>
                )}
              </div>
            </div>
          </Reveal>

          {/* iOS */}
          <Reveal delay={60}>
            <div className="flex h-full flex-col rounded-2xl border border-[#e8e8e5] bg-white p-6">
              <div className="flex items-center justify-between">
                <p className="text-[0.95rem] font-semibold text-ink-950">iOS</p>
                <span
                  className={[
                    "rounded-full px-2.5 py-0.5 text-[0.64rem] font-semibold uppercase tracking-wider",
                    site.appStoreUrl ? "bg-teal-50 text-teal-800" : "bg-sand-100 text-[#6b6b6b]",
                  ].join(" ")}
                >
                  {site.appStoreUrl ? "Available" : "Not yet public"}
                </span>
              </div>
              <p className="mt-3 flex-1 text-[0.85rem] leading-relaxed text-[#5f5f5f]">
                {site.appStoreUrl
                  ? "Install directly from the App Store."
                  : "The iOS build is not on the App Store yet. Enrolled learners receive access instructions by email."}
              </p>
              <div className="mt-5">
                {site.appStoreUrl ? (
                  <ButtonLink href={site.appStoreUrl} className="w-full">
                    Open App Store
                  </ButtonLink>
                ) : (
                  <ButtonLink href="/contact?kind=student&subject=iOS+app+access" variant="secondary" className="w-full">
                    Request access
                  </ButtonLink>
                )}
              </div>
            </div>
          </Reveal>

          {/* QR */}
          <Reveal delay={120}>
            <div className="flex h-full flex-col rounded-2xl bg-ink-950 p-6 text-white">
              <p className="text-[0.95rem] font-semibold">Scan to open this page</p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-white/55">
                Point your phone camera here to open the installation guide on mobile.
              </p>
              <div className="mt-5 flex items-center justify-center rounded-xl bg-white p-3">
                {/* Rendered QR placeholder: real QR is generated at deploy time from site.url */}
                <QrPlaceholder />
              </div>
              <p className="mt-3 text-center text-[0.68rem] text-white/55">{site.url}/mobile-app</p>
            </div>
          </Reveal>
        </div>

        {!available && (
          <Reveal className="mt-6">
            <div className="flex items-start gap-3 rounded-2xl border border-[#f0e0c0] bg-[#fffbf2] p-5">
              <Alert width={16} height={16} className="mt-0.5 shrink-0 text-[#b8862f]" />
              <div>
                <p className="text-[0.88rem] font-semibold text-[#8a6d2f]">Public store listings are pending</p>
                <p className="mt-1 max-w-[70ch] text-[0.82rem] leading-relaxed text-[#8a6d2f]/85">
                  We do not publish download buttons that lead nowhere. Until the store listings go
                  live, the app is distributed to enrolled learners directly. This page will carry
                  the real links the day they exist.
                </p>
              </div>
            </div>
          </Reveal>
        )}
      </Section>

      {/* Requirements */}
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="System requirements" title="What your device needs" />
            <div className="mt-7 overflow-hidden rounded-2xl border border-[#e8e8e5]">
              <table className="w-full text-left text-[0.86rem]">
                <thead className="bg-sand-50">
                  <tr>
                    <th className="px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-wider text-[#6b6b6b]">Platform</th>
                    <th className="px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-wider text-[#6b6b6b]">Minimum</th>
                    <th className="px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-wider text-[#6b6b6b]">Recommended</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ebebe6]">
                  <tr>
                    <td className="px-4 py-3 font-medium text-ink-900">Android</td>
                    <td className="px-4 py-3 text-[#5f5f5f]">Android 10</td>
                    <td className="px-4 py-3 text-[#5f5f5f]">Android 13+</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-ink-900">iOS</td>
                    <td className="px-4 py-3 text-[#5f5f5f]">iOS 16</td>
                    <td className="px-4 py-3 text-[#5f5f5f]">iOS 17+</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-ink-900">Storage</td>
                    <td className="px-4 py-3 text-[#5f5f5f]">250 MB free</td>
                    <td className="px-4 py-3 text-[#5f5f5f]">1 GB free</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-ink-900">Network</td>
                    <td className="px-4 py-3 text-[#5f5f5f]">3G</td>
                    <td className="px-4 py-3 text-[#5f5f5f]">4G / Wi-Fi</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <SectionHead eyebrow="Installation" title="Three steps" />
            <ol className="mt-7 space-y-4">
              {[
                ["Install the app", "Use the store link or the access link emailed to you after enrolment."],
                ["Sign in with your account", "The same account you created when enrolling. No separate registration."],
                ["Pick up where you left off", "Your course, lesson position and progress sync automatically."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-3.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink-950 text-[0.68rem] font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[0.92rem] font-semibold text-ink-950">{t}</p>
                    <p className="mt-1 text-[0.85rem] leading-relaxed text-[#5f5f5f]">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-7 rounded-2xl border border-[#e8e8e5] bg-sand-50 p-5">
              <p className="flex items-center gap-2 text-[0.86rem] font-semibold text-ink-950">
                <Check width={15} height={15} className="text-teal-600" />
                Having trouble installing?
              </p>
              <p className="mt-1.5 text-[0.83rem] leading-relaxed text-[#5f5f5f]">
                The Help Center covers the common causes — blocked installs, storage limits and
                sign-in issues.
              </p>
              <ButtonLink href="/help" variant="secondary" size="sm" className="mt-3.5">
                Open Help Center
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-sand-50 py-16">
        <div className="container-page">
          <div className="grid items-center gap-8 rounded-3xl bg-ink-950 p-8 text-white md:grid-cols-[1fr_auto] md:p-10">
            <div>
              <h2 className="text-[1.35rem] font-semibold">Start learning with L-ARC</h2>
              <p className="mt-2 max-w-[52ch] text-[0.92rem] leading-relaxed text-white/60">
                The consistent CTA across L-ARC: pick a course, get the app, begin the first lesson.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/courses" variant="onDark">
                Explore courses
              </ButtonLink>
              <ButtonLink href="/contact?kind=student" variant="outlineDark">
                Get help
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function QrPlaceholder() {
  // Deterministic pattern standing in for a generated QR; replaced at deploy time.
  const cells = Array.from({ length: 15 * 15 }, (_, i) => {
    const x = i % 15;
    const y = Math.floor(i / 15);
    const inFinder = (x < 3 && y < 3) || (x > 11 && y < 3) || (x < 3 && y > 11);
    return inFinder || ((x * 7 + y * 13 + x * y) % 5 < 2);
  });
  return (
    <div className="grid aspect-square w-[7.5rem] grid-cols-15 gap-0" aria-label="QR code placeholder" role="img">
      {cells.map((on, i) => (
        <span key={i} className={on ? "bg-ink-950" : "bg-white"} style={{ aspectRatio: "1" }} />
      ))}
    </div>
  );
}
