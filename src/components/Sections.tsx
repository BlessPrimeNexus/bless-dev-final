"use client";
import { Gauge, LayoutGrid, Handshake, Globe, Smartphone, Code2, Layers, Plug, Wrench, Sparkles } from "lucide-react";
import { useApp } from "./Providers";
import { Reveal, Sparkle } from "./ui";
import { techLogos } from "@/data/techLogos";

const col = "mx-auto w-full max-w-[640px] px-5";

export function About() {
  const { t } = useApp();
  const a = t.about;
  return (
    <section id="about" className="pb-10 pt-[10px]">
      <Reveal className="mb-14 text-center">
        <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-fg">{a.kicker}</p>
      </Reveal>
      <div className={col}>
        <Reveal>
          <div className="d3 card relative p-[38px]">
            <Sparkle className="absolute right-6 top-6" size={14} />
            <p className="label">{a.chemin}</p>
            <h2 className="serif mt-7 text-[22px] leading-[30px] tracking-[-0.005em]">{a.title}</h2>
            <div className="my-6 h-px w-full bg-line" />
            <p className="text-[11px] leading-[18px] text-body">{a.text}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const vIcons = { perf: Gauge, ux: LayoutGrid, clarity: Handshake } as const;

export function Skills() {
  const { t, site } = useApp();
  const s = t.tech;
  const loop = [...techLogos, ...techLogos];
  return (
    <section id="skills" className="pb-[72px]">
      <div className={`${col} space-y-8`}>
        <Reveal>
          <div className="d3 card p-[38px]">
            <p className="label">{s.kicker}</p>
            <h3 className="mt-7 text-[14px] font-semibold tracking-[-0.01em]">{s.title}</h3>
            <p className="mt-3 max-w-[260px] text-[9.5px] leading-[15px] text-muted">{s.sub}</p>
            <div className="tk-3d relative mt-[56px] overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
              <ul className="marquee flex gap-[19px] py-2">
                {loop.map((tl, i) => (
                  <li key={`${tl.name}-${i}`} title={tl.name} className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-[6px] border border-line bg-white shadow-[0_6px_14px_-8px_rgba(0,0,0,.3)]">
                    <svg role="img" aria-label={tl.name} style={{ width: 24, height: 24, display: "block", flexShrink: 0 }} viewBox="0 0 24 24"><path d={tl.d} fill={tl.color} /></svg>
                  </li>
                ))}
              </ul>
            </div>
            <div className="my-6 h-px w-full bg-line" />
            <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-fg opacity-75">{s.line}</p>
          </div>
        </Reveal>

        {t.values.map((v, i) => {
          const Icon = vIcons[v.k as keyof typeof vIcons];
          return (
            <Reveal key={v.k} delay={i * 0.05}>
              <div className={`${i % 2 ? "d3-r" : "d3-l"} rounded-[20px] border border-line bg-card p-[38px]`}>
                <Icon size={15} strokeWidth={1.6} />
                <h3 className="mt-[18px] text-[13.5px] font-semibold tracking-[-0.01em]">{v.t}</h3>
                <p className="mt-2 text-[9.5px] leading-[15.5px] text-muted">{v.d}</p>
                <p className="serif-i mt-5 text-[19px] leading-none">{v.g}</p>
              </div>
            </Reveal>
          );
        })}

        <Reveal>
          <div className="d3 card p-[38px]">
            <span className="inline-flex h-[18px] items-center gap-1.5 rounded bg-chip px-2.5 text-[7px] font-bold uppercase tracking-[0.1em] text-[#444]"><Sparkles size={9} />{t.teaser.badge}</span>
            <h3 className="serif mt-5 text-[19px] leading-[26px]">{t.teaser.title}</h3>
            <p className="mt-3 text-[9.5px] leading-[15.5px] text-muted">{t.teaser.text}</p>
            <a href={site.whatsappChannelUrl} target="_blank" rel="noopener noreferrer" className="btn btn-yellow mt-7 w-full !h-[45px] !text-[9px]"><Layers size={13} />{t.cta.mayelia}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Mayelia() {
  const { t, site } = useApp();
  const m = t.mayelia;
  return (
    <section id="mayelia" className="py-[72px]">
      <div className={col}>
        <Reveal>
          <p className="label mb-6 text-center">{m.kicker}</p>
          <div className="d3 card relative p-[38px]">
            <Sparkle className="absolute right-6 top-6" size={14} />
            <h2 className="serif text-[28px] leading-[1.1]">{m.title}</h2>
            <p className="serif-i mt-5 text-[19px] leading-[26px]">« {t.teaser.title} »</p>
            <p className="mt-4 text-[11px] leading-[18px] text-body">{m.vision}</p>
            <div className="my-6 h-px w-full bg-line" />
            <h3 className="label mb-3">{m.areasTitle}</h3>
            <ul className="flex flex-wrap gap-2">{m.areas.map((a) => <li key={a} className="rounded bg-chip px-2.5 py-1.5 text-[9px] font-medium">{a}</li>)}</ul>
            <div className="my-6 h-px w-full bg-line" />
            <h3 className="label mb-3">{m.relTitle}</h3>
            <ol className="space-y-3">{m.rel.map((r, i) => <li key={r} className="flex gap-3 text-[10.5px] leading-snug"><span className="serif-i text-[16px] leading-none">0{i + 1}</span>{r}</li>)}</ol>
            <div className="mt-8 flex flex-col gap-4">
              <a href={`mailto:${site.email}`} className="btn btn-dark">{t.cta.email}</a>
              <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-outline">{m.youtube}</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const sIcons = [Globe, Smartphone, Code2, Layers, Plug, Wrench];
export function Services() {
  const { t } = useApp();
  return (
    <section id="services" className="pb-[72px]">
      <div className={col}>
        <Reveal className="mb-8">
          <p className="label">{t.services.kicker}</p>
          <h2 className="serif mt-4 text-[28px] leading-[1.1]">{t.services.title}</h2>
        </Reveal>
        <div className="space-y-4">
          {t.services.items.map((it, i) => {
            const Icon = sIcons[i] ?? Layers;
            return (
              <Reveal key={it.t} delay={(i % 3) * 0.05}>
                <div className={`${i % 2 ? "d3-r" : "d3-l"} rounded-[20px] border border-line bg-card p-[30px]`}>
                  <Icon size={15} strokeWidth={1.6} />
                  <h3 className="mt-4 text-[13.5px] font-semibold tracking-[-0.01em]">{it.t}</h3>
                  <p className="mt-2 text-[9.5px] leading-[15.5px] text-muted">{it.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
