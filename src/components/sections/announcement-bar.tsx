"use client";

import * as React from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="relative z-40 bg-cyan text-ink"
    >
      <div className="shell relative flex items-center justify-center py-1 pr-9 text-center">
        <p className="text-[0.875rem] leading-relaxed">
          L-ARC brings courses, live classes and hands-on practice together in
          one place.{" "}
          <strong className="font-bold">Built in the open</strong> — new courses
          and features are added as they are ready.
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="absolute right-2 grid h-7 w-7 place-items-center text-ink/70 transition-colors hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
