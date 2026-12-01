"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { projects, type Project, type Status } from "@/data/projects";
import { useApp } from "./Providers";
import { Sparkle } from "./ui";

export function Visual({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <div className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(145deg, hsl(${p.hue} 70% 46%), hsl(${(p.hue + 40) % 360} 65% 20%))` }}>
      {p.screenshot ? (
        <Image src={p.screenshot} alt={`Capture d'écran ${p.name}`} fill sizes="340px" className="object-cover" />
      ) : p.icon ? (
        <Image src={p.icon} alt={`Icône ${p.name}`} width={88} height={88} className="relative rounded-[20px] shadow-2xl" />
      ) : (
        <span className="serif relative text-7xl text-white/95">{p.name.slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  );
}

export function StatusBadge({ s, tone = "light" }: { s: Status; tone?: "light" | "dark" }) {
  const { t } = useApp();
  const dot = s === "available" ? "bg-emerald-500" : s === "dev" ? "bg-amber-500" : "bg-zinc-400";
  return (
    <span className={`inline-flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.13em] ${tone === "dark" ? "text-white/80" : "text-fg"}`}>
      <span className={`h-[6px] w-[6px] rounded-full ${dot}`} />{t.projects.status[s]}
    </span>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const { t, lang } = useApp();
  return (
    <Link href={`/projets/${p.slug}`} className="group block w-[min(80vw,330px)] shrink-0" aria-label={`${t.cta.discover} : ${p.name}`}>
      <div className="rounded-[14px] border border-white/10 bg-[#1b1b1d] p-2 shadow-[0_24px_50px_-26px_rgba(0,0,0,.9)] transition-transform duration-500 group-hover:-translate-y-1">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[8px]">
          <Visual p={p} className="h-full w-full" />
          {!p.screenshot && <span className="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.12em] text-white/70">{t.projects.screenshot}</span>}
        </div>
      </div>
      <p className="mt-6 text-[8px] font-semibold uppercase tracking-[0.13em] text-[#b7b7be]">{p.category[lang]}</p>
      <h3 className="serif mt-2 text-[20px] leading-[1.15] text-white">{p.name}</h3>
      <p className="mt-3 text-[9px] leading-[15px] text-[#8d8d93]">{p.description[lang]}</p>
      <div className="mt-5 flex items-center justify-between">
        <div className="border-l border-white/15 pl-3.5">
          <p className="text-[7px] font-semibold uppercase tracking-[0.13em] text-[#9a9aa2]">{t.projects.statusLabel}</p>
          <div className="mt-1.5"><StatusBadge s={p.status} tone="dark" /></div>
        </div>
        <span className="flex items-center gap-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-white/90">{t.cta.discover}<ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
      </div>
    </Link>
  );
}

function Intro() {
  const { t } = useApp();
  const p = t.projects;
  return (
    <div className="w-[min(82vw,340px)] shrink-0">
      <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-[#c9c9d0]">{p.kicker}</p>
      <h2 className="serif mt-7 text-[24px] leading-[30px] text-white">
        {p.t1} <span className="italic text-[#b9b9c2]">{p.t2}</span>
      </h2>
      <p className="mt-6 text-[10px] leading-[16px] text-[#8d8d93]">{p.sub}</p>
    </div>
  );
}

// Défilement horizontal épinglé : en descendant, les projets défilent de droite à gauche (comme le template).
export function Projects() {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [maxX, setMaxX] = useState(0);
  const [vh, setVh] = useState(800);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setMaxX(Math.max(0, track.current.scrollWidth - window.innerWidth));
      setVh(window.innerHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro && track.current) ro.observe(track.current);
    return () => { window.removeEventListener("resize", measure); ro?.disconnect(); };
  }, []);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX]);

  if (reduce) {
    return (
      <section id="projects" className="dark-section py-[90px]">
        <div className="no-scrollbar flex snap-x snap-mandatory items-start gap-10 overflow-x-auto px-5">
          <div className="snap-start"><Intro /></div>
          {projects.map((p) => <div key={p.slug} className="snap-start"><ProjectCard p={p} /></div>)}
        </div>
      </section>
    );
  }

  return (
    <section id="projects" ref={wrap} className="dark-section relative" style={{ height: maxX > 0 ? maxX + vh : "auto" }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <Sparkle className="absolute left-[9%] top-[22%]" size={16} />
        <Sparkle className="absolute right-[12%] top-[30%]" size={14} />
        <Sparkle className="absolute bottom-[16%] left-[40%]" size={18} />
        <motion.div ref={track} style={{ x }} className="flex items-center gap-[56px] pl-5 pr-5 pt-[60px]">
          <Intro />
          {projects.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </motion.div>
      </div>
    </section>
  );
}
