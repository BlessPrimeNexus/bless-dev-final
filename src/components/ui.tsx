"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function Sparkle({ className = "", size = 18 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden className={`twinkle ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="#7c4dff">
      <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
    </svg>
  );
}

// Logo : deux formes orange en chevrons, inspirées du symbole de référence.
export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg aria-hidden width={size * 1.5} height={size} viewBox="0 0 60 40" className="shrink-0">
      <path d="M2 20 L18 6 L18 14 L28 14 L28 26 L18 26 L18 34 Z" fill="#f26b1d" />
      <path d="M58 20 L42 6 L42 14 L32 14 L32 26 L42 26 L42 34 Z" fill="#f26b1d" opacity="0.92" />
    </svg>
  );
}

export function SectionHead({ kicker, title, sub }: { kicker: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal className="mb-8">
      <p className="label mb-3">{kicker}</p>
      <h2 className="serif text-[32px] leading-[1.12] md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-[15px] leading-relaxed text-muted">{sub}</p>}
    </Reveal>
  );
}

export function SoftDivider() {
  return <div className="my-6 h-px w-full bg-line" />;
}
