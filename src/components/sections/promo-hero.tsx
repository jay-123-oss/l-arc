"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

export function PromoHero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ink">
      <Image
        src="/images/learner.jpg"
        alt="A learner studying online at a laptop in a library"
        fill
        priority
        loading="eager"
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/25"
      />

      <div className="shell relative flex min-h-[430px] flex-col justify-center py-14 md:min-h-[480px] md:py-16">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm font-medium text-white/80"
        >
          A digital learning ecosystem for builders
        </motion.p>

        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="hero-title mt-4 max-w-[18ch] text-white"
        >
          Learn the skills. Build the proof.
        </motion.h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-xl text-[1.125rem] leading-relaxed text-white/85 sm:text-xl"
        >
          L-ARC brings structured courses, live classes and hands-on practice
          into one place — so you can move from understanding a concept to
          shipping something real.
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Link href="/courses" className="btn btn-red btn-lg">
            Explore courses
          </Link>
          <Link href="/register" className="btn btn-white-brand btn-lg">
            Join for free
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
