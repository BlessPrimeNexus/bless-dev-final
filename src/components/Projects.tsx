"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects, type Project, type Status } from "@/data/projects";
import { useApp } from "./Providers";
import { Reveal } from "./ui";

export function Visual({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <div className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(145deg, hsl(${p.hue} 70% 46%), hsl(${(p.hue + 40) % 360} 65% 20%))` }}>
      {p.icon ? (
        <Image src={p.icon} alt={`Icône ${p.name}`} width={96} height={96} className="relative rounded-[22px] shadow-2xl" />
      ) : (
        <span className="serif relative text-7xl text-white/95">{p.name.slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  );
}

export function StatusBadge({ s }: { s: Status }) {
  const { t } = useApp();
  const color = s === "available" ? "bg-emerald-500" : s === "dev" ? "bg-amber-500" : "bg-zinc-400";
  return <span className="label inline-flex items-center gap-2 !text-[#c9c9d1]"><span className={`h-1.5 w-1.5 rounded-full ${color}`} />{t.projects.status[s]}</span>;
}

export function Projects() {
  const { t, lang } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 300, behavior: "smooth" });

  return (
    <section id="projects" className="dark-section py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal className="mb-8">
          <p className="label !text-[#a3a3ab]">{t.projects.kicker}</p>
          <h2 className="serif mt-4 text-[32px] leading-[1.12] md:text-5xl">
            {t.projects.title} <span className="serif-i !text-[#aab6ff]">{t.projects.titleI}</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#a3a3ab]">{t.projects.sub}</p>
        </Reveal>

        <div className="mb-4 flex justify-end gap-2">
          <button onClick={() => scroll(-1)} aria-label={t.projects.prev} className="grid h-11 w-11 place-items-center rounded-md border border-white/15 hover:border-white"><ChevronLeft size={18} /></button>
          <button onClick={() => scroll(1)} aria-label={t.projects.next} className="grid h-11 w-11 place-items-center rounded-md border border-white/15 hover:border-white"><ChevronRight size={18} /></button>
        </div>
        <div ref={ref} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:-mx-10 md:px-10">
          {projects.map((p) => (
            <Link key={p.slug} href={`/projets/${p.slug}`} className="group flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.035] transition-transform hover:-translate-y-1">
              <div className="p-3">
                <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
                  <Visual p={p} className="aspect-[4/3]" />
                  <span className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-1 text-[9px] uppercase tracking-[0.12em] text-white/70">{t.projects.screenshot}</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col px-5 pb-5 pt-2">
                <p className="label !text-[#a3a3ab]">{p.category[lang]}</p>
                <h3 className="serif mt-2 text-[28px] leading-none">{p.name}</h3>
                <p className="mt-3 line-clamp-3 text-[13.5px] leading-relaxed text-[#a3a3ab]">{p.description[lang]}</p>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <StatusBadge s={p.status} />
                  <span className="flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.1em]">{t.cta.discover}<ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {projects.find((p) => p.url) && (
          <div className="mt-8">
            <a href={projects[0].url} target="_blank" rel="noopener noreferrer" className="btn btn-yellow w-full sm:w-auto">{t.cta.visit} <ArrowUpRight size={15} /></a>
          </div>
        )}
      </div>
    </section>
  );
}
