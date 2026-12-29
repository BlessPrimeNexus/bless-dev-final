"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Share2, X } from "lucide-react";
import { statusOf, type Project } from "@/data/projects";
import { useApp } from "./Providers";
import { Phone, StatusBadge } from "./Projects";
import { useNav } from "./useNav";

const VISIBLE_FEATURES = 6;

// « Accueil : reprise du parcours » → titre + explication. Sans deux-points, le texte reste entier.
function split(text: string): [string, string] {
  const m = text.match(/^(.{2,60}?)\s?:\s+(.+)$/);
  return m ? [m[1], m[2].charAt(0).toUpperCase() + m[2].slice(1)] : ["", text];
}

export function ProjectDetail({ slug }: { slug: string }) {
  const { t, projects } = useApp();
  const p = projects.find((x) => x.slug === slug);
  const nav = useNav();

  // Ouvrir toujours la page projet en haut (et non à l'endroit où le lien a été cliqué).
  useLayoutEffect(() => {
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    html.style.scrollBehavior = prev;
  }, [slug]);

  if (!p) return null;
  return (
    <main className="grid-bg min-h-screen overflow-x-clip pb-20 pt-[92px]" style={{ "--h": p.hue } as React.CSSProperties}>
      <div className="mx-auto w-full max-w-[1040px] px-4 lg:px-10">
        <Link href="/#projects" onClick={(e) => nav(e, "/#projects")} className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-card pl-3 pr-4 text-[12px] font-semibold text-fg transition-colors hover:border-fg">
          <ArrowLeft size={15} />{t.projects.back}
        </Link>
        {/* La clé remet la page à zéro quand on passe d'une application à une autre */}
        <Content key={p.slug} p={p} />
      </div>
    </main>
  );
}

