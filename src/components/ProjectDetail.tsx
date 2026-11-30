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
    <main className="mx-auto max-w-5xl px-5 pb-24 pt-28 md:px-10">
      <Link href="/#projects" className="kicker inline-flex items-center gap-2 hover:text-fg"><ArrowLeft size={14} />{t.projects.back}</Link>
      <Visual p={p} className="mt-6 h-56 rounded-3xl md:h-80" />
      <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h1 className="serif text-5xl md:text-6xl">{p.name}</h1>
          <p className="kicker mt-4">{p.category[lang]}</p>
          <p className="mt-6 text-[16px] leading-[1.8] text-muted">{p.description[lang]}</p>
          {p.features && (
            <>
              <h2 className="kicker mb-4 mt-10">{t.projects.featuresTitle}</h2>
              <ul className="space-y-3">{p.features.map((f) => <li key={f.fr} className="flex gap-3 text-[15px]"><Check size={18} className="mt-0.5 shrink-0 text-accent" />{f[lang]}</li>)}</ul>
            </>
          )}
          {p.slug === "medi-reminder" && <p className="mt-8 rounded-lg border border-line p-4 text-sm text-muted">{t.projects.disclaimer}</p>}
          {!p.features && <p className="mt-8 rounded-lg border border-dashed border-line p-4 text-sm text-muted">{t.projects.soon}</p>}
        </div>
        <aside className="card h-fit p-6">
          <StatusBadge s={p.status} />
          {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-6 w-full">{t.projects.visit} <ArrowUpRight size={14} /></a>
            : <Link href="/#contact" className="btn btn-ink mt-6 w-full">{t.cta.contact}</Link>}
        </aside>
      </div>
    </main>
  );
}
