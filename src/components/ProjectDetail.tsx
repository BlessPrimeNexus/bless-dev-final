"use client";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { projects } from "@/data/projects";
import { useApp } from "./Providers";
import { Visual, StatusBadge } from "./Projects";

export function ProjectDetail({ slug }: { slug: string }) {
  const { t, lang } = useApp();
  const p = projects.find((x) => x.slug === slug);
  if (!p) return null;
  return (
    <main className="grid-bg mx-auto min-h-screen max-w-[900px] px-5 pb-24 pt-[110px] lg:px-10">
      <Link href="/#projects" className="label inline-flex items-center gap-2 hover:opacity-100"><ArrowLeft size={12} />{t.projects.back}</Link>
      <div className="mt-6 rounded-[14px] border border-line bg-card p-2 shadow-[0_22px_44px_-26px_rgba(0,0,0,.35)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] md:aspect-[16/7]"><Visual p={p} className="h-full w-full" /></div>
      </div>
      <div className="mt-10 grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="label">{p.category[lang]}</p>
          <h1 className="serif mt-3 text-[38px] leading-[1.05] md:text-[52px]">{p.name}</h1>
          <p className="mt-6 text-[13px] leading-[22px] text-body">{p.description[lang]}</p>
          {p.features && (
            <>
              <h2 className="label mb-4 mt-10">{t.projects.featuresTitle}</h2>
              <ul className="space-y-3">{p.features.map((f) => <li key={f.fr} className="flex gap-3 text-[12px] leading-[19px]"><Check size={15} className="mt-0.5 shrink-0 text-accent" />{f[lang]}</li>)}</ul>
            </>
          )}
          {p.slug === "medi-reminder" && <p className="mt-8 rounded border border-line bg-card p-4 text-[11px] leading-[17px] text-muted">{t.projects.disclaimer}</p>}
          {!p.features && <p className="mt-8 rounded border border-dashed border-line p-4 text-[11px] leading-[17px] text-muted">{t.projects.soon}</p>}
        </div>
        <aside className="card h-fit p-6">
          <p className="label mb-3">{t.projects.statusLabel}</p>
          <StatusBadge s={p.status} />
          {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-6 w-full">{t.cta.visit} <ArrowUpRight size={13} /></a>
            : <Link href="/#contact" className="btn btn-dark mt-6 w-full">{t.cta.contact}</Link>}
        </aside>
      </div>
    </main>
  );
}
