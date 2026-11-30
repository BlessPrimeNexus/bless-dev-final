"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useApp } from "./Providers";
import { Sparkle } from "./ui";

export function Hero({ hasPortrait }: { hasPortrait: boolean }) {
  const { t } = useApp();
  const reduce = useReducedMotion();
  const h = t.hero;
  const up = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const } });

  return (
    <section id="top" className="grid-bg relative overflow-hidden pt-[72px]">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-8 md:px-10 md:pb-24 md:pt-16 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <motion.span {...up(0.05)} className="inline-flex items-center gap-2 rounded-md border border-line bg-card px-3 py-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{h.badge}
          </motion.span>

          <motion.h1 {...up(0.15)} className="mt-7 text-[40px] font-bold leading-[1.02] tracking-[-0.03em] md:text-[64px] lg:text-[72px]">
            {h.t1} <span className="serif-i font-normal tracking-normal">{h.t1i}</span>
            <br />
            <span className="serif-i font-normal tracking-normal">{h.t2}</span> {h.t2i}
            <br />
            <span className="serif-i font-normal tracking-normal">{h.t3i}</span>
          </motion.h1>

          <motion.p {...up(0.25)} className="mt-6 max-w-md text-[15.5px] leading-[1.65] text-muted">{h.text}</motion.p>

          <motion.div {...up(0.35)} className="mt-8 flex flex-col gap-3">
            <a href="#projects" className="btn btn-dark">{t.cta.explore}</a>
            <a href="#contact" className="btn btn-outline">{t.cta.contact}</a>
          </motion.div>

          <motion.dl {...up(0.45)} className="mt-10 grid grid-cols-2 gap-6 md:max-w-md">
            <div>
              <dt className="label leading-relaxed">{h.stat1}</dt>
              <dd className="mt-2 flex items-baseline gap-1.5">
                <span className="serif-i text-[30px] leading-none">{h.stat1v}</span>
                <span className="text-[11px] text-muted">{h.stat1s}</span>
              </dd>
            </div>
            <div>
              <dt className="label leading-relaxed">{h.stat2}</dt>
              <dd className="mt-2 flex items-baseline gap-1.5">
                <span className="serif-i text-[30px] leading-none">{h.stat2v}</span>
                <span className="text-[11px] text-muted">{h.stat2s}</span>
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div {...up(0.3)} className="relative mt-14 lg:mt-0">
          <span className="floaty absolute -top-4 right-4 z-10 rounded-md bg-white px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111] shadow-md md:right-8">{h.tagTop}</span>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[#c9663b]">
            {hasPortrait ? (
              <Image src="/images/portrait.jpg" alt="Blessing Lusakumunu — Bless Dev" fill priority sizes="(max-width:768px) 92vw, 520px" className="object-cover object-top" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-white/90">
                <span className="serif text-8xl">BD</span>
                <span className="label !text-white/80">{h.portrait}</span>
              </div>
            )}
          </div>
          <span className="floaty absolute bottom-[88px] left-4 z-10 rounded-md bg-white px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111] shadow-md">{h.tagBottom}</span>
          <div className="absolute -bottom-5 left-4 right-4 flex items-center gap-4 rounded-md bg-[#111] px-5 py-4 text-white shadow-2xl md:left-8 md:right-8">
            <div className="min-w-0">
              <p className="text-[9.5px] uppercase tracking-[0.16em] text-white/60">{h.cardLabel}</p>
              <p className="serif mt-1 text-[30px] leading-none">{h.cardValue}</p>
            </div>
            <span className="h-10 w-px bg-white/20" />
            <p className="text-[10.5px] font-semibold uppercase leading-snug tracking-[0.12em] text-white/90">{h.cardSub}</p>
          </div>
          <Sparkle className="absolute -right-2 top-[42%] hidden md:block" size={20} />
        </motion.div>
      </div>
    </section>
  );
}
