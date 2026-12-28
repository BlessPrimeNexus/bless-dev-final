"use client";
import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, X } from "lucide-react";
import { statusOf } from "@/data/projects";
import { useApp } from "./Providers";
import { Visual, StatusBadge } from "./Projects";

export function ProjectDetail({ slug }: { slug: string }) {
  const { t, lang, projects } = useApp();
  const p = projects.find((x) => x.slug === slug);
  const [open, setOpen] = useState<number | null>(null);
  const shots = p?.screenshots ?? [];

  // Ouvrir toujours la page projet en haut (et non à l'endroit où le lien a été cliqué).
  useLayoutEffect(() => {
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    html.style.scrollBehavior = prev;
  }, [slug]);

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? null : Math.min(shots.length - 1, i + 1)));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? null : Math.max(0, i - 1)));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, shots.length]);

  if (!p) return null;

  return (
    <main className="grid-bg mx-auto min-h-screen w-full max-w-[900px] overflow-hidden px-5 pb-24 pt-[110px] lg:px-10">
      <Link href="/#projects" className="label inline-flex items-center gap-2"><ArrowLeft size={12} />{t.projects.back}</Link>

      <div className="mt-6 rounded-[14px] border border-line bg-card p-2 shadow-[0_22px_44px_-26px_rgba(0,0,0,.35)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] md:aspect-[16/7]"><Visual p={p} className="h-full w-full" /></div>
      </div>

      <div className="mt-10 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <p className="label">{p.category[lang]}</p>
          <h1 className="serif mt-3 text-[38px] leading-[1.05] [overflow-wrap:anywhere] md:text-[52px]">{p.name}</h1>
          {p.tagline && <p className="serif-i mt-2 text-[18px]">{p.tagline[lang]}</p>}
          <p className="mt-6 text-[13px] leading-[22px] text-body [overflow-wrap:anywhere]">{p.description[lang]}</p>

          {p.features && (
            <>
              <h2 className="label mb-4 mt-10">{t.projects.featuresTitle}</h2>
              <ul className="space-y-3">{p.features.map((f) => <li key={f.fr} className="flex min-w-0 gap-3 text-[12px] leading-[19px] [overflow-wrap:anywhere]"><Check size={15} className="mt-0.5 shrink-0 text-accent" />{f[lang]}</li>)}</ul>
            </>
          )}

          {shots.length > 0 && (
            <>
              <h2 className="label mb-4 mt-12">{t.projects.gallery}</h2>
              <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 lg:-mx-10 lg:px-10">
                {shots.map((s, i) => (
                  <button key={s.src} onClick={() => setOpen(i)} aria-label={`${t.projects.enlarge} : ${s.alt[lang]}`}
                    className="snap-start shrink-0 overflow-hidden rounded-[22px] border border-line bg-card p-2 shadow-[0_18px_34px_-24px_rgba(0,0,0,.4)] transition-transform hover:-translate-y-1">
                    <div className="relative h-[330px] w-[165px] overflow-hidden rounded-[16px] md:h-[480px] md:w-[240px]">
                      <Image src={s.src} alt={s.alt[lang]} fill sizes="240px" className="object-cover object-top" />
                    </div>
                    <p className="mt-3 max-w-[165px] px-1 text-left text-[10px] leading-[14px] text-muted md:max-w-[240px]">{s.alt[lang]}</p>
                  </button>
                ))}
              </div>
            </>
          )}

          {p.slug === "medi-reminder" && <p className="mt-8 rounded border border-line bg-card p-4 text-[11px] leading-[17px] text-muted">{t.projects.disclaimer}</p>}
          {!p.features && !shots.length && <p className="mt-8 rounded border border-dashed border-line p-4 text-[11px] leading-[17px] text-muted">{t.projects.soon}</p>}
        </div>

        <aside className="card h-fit min-w-0 p-6">
          {(
            <>
              <p className="label mb-3">{t.projects.statusLabel}</p>
              <StatusBadge s={statusOf(p)} />
            </>
          )}
          {p.version && <p className="mt-4 text-[11px] text-muted">{t.projects.version} {p.version}</p>}
          {p.url ? <a href={p.url} data-track={`app:${p.slug}`} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-6 w-full">{t.cta.visit} <ArrowUpRight size={13} /></a>
            : <Link href="/#contact" className="btn btn-dark mt-6 w-full">{t.cta.contact}</Link>}
        </aside>
      </div>

      {open !== null && shots[open] && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-5" onClick={() => setOpen(null)}>
          <button onClick={() => setOpen(null)} aria-label={t.projects.close} className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white"><X size={18} /></button>
          <div className="relative h-[88vh] w-full max-w-[400px]" onClick={(e) => e.stopPropagation()}>
            <Image src={shots[open].src} alt={shots[open].alt[lang]} fill sizes="400px" className="object-contain" />
          </div>
          <p className="absolute bottom-5 left-0 right-0 text-center text-[11px] text-white/70">{open + 1} / {shots.length}</p>
        </div>
      )}
    </main>
  );
}
