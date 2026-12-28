"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { statusOf, type Project, type Status } from "@/data/projects";
import { useApp } from "./Providers";
import { Sparkle } from "./ui";

export function Visual({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <div className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(145deg, hsl(${p.hue} 70% 46%), hsl(${(p.hue + 40) % 360} 65% 20%))` }}>
      {p.screenshots?.[0] && p.cardImage !== "icon" ? (
        <Image src={p.screenshots[0].src} alt={`${p.name} — ${p.screenshots[0].alt.fr}`} fill sizes="340px" className="object-cover object-top" />
      ) : p.icon ? (
        <Image src={p.icon} alt={`Icône ${p.name}`} width={88} height={88} className="relative rounded-[20px] shadow-2xl" />
      ) : (
        <span className="serif relative text-7xl text-fg">{p.name.slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  );
}

export function StatusBadge({ s, tone = "light" }: { s: Status; tone?: "light" | "dark" }) {
  const { t } = useApp();
  const dot = s === "available" ? "bg-emerald-500" : s === "dev" ? "bg-amber-500" : "bg-zinc-400";
  return (
    <span className={`inline-flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.13em] ${tone === "dark" ? "text-fg" : "text-fg"}`}>
      <span className={`h-[6px] w-[6px] rounded-full ${dot}`} />{t.projects.status[s]}
    </span>
  );
}

export function ProjectCard({ p, index, preview = false }: { p: Project; index: number; preview?: boolean }) {
  const { t, lang } = useApp();
  const shot = p.cardImage === "icon" ? undefined : p.screenshots?.[0];
  return (
    <Link href={`/projets/${p.slug}`} prefetch={preview ? false : undefined} aria-label={`${t.cta.discover} : ${p.name}`}
      className="group relative flex w-[min(80vw,340px)] shrink-0 flex-col overflow-hidden rounded-[22px] border border-line bg-gradient-to-b from-card to-bg shadow-[0_30px_60px_-30px_rgba(0,0,0,.95)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-muted hover:shadow-[0_40px_80px_-30px_rgba(120,110,255,.35)]">
      {/* Média */}
      <div className="relative m-2.5 overflow-hidden rounded-[14px] bg-black aspect-[4/3]">
        {shot ? (
          <Image src={shot.src} alt={`${p.name} — ${shot.alt[lang]}`} fill sizes="340px" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
        ) : (
          <Visual p={p} className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-white/85 backdrop-blur">{String(index + 1).padStart(2, "0")}</span>
        {(
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur">
          <span className={`h-[6px] w-[6px] rounded-full ${statusOf(p) === "available" ? "bg-emerald-400" : statusOf(p) === "dev" ? "bg-amber-400" : "bg-zinc-400"}`} />
          {t.projects.status[statusOf(p)]}
        </span>
        )}
        {!shot && <span className="absolute bottom-3 left-3 rounded bg-black/55 px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.12em] text-white/80">{t.projects.screenshot}</span>}
      </div>

      {/* Texte */}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-muted">{p.category[lang]}</p>
        <h3 className="serif mt-2 text-[26px] leading-[1.05] text-fg">{p.name}</h3>
        {p.tagline && <p className="serif-i mt-1.5 text-[14px] !text-navy">{p.tagline[lang]}</p>}
        <p className="mt-3 line-clamp-3 text-[11px] leading-[17px] text-muted">{p.description[lang]}</p>

        <div className="mt-auto flex items-center justify-between border-t border-line pt-4 mt-5">
          <span className="text-[9px] font-medium text-muted">{p.version ? `v${p.version}` : t.cta.discover}</span>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-fg transition-all duration-300 group-hover:border-transparent group-hover:bg-[#f26b1d] group-hover:text-white">
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-px group-hover:-translate-y-px" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function Projects() {
  const { t, projects } = useApp();
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const n = projects.length;

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const pr = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
    setProgress(pr);
    setIndex(Math.round(pr * (n - 1)));
  }, [n]);

  const onScroll = () => {
    if (raf.current !== null) return;
    raf.current = requestAnimationFrame(() => { raf.current = null; sync(); });
  };

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => { window.removeEventListener("resize", sync); if (raf.current !== null) cancelAnimationFrame(raf.current); };
  }, [sync]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const step = first ? first.offsetWidth + 16 : 320;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  // Glisser à la souris (ordinateur). Sur téléphone, le balayage tactile natif s'applique.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    track.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => { drag.current = null; setDragging(false); };
  const onClickCapture = (e: React.MouseEvent) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  const pr = t.projects;
  return (
    <section id="projects" className="relative overflow-hidden bg-bg py-[64px] md:py-[88px]">
      <Sparkle className="absolute left-[9%] top-[8%]" size={16} />
      <Sparkle className="absolute right-[10%] top-[14%]" size={14} />
      <div className="mx-auto max-w-[1120px] px-5 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[420px]">
            <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-muted">{pr.kicker}</p>
            <h2 className="serif mt-6 text-[24px] leading-[30px] text-fg md:text-[34px] md:leading-[40px]">
              {pr.t1} <span className="italic text-muted">{pr.t2}</span>
            </h2>
            <p className="mt-5 text-[10px] leading-[16px] text-muted md:text-[12px] md:leading-[19px]">{pr.sub}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="mr-1 font-mono text-[11px] tracking-[0.1em] text-muted">{String(index + 1).padStart(2, "0")} <span className="text-line">/ {String(n).padStart(2, "0")}</span></span>
            <button onClick={() => go(-1)} aria-label={pr.prev} disabled={index === 0}
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-fg transition-colors hover:border-fg disabled:opacity-30 disabled:hover:border-line"><ArrowLeft size={16} /></button>
            <button onClick={() => go(1)} aria-label={pr.next} disabled={index === n - 1}
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-fg transition-colors hover:border-fg disabled:opacity-30 disabled:hover:border-line"><ArrowRight size={16} /></button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-9 max-w-[1120px]">
        <div ref={track} tabIndex={0} role="region" aria-label={pr.kicker}
          onScroll={onScroll} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerLeave={endDrag} onClickCapture={onClickCapture} onKeyDown={onKeyDown}
          className={`no-scrollbar flex gap-4 overflow-x-auto px-5 pb-3 pt-1 lg:px-10 ${dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory"}`}
          style={{ scrollPaddingLeft: 20, WebkitOverflowScrolling: "touch", overscrollBehaviorX: "contain" }}>
          {projects.map((p, i) => (
            <div key={p.slug} className="snap-start"><ProjectCard p={p} index={i} /></div>
          ))}
          <div aria-hidden className="w-1 shrink-0" />
        </div>
        <div className="mx-5 mt-6 h-px bg-line lg:mx-10" aria-hidden>
          <div className="h-px bg-[#f26b1d]" style={{ width: `${Math.max(8, progress * 100)}%`, transition: "width .25s ease-out" }} />
        </div>
      </div>
    </section>
  );
}
