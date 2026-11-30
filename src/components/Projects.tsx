"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects, type Project, type Status } from "@/data/projects";
import { useApp } from "./Providers";
import { Reveal, SectionHead } from "./ui";

export function Visual({ p, className = "" }: { p: Project; className?: string }) {
  // Visuel de remplacement : déposez /public/apps/<slug>.png et renseignez `icon` dans projects.ts.
  return (
    <div className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(145deg, hsl(${p.hue} 70% 46%), hsl(${(p.hue + 40) % 360} 65% 20%))` }}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 15%, #fff 0, transparent 45%)" }} />
      {p.icon ? (
        <Image src={p.icon} alt={`Icône ${p.name}`} width={96} height={96} className="relative rounded-[22px] shadow-2xl" />
      ) : (
        <span className="serif relative text-7xl text-white/95 drop-shadow">{p.name.slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  );
}

export function StatusBadge({ s }: { s: Status }) {
  const { t } = useApp();
  const color = s === "available" ? "bg-emerald-500" : s === "dev" ? "bg-amber-500" : "bg-zinc-400";
  return <span className="kicker inline-flex items-center gap-2"><span className={`h-1.5 w-1.5 rounded-full ${color}`} />{t.projects.status[s]}</span>;
}

export function Projects() {
  const { t, lang } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const feat = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 320, behavior: "smooth" });

  return (
    <section id="projects" className="dark-section py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="[&_*]:!text-inherit"><SectionHead kicker={t.projects.kicker} title={t.projects.title} sub={t.projects.sub} /></div>

        {feat && (
          <Reveal>
            <article className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] lg:grid-cols-2">
              <Visual p={feat} className="min-h-[260px] lg:min-h-[420px]" />
              <div className="flex flex-col justify-center p-7 md:p-12">
                <p className="kicker !text-accent">{t.projects.featured}</p>
                <h3 className="serif mt-3 text-4xl md:text-5xl">{feat.name}</h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1"><span className="kicker !text-white/60">{feat.category[lang]}</span><StatusBadge s={feat.status} /></div>
                <p className="mt-5 text-[15px] leading-[1.8] text-white/70">{feat.description[lang]}</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link href={`/projets/${feat.slug}`} className="btn !bg-white !text-black hover:!bg-accent hover:!text-white">{t.projects.discover} <ArrowRight size={14} /></Link>
                  {feat.url && <a href={feat.url} target="_blank" rel="noopener noreferrer" className="btn border border-white/25 text-white hover:border-white">{t.projects.visit} <ArrowUpRight size={14} /></a>}
                </div>
              </div>
            </article>
          </Reveal>
        )}

        <div className="mt-8 flex justify-end gap-2">
          <button onClick={() => scroll(-1)} aria-label={t.projects.prev} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:border-white"><ChevronLeft size={18} /></button>
          <button onClick={() => scroll(1)} aria-label={t.projects.next} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:border-white"><ChevronRight size={18} /></button>
        </div>
        <div ref={ref} className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:-mx-10 md:px-10">
          {others.map((p) => (
            <Link key={p.slug} href={`/projets/${p.slug}`} className="group w-[78vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-transform hover:-translate-y-1">
              <Visual p={p} className="h-44" />
              <div className="p-5">
                <h3 className="serif text-2xl">{p.name}</h3>
                <p className="kicker mt-2 !text-white/55">{p.category[lang]}</p>
                <p className="mt-3 line-clamp-2 text-sm text-white/65">{p.description[lang]}</p>
                <div className="mt-5 flex items-center justify-between"><StatusBadge s={p.status} /><ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
