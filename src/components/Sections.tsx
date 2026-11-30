"use client";
import { Globe, Smartphone, Code2, Plug, Layers, Mail } from "lucide-react";
import { useApp } from "./Providers";
import { Reveal, Sparkle, SectionHead, SoftDivider } from "./ui";
import { site } from "@/data/site";

export function About() {
  const { t } = useApp();
  const a = t.about;
  const ids = [[a.id1, a.id1d], [a.id2, a.id2d], [a.id3, a.id3d]];
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
      <Reveal className="mb-8 text-center">
        <p className="label">{a.kicker}</p>
      </Reveal>
      <Reveal>
        <div className="card relative p-7 md:p-12">
          <Sparkle className="absolute right-6 top-6" size={16} />
          <p className="label">{a.chemin}</p>
          <h2 className="serif mt-5 text-[30px] leading-[1.14] md:text-[44px]">{a.title}</h2>
          <SoftDivider />
          <p className="text-[15px] leading-[1.75] text-muted">{a.text}</p>
          <ul className="mt-8 grid gap-3 md:grid-cols-3">
            {ids.map(([n, d]) => (
              <li key={n} className="rounded-md border border-line bg-bg p-4">
                <p className="text-[14px] font-semibold">{n}</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

function Panel({ kicker, title, text, tag, children }: { kicker: string; title: string; text: string; tag?: string; children?: React.ReactNode }) {
  return (
    <Reveal>
      <div className="card h-full p-6 md:p-8">
        <p className="label">{kicker}</p>
        <h3 className="mt-3 text-[20px] font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-muted">{text}</p>
        {children}
        {tag && <p className="serif-i mt-6 text-[22px]">{tag}</p>}
      </div>
    </Reveal>
  );
}

export function Skills() {
  const { t } = useApp();
  const s = t.skills;
  const chips = ["Next.js", "React", "TypeScript", "Tailwind", "Android", "Vercel"];
  return (
    <section id="skills" className="mx-auto max-w-6xl space-y-4 px-5 pb-16 md:px-10 md:pb-24">
      <Reveal>
        <div className="card p-6 md:p-8">
          <p className="label">{s.kicker}</p>
          <h3 className="mt-3 text-[22px] font-semibold tracking-tight">{s.title}</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.sub}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {chips.map((c) => (
              <li key={c} className="rounded-md border border-line bg-bg px-3 py-2 text-[12px] font-medium">{c}</li>
            ))}
          </ul>
          <SoftDivider />
          <p className="text-[11px] uppercase tracking-[0.12em] text-muted">{s.stackLabel}</p>
        </div>
      </Reveal>
      <Panel kicker={s.perf.kicker} title={s.perf.title} text={s.perf.text} tag={s.perf.tag} />
      <Panel kicker={s.ux.kicker} title={s.ux.title} text={s.ux.text} tag={s.ux.tag} />
      <Panel kicker={s.clarity.kicker} title={s.clarity.title} text={s.clarity.text} tag={s.clarity.tag} />
    </section>
  );
}

const sIcons = [Globe, Smartphone, Code2, Layers, Plug, Mail];
export function Services() {
  const { t } = useApp();
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
      <SectionHead kicker={t.services.kicker} title={t.services.title} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {t.services.items.map((it, i) => {
          const Icon = sIcons[i] ?? Layers;
          return (
            <Reveal key={it.t} delay={(i % 3) * 0.06}>
              <div className="card h-full p-6">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-bg"><Icon size={18} /></span>
                <h3 className="mt-5 text-[17px] font-semibold">{it.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{it.d}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Mayelia() {
  const { t } = useApp();
  const m = t.mayelia;
  return (
    <section id="mayelia" className="mx-auto max-w-6xl px-5 pb-16 md:px-10 md:pb-24">
      <Reveal>
        <div className="card relative overflow-hidden p-7 md:p-12">
          <p className="label">{m.kicker}</p>
          <h2 className="serif mt-4 text-[32px] leading-tight md:text-5xl">{m.title}</h2>
          <p className="serif-i mt-6 max-w-2xl text-[22px] leading-snug md:text-[28px]">« {m.quote} »</p>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-muted">{m.vision}</p>
          <SoftDivider />
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="label mb-4">{m.areasTitle}</h3>
              <ul className="flex flex-wrap gap-2">{m.areas.map((a) => <li key={a} className="rounded-md border border-line bg-bg px-3 py-2 text-[13px]">{a}</li>)}</ul>
            </div>
            <div>
              <h3 className="label mb-4">{m.relTitle}</h3>
              <ol className="space-y-3">{m.rel.map((r, i) => <li key={r} className="flex gap-3 text-[14px] leading-snug"><span className="serif-i text-[18px]">0{i + 1}</span>{r}</li>)}</ol>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${site.email}`} className="btn btn-dark">{t.cta.mayelia}</a>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-outline">{m.youtube}</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
