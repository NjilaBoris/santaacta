"use client";

import { motion, useReducedMotion } from "framer-motion";

type VisitorsProps = {
  /** Total number of visitors, e.g. 2573 */
  count: number;
  /** Text shown before the number */
  label?: string;
  /** Extra classes to restyle or reposition the badge */
  className?: string;
};

export default function Visitors({
  count,
  label = "Visitors",
  className = "",
}: VisitorsProps) {
  const reduceMotion = useReducedMotion();

  // Fixed locale so server and client always render the same text (2,573)
  const formatted = new Intl.NumberFormat("en-US").format(count);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={reduceMotion ? undefined : { scale: 1.03 }}
      className={`fixed bottom-3 right-3 z-50 inline-flex max-w-[calc(100vw-1.5rem)] items-center gap-2 whitespace-nowrap rounded-full border border-neutral-200 bg-white/90 px-3 py-1.5 text-xs font-medium text-neutral-800 shadow-lg backdrop-blur pb-[max(0.375rem,env(safe-area-inset-bottom))] sm:bottom-5 sm:right-5 sm:gap-2.5 sm:px-4 sm:py-2 sm:text-sm md:bottom-6 md:right-6 md:text-base dark:border-neutral-700 dark:bg-neutral-900/90 dark:text-neutral-100 ${className}`}
      role="status"
      aria-label={`${label}: ${formatted}`}
    >
      <EyeIcon animate={!reduceMotion} />
      <span>
        {label}: <span className="font-semibold tabular-nums">{formatted}</span>
      </span>
    </motion.div>
  );
}

function EyeIcon({ animate }: { animate: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 sm:h-5 sm:w-5"
      // One slow blink when the badge appears, then it stays open
      initial={animate ? { scaleY: 0.1 } : false}
      animate={{ scaleY: 1 }}
      transition={{ delay: 0.3, duration: 0.45, ease: "easeOut" }}
      style={{ originY: 0.5 }}
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </motion.svg>
  );
}