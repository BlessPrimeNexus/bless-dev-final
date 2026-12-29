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
        <Image src={p.screenshots[0].src} alt={`${p.name} — ${p.screenshots[0].alt.fr}`} fill sizes="(min-width: 768px) 1040px, 100vw" className="object-cover object-[50%_16%]" />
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

// Un téléphone dessiné autour d'une capture (540 × 1200).
function Phone({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <span className={`absolute aspect-[540/1200] overflow-hidden rounded-[24px] border-[5px] border-[#131317] bg-[#131317] shadow-[0_18px_34px_-14px_rgba(10,10,30,.55)] ${className}`}>
      <Image src={src} alt={alt} fill sizes="200px" draggable={false} className="rounded-[19px] object-cover object-top" />
    </span>
  );
}

export function ProjectCard({ p, preview = false }: { p: Project; preview?: boolean }) {
  const { t, lang } = useApp();
  const [front, back] = p.cardImage === "icon" ? [] : (p.screenshots ?? []);
  const status = statusOf(p);
  return (
    <Link href={`/projets/${p.slug}`} prefetch={preview ? false : undefined} draggable={false} aria-label={`${t.cta.discover} : ${p.name}`}
      style={{ "--h": p.hue } as React.CSSProperties}
      className="pj-card group flex h-full w-[min(76vw,310px)] flex-col overflow-hidden rounded-[26px] border border-line bg-card">
      {/* Les écrans de l'application, ou son icône si c'est le choix fait dans le tableau de bord */}
      <div className="pj-stage relative m-2 h-[300px] overflow-hidden rounded-[20px]">
        {front ? (
          <>
            {back && <Phone src={back.src} alt="" className="pj-back left-[40%] top-[58px] w-[46%]" />}
            <Phone src={front.src} alt={`${p.name} — ${front.alt[lang]}`} className={`pj-front top-[44px] w-[54%] ${back ? "left-[13%]" : "left-[23%]"}`} />
          </>
        ) : (
          <span className="absolute inset-0 grid place-items-center">
            <span className="pj-halo absolute h-[190px] w-[190px] rounded-full" />
            <span className="pj-halo absolute h-[260px] w-[260px] rounded-full opacity-50" />
            {p.icon ? (
              <Image src={p.icon} alt={`Icône ${p.name}`} width={112} height={112} draggable={false} className="pj-front relative rounded-[28px] shadow-[0_24px_40px_-16px_rgba(10,10,30,.6)]" />
            ) : (
              <span className="serif relative text-7xl text-fg">{p.name.slice(0, 2).toUpperCase()}</span>
            )}
            {p.cardImage !== "icon" && <span className="absolute bottom-4 text-[11px] text-muted">{t.projects.screenshot}</span>}
          </span>
        )}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.11em] text-fg shadow-sm">
          <span className={`h-[6px] w-[6px] rounded-full ${status === "available" ? "bg-emerald-500" : status === "dev" ? "bg-amber-500" : "bg-zinc-400"}`} />
          {t.projects.status[status]}
        </span>
        {p.version && <span className="absolute right-3 top-3 max-w-[40%] truncate rounded-full bg-card px-2.5 py-1.5 text-[9px] font-semibold text-muted shadow-sm">v{p.version}</span>}
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <div className="flex items-center gap-3">
          {p.icon && p.cardImage !== "icon" && <Image src={p.icon} alt="" width={44} height={44} draggable={false} className="h-11 w-11 shrink-0 rounded-[12px]" />}
          <div className="min-w-0">
            <h3 className="serif truncate text-[25px] leading-[1.1] text-fg">{p.name}</h3>
            <p className="truncate text-[11px] text-muted">{p.category[lang]}</p>
          </div>
        </div>
        {p.tagline && <p className="serif-i mt-3 line-clamp-2 text-[15px] leading-[20px]">{p.tagline[lang]}</p>}
        <div className="mt-auto pt-4">
          <span className="flex h-11 items-center justify-center gap-2 rounded-full bg-fg text-[13px] font-semibold text-bg transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
            {t.cta.discover}<ArrowUpRight size={15} />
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
  const dock = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const moved = useRef(false);
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const n = projects.length;

  const cards = () => Array.from(track.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? []);

  // Position qui met une carte au centre.
  const leftOf = (el: HTMLElement, card: HTMLElement) => card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    let best = 0, gap = Infinity;
    cards().forEach((c, i) => {
      const d = Math.abs(leftOf(el, c) - el.scrollLeft);
      if (d < gap) { gap = d; best = i; }
    });
    setIndex(best);
  }, []);

  const goTo = useCallback((i: number, smooth = true) => {
    const el = track.current;
    const card = cards()[i];
    if (el && card) el.scrollTo({ left: leftOf(el, card), behavior: smooth && !reduce ? "smooth" : "auto" });
  }, [reduce]);

  const onScroll = () => {
    if (raf.current !== null) return;
    raf.current = requestAnimationFrame(() => { raf.current = null; sync(); });
  };

  // Sur grand écran, on commence à la deuxième carte pour que la rangée soit équilibrée.
  useEffect(() => {
    if (window.innerWidth >= 768 && n > 2) goTo(1, false);
    sync();
    window.addEventListener("resize", sync);
    return () => { window.removeEventListener("resize", sync); if (raf.current !== null) cancelAnimationFrame(raf.current); };
  }, [n, goTo, sync]);

  // L'icône de l'application affichée reste visible dans la barre.
  useEffect(() => {
    const bar = dock.current;
    const item = bar?.children[index] as HTMLElement | undefined;
    if (bar && item) bar.scrollTo({ left: item.offsetLeft - (bar.clientWidth - item.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [index, reduce]);

  // Glisser à la souris (ordinateur). Sur téléphone, le balayage tactile natif s'applique.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    moved.current = false;
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (!moved.current && Math.abs(dx) <= 4) return;
    if (!moved.current) { moved.current = true; setDragging(true); }
    track.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => { drag.current = null; setDragging(false); };
  // Un glissement ne doit pas ouvrir le projet.
  const onClickCapture = (e: React.MouseEvent) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(Math.min(n - 1, index + 1)); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(Math.max(0, index - 1)); }
  };

  const pr = t.projects;
  const arrow = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-card text-fg transition-colors hover:border-fg disabled:opacity-30 disabled:hover:border-line";
  return (
    <section id="projects" className="relative overflow-hidden bg-bg py-[64px] md:py-[88px]">
      <Sparkle className="absolute left-[9%] top-[8%]" size={16} />
      <Sparkle className="absolute right-[10%] top-[14%]" size={14} />
      <div className="mx-auto max-w-[1120px] px-5 lg:px-10">
        <div className="max-w-[420px]">
          <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-muted">{pr.kicker}</p>
          <h2 className="serif mt-6 text-[24px] leading-[30px] text-fg md:text-[34px] md:leading-[40px]">
            {pr.t1} <span className="italic text-muted">{pr.t2}</span>
          </h2>
          <p className="mt-5 text-[10px] leading-[16px] text-muted md:text-[12px] md:leading-[19px]">{pr.sub}</p>
        </div>
      </div>

      <div ref={track} tabIndex={0} role="region" aria-label={pr.kicker}
        onScroll={onScroll} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerLeave={endDrag} onClickCapture={onClickCapture} onKeyDown={onKeyDown} onDragStart={(e) => e.preventDefault()}
        className={`pj-track no-scrollbar relative mt-7 flex gap-3 overflow-x-auto py-4 md:gap-5 ${dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory"}`}>
        {projects.map((p, i) => (
          <div key={p.slug} data-slide data-active={i === index} className="pj-slide shrink-0 snap-center">
            <ProjectCard p={p} />
          </div>
        ))}
      </div>

      {/* Barre des applications, comme l'écran d'accueil d'un téléphone : toucher une icône affiche sa carte */}
      <div className="mx-auto mt-3 flex max-w-[640px] items-center gap-2 px-5">
        <button type="button" onClick={() => goTo(index - 1)} aria-label={pr.prev} disabled={index === 0} className={arrow}><ArrowLeft size={16} /></button>
        <div className="min-w-0 flex-1 rounded-[22px] border border-line bg-card px-1.5">
          <div ref={dock} className="no-scrollbar relative flex overflow-x-auto py-1.5 [&>:first-child]:ml-auto [&>:last-child]:mr-auto">
            {projects.map((p, i) => (
              <button key={p.slug} type="button" onClick={() => goTo(i)} aria-label={p.name} aria-current={i === index ? "true" : undefined}
                className="flex h-12 w-11 shrink-0 flex-col items-center justify-center gap-1">
                <span className={`grid h-8 w-8 place-items-center overflow-hidden rounded-[9px] bg-chip text-[11px] font-semibold text-fg transition-[transform,opacity] duration-300 ${i === index ? "scale-[1.18]" : "opacity-55"}`}>
                  {p.icon ? <Image src={p.icon} alt="" width={32} height={32} className="h-8 w-8" /> : p.name.slice(0, 2).toUpperCase()}
                </span>
                <span className={`h-[4px] w-[4px] rounded-full ${i === index ? "bg-accent" : "bg-transparent"}`} />
              </button>
            ))}
          </div>
        </div>
        <button type="button" onClick={() => goTo(index + 1)} aria-label={pr.next} disabled={index === n - 1} className={arrow}><ArrowRight size={16} /></button>
      </div>
    </section>
  );
}
