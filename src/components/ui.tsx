"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function Sparkle({ className = "", size = 22 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden className={`twinkle text-[#7c4dff] ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1l2.2 7.2L21 6l-4.4 5.6L23 14l-7 1.2L14 23l-2-6.6L6 22l1.6-6.8L1 13l6.8-1.6L5 4l6.2 4.4z" />
    </svg>
  );
}

export function Logo({ size = 32 }: { size?: number }) {
  // Emplacement du logo : remplacez par <Image src="/images/logo.png" /> quand le fichier est fourni.
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 40 40">
      <rect width="40" height="40" rx="10" fill="var(--accent)" />
      <path d="M12 9h9.5a5.5 5.5 0 013.2 10 6 6 0 01-3.7 11H12V9zm5 4.5v4.2h3.3a2.1 2.1 0 000-4.2H17zm0 8.4v4.6h3.7a2.3 2.3 0 000-4.6H17z" fill="#fff" />
    </svg>
  );
}

export function SectionHead({ kicker, title, sub }: { kicker: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className="kicker mb-4">{kicker}</p>
      <h2 className="serif text-[34px] leading-[1.1] md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-[15px] leading-relaxed text-muted">{sub}</p>}
    </Reveal>
  );
}
