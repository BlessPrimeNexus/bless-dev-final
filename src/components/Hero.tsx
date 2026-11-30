"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useApp } from "./Providers";
import { projects } from "@/data/projects";
import { Sparkle } from "./ui";

export function Hero({ hasPortrait }: { hasPortrait: boolean }) {
  const { t } = useApp();
  const reduce = useReducedMotion();
  const h = t.hero;
  const fade = (d: number) => reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section className="relative overflow-hidden pt-[68px]">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <Sparkle className="absolute right-8 top-40 hidden md:block" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-12 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-20">
        <div>
          <motion.span {...fade(0.1)} className="kicker inline-flex items-center gap-2 rounded border border-line bg-card px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{h.badge}
          </motion.span>
          <motion.h1 {...fade(0.2)} className="mt-8 text-[38px] font-semibold leading-[1.08] tracking-tight md:text-6xl lg:text-[68px]">
            {h.t1} <span className="serif-i">{h.t1i}</span> {h.t2} <span className="serif-i">{h.t2i}</span>{h.dot}
          </motion.h1>
          <motion.p {...fade(0.3)} className="kicker mt-6 !text-fg">{h.sub}</motion.p>
          <motion.p {...fade(0.4)} className="mt-4 max-w-xl text-[16px] leading-[1.75] text-muted">{h.text}</motion.p>
          <motion.p {...fade(0.45)} className="mt-6 text-[12px] font-semibold tracking-[0.18em]">INTELLIGENCE. INNOVATION. ENGINEERING.</motion.p>
          <motion.div {...fade(0.5)} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#projects" className="btn btn-ink">{t.cta.explore}</a>
            <a href="#contact" className="btn btn-line">{t.cta.contact}</a>
            <a href="#mayelia" className="btn btn-line">{t.cta.mayelia}</a>
          </motion.div>
          <motion.dl {...fade(0.6)} className="mt-12 grid max-w-xl grid-cols-3 gap-4">
            <div><dt className="kicker">{h.s1}</dt><dd className="serif mt-2 text-3xl">{projects.length}</dd></div>
            <div><dt className="kicker">{h.s2}</dt><dd className="serif mt-2 text-xl leading-9">{h.s2v}</dd></div>
            <div><dt className="kicker">{h.s3}</dt><dd className="serif mt-2 text-xl leading-9">{h.s3v}</dd></div>
          </motion.dl>
        </div>

        <motion.div {...fade(0.35)} className="relative mx-auto w-full max-w-md">
          <span className="kicker absolute -top-3 right-0 z-10 rounded border border-line bg-card px-3 py-2 shadow-sm">{h.float1}</span>
          <div className="card relative overflow-hidden p-3 shadow-xl">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl" style={{ background: "linear-gradient(160deg,#f0762c,#b53a0c)" }}>
              {hasPortrait ? (
                <Image src="/images/portrait.jpg" alt="Blessing Lusakumunu — Bless Dev" fill priority sizes="(max-width:768px) 90vw, 440px" className="object-cover" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-white/90">
                  <span className="serif text-8xl">BD</span>
                  <span className="kicker !text-white/80">{h.portrait}</span>
                </div>
              )}
            </div>
          </div>
          <div className="absolute -bottom-6 left-3 right-3 flex items-center justify-between gap-4 rounded-lg bg-[#0e0d0c] px-5 py-4 text-white shadow-2xl sm:left-auto sm:right-[-12px] sm:w-[88%]">
            <div><p className="text-[10px] uppercase tracking-widest text-white/60">{h.float3}</p><p className="serif text-3xl">{projects.length}</p></div>
            <p className="max-w-[140px] text-right text-[10px] font-semibold uppercase tracking-widest">{h.float2}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
