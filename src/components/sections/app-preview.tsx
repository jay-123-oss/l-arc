"use client";

import * as React from "react";
import { Home, BookOpen, Code2, User, Star } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

const APP_FEATURES = [
  { title: "Pick up where you left off", body: "Continue a lesson on any device." },
  { title: "Offline downloads", body: "Save lessons and keep learning without a connection." },
  { title: "Live class alerts", body: "Get a nudge before every live session starts." },
  { title: "Practice on the go", body: "Open the sandbox from your phone or tablet." },
];

export function AppPreview() {
  return (
    <section className="border-b border-line bg-white py-14 sm:py-16">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="h2 max-w-[18ch] text-ink">Learning that travels with you</h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/80">
            The L-ARC mobile app is being built for the way learning actually
            happens — in short sessions, between other commitments. Pick up a
            lesson, review a concept, run a quick exercise.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {APP_FEATURES.map((feature) => (
              <div key={feature.title}>
                <h3 className="text-sm font-bold text-ink">{feature.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{feature.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 max-w-md rounded-lg border border-line bg-putty-50 p-5">
            <p className="text-sm font-bold text-ink">Coming soon on iOS and Android</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              The app is in development. Register your interest and we will tell
              you when it launches.
            </p>
            <Link href="/register" className="link-arrow mt-3 inline-flex text-sm">
              Get notified
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="flex justify-center">
          <div className="float-slow">
            <div className="w-[286px] rounded-[34px] border border-line-strong bg-ink p-[6px] shadow-[0_30px_60px_-40px_rgba(0,38,43,0.6)]">
              <div className="overflow-hidden rounded-[28px] bg-white">
                <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-semibold text-ink/60">
                  <span>9:41</span>
                  <span className="tracking-[0.15em]">L-ARC</span>
                  <span>100%</span>
                </div>

                <div className="px-5 pb-3 pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.12em] text-muted">
                        Welcome back
                      </p>
                      <p className="text-base font-bold text-ink">My learning</p>
                    </div>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-[10px] font-bold text-white">
                      AM
                    </span>
                  </div>

                  <div
                    className="mt-4 rounded-lg p-3.5 text-white"
                    style={{ backgroundImage: "linear-gradient(120deg, #00262b 0%, #00698f 100%)" }}
                  >
                    <p className="text-[9px] uppercase tracking-[0.12em] text-white/70">
                      Continue learning
                    </p>
                    <p className="mt-1 text-xs font-bold leading-snug">
                      Programming Foundations with Python
                    </p>
                    <div className="mt-3 h-1 w-full rounded-full bg-white/25">
                      <div className="h-1 w-[62%] rounded-full bg-brand" />
                    </div>
                    <div className="mt-1.5 flex justify-between text-[9px] text-white/70">
                      <span>Lesson 4 of 7</span>
                      <span>62%</span>
                    </div>
                  </div>

                  <div className="mt-3 grid gap-2">
                    {[
                      { title: "Data Science Foundations", pct: 34 },
                      { title: "UI/UX: Research to Prototype", pct: 88 },
                    ].map((item) => (
                      <div key={item.title} className="rounded-lg border border-line bg-putty-50 p-2.5">
                        <p className="text-[10px] font-semibold text-ink">{item.title}</p>
                        <div className="mt-2 h-1 w-full rounded-full bg-putty-300">
                          <div
                            className="h-1 rounded-full bg-ink"
                            style={{ width: `${item.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-putty-100 p-2.5">
                    <Star className="h-3 w-3 fill-ink text-ink" />
                    <p className="text-[9px] text-muted">
                      12-day learning streak — keep going.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-around border-t border-line px-3 py-2.5 text-muted">
                  <Home className="h-4 w-4 text-ink" />
                  <BookOpen className="h-4 w-4" />
                  <Code2 className="h-4 w-4" />
                  <User className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
