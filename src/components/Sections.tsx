"use client";
import { Boxes, Code2, Database, Globe, LayoutGrid, Layers, Plug, Rocket, Smartphone, Wrench, Cpu, Palette, Package } from "lucide-react";
import { useApp } from "./Providers";
import { Reveal, SectionHead, Sparkle } from "./ui";
import { site } from "@/data/site";

export function About() {
  const { t } = useApp();
  const a = t.about;
  const ids = [[a.id1, a.id1d], [a.id2, a.id2d], [a.id3, a.id3d]];
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="kicker mb-5">{a.kicker}</p>
          <h2 className="serif text-[34px] leading-[1.15] md:text-5xl">{a.title}</h2>
          <div className="my-8 h-px bg-line" />
          <p className="text-[15.5px] leading-[1.8] text-muted">{a.text1}</p>
          <p className="mt-4 text-[15.5px] leading-[1.8] text-muted">{a.text2}</p>
        </Reveal>
        <div className="grid gap-4">
          {ids.map(([n, d], i) => (
            <Reveal key={n} delay={i * 0.08}>
              <div className="card relative p-6">
                {i === 2 && <Sparkle className="absolute right-5 top-5" size={18} />}
                <p className="kicker">0{i + 1}</p>
                <h3 className="mt-3 text-lg font-semibold">{n}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const icons = [Smartphone, Globe, Code2, Database, Plug, Palette, Package];

export function Skills() {
  const { t } = useApp();
  const s = t.skills;
  return (
    <section id="skills" className="mx-auto max-w-7xl px-5 pb-20 md:px-10 md:pb-28">
      <SectionHead kicker={s.kicker} title={s.title} sub={s.sub} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {s.items.map((it, i) => {
          const Icon = icons[i] ?? Layers;
          const tags: string[] = it.tags;
          return (
            <Reveal key={it.t} delay={(i % 3) * 0.07}>
              <div className="card h-full p-6">
                <Icon size={20} className="text-accent" />
                <h3 className="mt-5 text-[17px] font-semibold">{it.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{it.d}</p>
                {tags.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {tags.map((g) => <li key={g} className="serif-i rounded border border-line px-3 py-1 text-sm">{g}</li>)}
                  </ul>
                )}
              </div>
            </Reveal>
          );
        })}
        <Reveal>
          <div className="card h-full p-6">
            <Rocket size={20} className="text-accent" />
            <h3 className="mt-5 text-[17px] font-semibold">{s.deploy}</h3>
            <ul className="mt-5 flex flex-wrap gap-2"><li className="serif-i rounded border border-line px-3 py-1 text-sm">Vercel</li></ul>
          </div>
        </Reveal>
      </div>
      <Reveal className="mt-4">
        <div className="card flex flex-col gap-2 p-6 md:flex-row md:items-center md:justify-between">
          <h3 className="text-[17px] font-semibold">{s.learningTitle}</h3>
          <p className="text-sm text-muted">{s.learning}</p>
        </div>
      </Reveal>
    </section>
  );
}

const sIcons = [Globe, Smartphone, Cpu, LayoutGrid, Plug, Wrench];
export function Services() {
  const { t } = useApp();
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <SectionHead kicker={t.services.kicker} title={t.services.title} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {t.services.items.map((it, i) => {
          const Icon = sIcons[i] ?? Boxes;
          return (
            <Reveal key={it.t} delay={(i % 3) * 0.07}>
              <div className="card group h-full p-7 transition-transform hover:-translate-y-1">
                <Icon size={22} className="text-accent" />
                <h3 className="serif mt-6 text-2xl">{it.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{it.d}</p>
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
    <section id="mayelia" className="mx-auto max-w-7xl px-5 pb-20 md:px-10 md:pb-28">
      <div className="card relative overflow-hidden p-7 md:p-14">
        <Sparkle className="absolute right-8 top-8" />
        <p className="kicker">{m.kicker}</p>
        <h2 className="serif mt-4 text-[34px] leading-tight md:text-6xl">{m.title}</h2>
        <p className="serif-i mt-6 max-w-2xl text-2xl leading-snug md:text-3xl">« {m.quote} »</p>
        <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.8] text-muted">{m.vision}</p>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="kicker mb-4">{m.areasTitle}</h3>
            <ul className="flex flex-wrap gap-2">{m.areas.map((a) => <li key={a} className="rounded border border-line px-3 py-2 text-sm">{a}</li>)}</ul>
          </div>
          <div>
            <h3 className="kicker mb-4">{m.relTitle}</h3>
            <ol className="space-y-3">{m.rel.map((r, i) => <li key={r} className="flex gap-4 text-sm"><span className="serif-i text-accent">0{i + 1}</span>{r}</li>)}</ol>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={`mailto:${site.email}`} className="btn btn-ink">{m.contact}</a>
          <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-line">{m.youtube}</a>
        </div>
      </div>
    </section>
  );
}