function Content({ p }: { p: Project }) {
  const { t, lang, projects } = useApp();
  const [all, setAll] = useState(false);
  const nav = useNav();
  const shots = p.screenshots ?? [];
  const features = p.features ?? [];
  const others = projects.filter((x) => x.slug !== p.slug);

  return (
    <>
      <Hero p={p} />

      <section className="mt-12 md:mt-16">
        <h2 className="pd-title d3-t">{t.projects.about}</h2>
        <p className="mt-4 max-w-[70ch] text-[14px] leading-[25px] text-body [overflow-wrap:anywhere] md:text-[15px] md:leading-[27px]">{p.description[lang]}</p>
        {p.slug === "medi-reminder" && <p className="mt-5 max-w-[70ch] rounded-[16px] border border-line bg-card p-4 text-[12px] leading-[19px] text-muted">{t.projects.disclaimer}</p>}
        {!features.length && !shots.length && <p className="mt-5 max-w-[70ch] rounded-[16px] border border-dashed border-line p-4 text-[12px] leading-[19px] text-muted">{t.projects.soon}</p>}
      </section>

      {shots.length > 0 && <Gallery p={p} />}

      {features.length > 0 && (
        <section className="mt-12 md:mt-16">
          <h2 className="pd-title d3-t">{t.projects.featuresTitle}</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {features.map((f, i) => {
              const [title, text] = split(f[lang]);
              return (
                <li key={f.fr} className={`${i % 2 ? "d3-r" : "d3-l"} min-w-0 gap-3 rounded-[18px] border border-line bg-card p-4 ${!all && i >= VISIBLE_FEATURES ? "hidden" : "flex"}`}>
                  <span className="pd-check grid h-7 w-7 shrink-0 place-items-center rounded-[9px]"><Check size={15} strokeWidth={2.6} /></span>
                  <span className="min-w-0 self-center text-[13px] leading-[20px] [overflow-wrap:anywhere]">
                    {title && <span className="block font-semibold text-fg">{title}</span>}
                    <span className={title ? "text-body" : "text-fg"}>{text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          {features.length > VISIBLE_FEATURES && (
            <button type="button" onClick={() => setAll((v) => !v)} aria-expanded={all}
              className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-line bg-card text-[13px] font-semibold text-fg transition-colors hover:border-fg md:w-auto md:px-6">
              {all ? t.projects.lessFeatures : `${t.projects.allFeatures} (${features.length})`}
              <ChevronDown size={16} className={`transition-transform ${all ? "rotate-180" : ""}`} />
            </button>
          )}
        </section>
      )}

      {/* Rappel de l'action en fin de page */}
      <section className="d3 pd-stage mt-12 flex flex-col items-center gap-4 rounded-[26px] border border-line px-5 py-8 text-center md:mt-16 md:flex-row md:justify-between md:px-8 md:text-left">
        <div className="flex min-w-0 flex-col items-center gap-3 md:flex-row md:gap-4">
          {p.icon && <Image src={p.icon} alt="" width={60} height={60} className="h-[60px] w-[60px] rounded-[16px] shadow-lg" />}
          <div className="min-w-0">
            <p className="serif text-[26px] leading-[1.1] text-fg [overflow-wrap:anywhere]">{p.name}</p>
            {p.tagline && <p className="serif-i mt-1 text-[15px] leading-[20px]">{p.tagline[lang]}</p>}
          </div>
        </div>
        <Actions p={p} />
      </section>

      {others.length > 0 && (
        <nav className="mt-12 md:mt-16" aria-label={t.projects.others}>
          <h2 className="pd-title">{t.projects.others}</h2>
          <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:scroll-px-0 lg:px-0">
            {others.map((o) => (
              <Link key={o.slug} href={`/projets/${o.slug}`} onClick={(e) => nav(e, `/projets/${o.slug}`)} className="flex w-[124px] shrink-0 snap-start flex-col items-center gap-2 rounded-[20px] border border-line bg-card px-2 py-4 text-center transition-colors hover:border-fg">
                {o.icon
                  ? <Image src={o.icon} alt="" width={56} height={56} className="h-14 w-14 rounded-[15px]" />
                  : <span className="serif grid h-14 w-14 place-items-center rounded-[15px] bg-chip text-[20px]">{o.name.slice(0, 2).toUpperCase()}</span>}
                <span className="w-full truncate text-[12px] font-semibold text-fg">{o.name}</span>
                <span className="line-clamp-2 text-[10px] leading-[13px] text-muted">{o.category[lang]}</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}

// Présentation : nom, action principale et l'application montrée sur des téléphones.
function Hero({ p }: { p: Project }) {
  const { t, lang } = useApp();
  // Le choix « icône seule » du tableau de bord est respecté.
  const [front, left, right] = p.cardImage === "icon" ? [] : (p.screenshots ?? []);
  return (
    <section className="pd-hero relative mt-4 grid overflow-hidden rounded-[30px] border border-line md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="flex min-w-0 flex-col items-center px-5 pt-6 text-center md:items-start md:justify-center md:px-10 md:py-12 md:text-left">
        {p.icon && <Image src={p.icon} alt={`Icône ${p.name}`} width={84} height={84} priority className="h-[72px] w-[72px] rounded-[19px] md:h-[84px] md:w-[84px] md:rounded-[22px] shadow-[0_18px_30px_-14px_rgba(10,10,30,.55)]" />}
        <h1 className="serif mt-4 max-w-full text-[40px] md:mt-5 leading-[1.02] text-fg [overflow-wrap:anywhere] md:text-[56px]">{p.name}</h1>
        <p className="mt-1.5 text-[12px] font-medium text-body">{p.category[lang]}</p>
        {p.tagline && <p className="serif-i mt-2.5 max-w-[30ch] text-[18px] leading-[23px] md:text-[22px] md:leading-[29px]">{p.tagline[lang]}</p>}
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 md:justify-start">
          <span className="flex h-8 items-center rounded-full bg-card px-3 shadow-sm"><StatusBadge s={statusOf(p)} /></span>
          {p.version && <span className="flex h-8 items-center rounded-full bg-card px-3 text-[11px] font-semibold text-muted shadow-sm">{t.projects.version} {p.version}</span>}
        </div>
        <div className="mt-4 flex w-full justify-center md:mt-6 md:justify-start"><Actions p={p} /></div>
      </div>

      <div className="relative mt-6 h-[320px] overflow-hidden md:mt-0 md:h-auto md:min-h-[520px]">
        {front ? (
          <div className="absolute inset-x-0 top-0 mx-auto h-full max-w-[420px]">
            {left && <div className="pd-phone pd-left absolute left-[5%] top-[46px] w-[40%] md:top-[104px]"><Phone src={left.src} alt="" className="relative w-full" sizes="200px" /></div>}
            {right && <div className="pd-phone pd-right absolute right-[5%] top-[46px] w-[40%] md:top-[104px]"><Phone src={right.src} alt="" className="relative w-full" sizes="200px" /></div>}
            <div className="pd-phone absolute left-1/2 top-3 -ml-[25%] w-[50%] md:top-[54px]"><Phone src={front.src} alt={`${p.name} — ${front.alt[lang]}`} className="relative w-full" sizes="240px" priority /></div>
          </div>
        ) : (
          <span className="absolute inset-0 grid place-items-center">
            <span className="pj-halo absolute h-[190px] w-[190px] rounded-full" />
            <span className="pj-halo absolute h-[270px] w-[270px] rounded-full opacity-50" />
            {p.icon
              ? <Image src={p.icon} alt="" width={132} height={132} className="relative rounded-[32px] shadow-[0_24px_40px_-16px_rgba(10,10,30,.6)]" />
              : <span className="serif relative text-7xl text-fg">{p.name.slice(0, 2).toUpperCase()}</span>}
          </span>
        )}
      </div>
    </section>
  );
}

// Bouton principal (site de l'application, sinon contact) et partage de la page.
function Actions({ p }: { p: Project }) {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const nav = useNav();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const share = async () => {
    const url = window.location.origin + window.location.pathname;
    if (navigator.share) {
      try { await navigator.share({ title: p.name, url }); return; }
      catch (e) { if ((e as Error).name === "AbortError") return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  const main = "flex h-12 min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-fg px-6 text-[13px] font-semibold text-bg transition-colors duration-300 hover:bg-accent hover:text-white md:flex-none";
  return (
    <div className="flex w-full max-w-[320px] shrink-0 items-center gap-2 md:w-auto">
      {p.url
        ? <a href={p.url} data-track={`app:${p.slug}`} target="_blank" rel="noopener noreferrer" className={main}>{t.cta.visit}<ArrowUpRight size={16} /></a>
        : <Link href="/#contact" onClick={(e) => nav(e, "/#contact")} className={main}>{t.cta.contact}<ArrowUpRight size={16} /></Link>}
      <span className="relative shrink-0">
        <button type="button" onClick={share} aria-label={t.projects.share} title={t.projects.share}
          className="grid h-12 w-12 place-items-center rounded-full border border-line bg-card text-fg transition-colors hover:border-fg">
          {copied ? <Check size={18} /> : <Share2 size={18} />}
        </button>
        <span role="status" className={`pointer-events-none absolute -top-9 right-0 whitespace-nowrap rounded-full bg-fg px-3 py-1.5 text-[11px] font-semibold text-bg transition-opacity ${copied ? "opacity-100" : "opacity-0"}`}>{copied ? t.projects.copied : ""}</span>
      </span>
    </div>
  );
}

// Les captures, chacune dans son téléphone ; toucher une capture l'ouvre en plein écran.
function Gallery({ p }: { p: Project }) {
  const { t, lang } = useApp();
  const shots = p.screenshots ?? [];
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [open, setOpen] = useState<number | null>(null);

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const start = el.scrollLeft <= 2, end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, []);
  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const item = el?.querySelector<HTMLElement>("figure");
    if (el && item) el.scrollBy({ left: dir * (item.offsetWidth + 16), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const arrow = "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-card text-fg transition-colors hover:border-fg disabled:opacity-30 disabled:hover:border-line";

  return (
    <section className="mt-12 md:mt-16">
      <div className="flex items-center justify-between gap-3">
        <h2 className="pd-title">{t.projects.gallery}</h2>
        {!(edge.start && edge.end) && (
          <div className="flex gap-2">
            <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label={t.projects.prevShot} className={arrow}><ArrowLeft size={16} /></button>
            <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label={t.projects.nextShot} className={arrow}><ArrowRight size={16} /></button>
          </div>
        )}
      </div>
      <div ref={track} onScroll={sync} className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory scroll-px-4 items-start gap-4 overflow-x-auto px-4 pb-6 pt-1 lg:mx-0 lg:scroll-px-0 lg:px-0">
        {shots.map((s, i) => {
          const [title, text] = split(s.alt[lang]);
          return (
            <figure key={s.src} className="gl-slide w-[min(58vw,224px)] shrink-0 snap-start">
              <button type="button" onClick={() => setOpen(i)} aria-label={`${t.projects.enlarge} : ${s.alt[lang]}`} className="block w-full rounded-[28px] transition-transform duration-300 hover:-translate-y-1">
                <Phone src={s.src} alt={s.alt[lang]} className="gl-shot relative w-full" sizes="224px" />
              </button>
              <figcaption className="mt-3 px-1 text-[12px] leading-[17px]">
                {title && <span className="block font-semibold text-fg">{title}</span>}
                <span className="text-muted">{text}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      {open !== null && shots[open] && <Viewer p={p} index={open} setIndex={setOpen} />}
    </section>
  );
}

// Plein écran : balayage sur téléphone, flèches, et la touche Retour du téléphone referme.
function Viewer({ p, index, setIndex }: { p: Project; index: number; setIndex: (i: number | null) => void }) {
  const { t, lang } = useApp();
  const shots = p.screenshots ?? [];
  const last = shots.length - 1;
  const box = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const closing = useRef(false);

  const go = useCallback((dir: 1 | -1) => setIndex(Math.max(0, Math.min(last, index + dir))), [index, last, setIndex]);
  // Fermer revient d'une étape dans l'historique ; l'écouteur « popstate » referme la vue.
  const close = useCallback(() => {
    if (closing.current) return; // un double toucher ne doit pas quitter la page
    closing.current = true;
    window.history.back();
  }, []);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = "hidden";
    if (!window.history.state?.viewer) window.history.pushState({ ...window.history.state, viewer: true }, "");
    const back = () => setIndex(null);
    window.addEventListener("popstate", back);
    box.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    return () => {
      window.removeEventListener("popstate", back);
      html.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, [setIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab" && box.current) {
        const items = Array.from(box.current.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"));
        const i = items.indexOf(document.activeElement as HTMLButtonElement);
        e.preventDefault();
        items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, go]);

  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const from = touch.current;
    touch.current = null;
    if (!from) return;
    const dx = e.changedTouches[0].clientX - from.x, dy = e.changedTouches[0].clientY - from.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { go(dx < 0 ? 1 : -1); }
  };

  const shot = shots[index];
  const [title, text] = split(shot.alt[lang]);
  const round = "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 text-white disabled:opacity-25";
  return (
    <div ref={box} role="dialog" aria-modal="true" aria-label={`${p.name} — ${t.projects.gallery}`} className="fixed inset-0 z-[60] flex flex-col bg-[rgba(8,8,12,.96)] p-4">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-semibold tabular-nums text-white/70" aria-live="polite">{index + 1} / {shots.length}</p>
        <button type="button" data-close onClick={close} aria-label={t.projects.close} className={round}><X size={18} /></button>
      </div>
      <div className="relative my-3 min-h-0 flex-1 touch-pan-y" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <Image key={shot.src} src={shot.src} alt={shot.alt[lang]} fill sizes="(min-width: 768px) 420px, 100vw" priority className="pd-shot object-contain" />
      </div>
      <div className="mx-auto flex w-full max-w-[520px] items-center gap-3">
        <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label={t.projects.prevShot} className={round}><ArrowLeft size={18} /></button>
        <p className="min-w-0 flex-1 text-center text-[12px] leading-[17px] text-white/70">
          {title && <span className="block font-semibold text-white">{title}</span>}{text}
        </p>
        <button type="button" onClick={() => go(1)} disabled={index === last} aria-label={t.projects.nextShot} className={round}><ArrowRight size={18} /></button>
      </div>
    </div>
  );
}
