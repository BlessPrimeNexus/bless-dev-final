"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useId, type ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

// Astérisque violet animé, comme sur le template.
export function Sparkle({ className = "", size = 18 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden className={`twinkle pointer-events-none ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#7c4dff" strokeWidth="2.4" strokeLinecap="round">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
    </svg>
  );
}

// Logo : deux chevrons orange reliés par une barre (proportions 45 × 30 px, comme le template).
export function Logo({ size = 30 }: { size?: number }) {
  const id = useId();
  return (
    <svg aria-hidden width={size * 1.5} height={size} viewBox="0 0 90 60" className="shrink-0">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb21f" />
          <stop offset="1" stopColor="#f2551d" />
        </linearGradient>
      </defs>
      <path fillRule="evenodd" fill={`url(#${id})`} d="M3 32 L40 9 L40 55 Z M15 32 L31 22 L31 42 Z" />
      <rect x="44" y="1" width="8" height="58" rx="3" fill={`url(#${id})`} />
      <path fill={`url(#${id})`} d="M56 13 L88 32 L56 53 Z" />
    </svg>
  );
}
