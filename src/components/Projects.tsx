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
      {p.screenshots?.[0] ? (
        <Image src={p.screenshots[0].src} alt={`${p.name} — ${p.screenshots[0].alt.fr}`} fill sizes="340px" className="object-cover object-top" />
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

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const { t, lang } = useApp();
  const shot = p.screenshots?.[0];
  return (
    <Link href={`/projets/${p.slug}`} aria-label={`${t.cta.discover} : ${p.name}`}
      className="group relative flex w-[min(80vw,340px)] shrink-0 flex-col overflow-hidden rounded-[22px] border border-white/[0.09] bg-gradient-to-b from-[#1d1d22] to-[#121215] shadow-[0_30px_60px_-30px_rgba(0,0,0,.95)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_40px_80px_-30px_rgba(120,110,255,.35)]">
      {/* Média */}
      <div className="relative m-2.5 overflow-hidden rounded-[14px] bg-black aspect-[4/3]">
        {shot ? (
          <Image src={shot.src} alt={`${p.name} — ${shot.alt[lang]}`} fill sizes="340px" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
        ) : (
          <Visual p={p} className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-white/85 backdrop-blur">{String(index + 1).padStart(2, "0")}</span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-white/90 backdrop-blur">
          <span className={`h-[6px] w-[6px] rounded-full ${p.status === "available" ? "bg-emerald-400" : p.status === "dev" ? "bg-amber-400" : "bg-zinc-400"}`} />
          {t.projects.status[p.status]}
        </span>
        {!shot && <span className="absolute bottom-3 left-3 rounded bg-black/55 px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.12em] text-white/75">{t.projects.screenshot}</span>}
      </div>

      {/* Texte */}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-[#a9a9b3]">{p.category[lang]}</p>
        <h3 className="serif mt-2 text-[26px] leading-[1.05] text-white">{p.name}</h3>
        {p.tagline && <p className="serif-i mt-1.5 text-[14px] !text-[#b9c3ff]">{p.tagline[lang]}</p>}
        <p className="mt-3 line-clamp-3 text-[11px] leading-[17px] text-[#9a9aa3]">{p.description[lang]}</p>

        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 mt-5">
          <span className="text-[9px] font-medium text-[#8c8c96]">{p.version ? `v${p.version}` : t.cta.discover}</span>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white transition-all duration-300 group-hover:border-transparent group-hover:bg-[#f26b1d]">
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-px group-hover:-translate-y-px" />
          </span>
        </div>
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
          {projects.map((p, i) => <div key={p.slug} className="snap-start"><ProjectCard p={p} index={i} /></div>)}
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
          {projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
        </motion.div>
      </div>
    </section>
  );
}
