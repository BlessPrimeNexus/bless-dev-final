"use client";
import Link from "next/link";
import Image from "next/image";
import { Gauge, LayoutGrid, Handshake, Globe, Smartphone, Code2, Layers, Plug, Wrench, Sparkles, Cpu, PenTool, Lightbulb, Mail, Youtube } from "lucide-react";
import { useApp } from "./Providers";
import { Reveal, Sparkle } from "./ui";
import { techLogos } from "@/data/techLogos";
import { useNav } from "./useNav";
import { PathArt, ServiceArt, ValueArt } from "./CardArt";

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
            <PathArt steps={a.path} />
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
            <div className="tk-3d relative mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
              <ul className="marquee flex gap-[19px] py-2">
                {loop.map((tl, i) => (
                  <li key={`${tl.name}-${i}`} title={tl.name} className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-[12px] border border-line bg-white shadow-[0_6px_14px_-8px_rgba(0,0,0,.3)]">
                    <svg role="img" aria-label={tl.name} style={{ width: 24, height: 24, display: "block", flexShrink: 0 }} viewBox="0 0 24 24"><path d={tl.d} fill={tl.color} /></svg>
                  </li>
                ))}
              </ul>
            </div>
            <div className="my-6 h-px w-full bg-line" />
            <ul className="art flex flex-wrap gap-2">
              {s.line.split("·").map((w, i) => (
                <li key={w} className="art-flip rounded-full border border-line bg-bg px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em]" style={{ "--i": i } as React.CSSProperties}>{w.trim()}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        {t.values.map((v, i) => {
          const Icon = vIcons[v.k as keyof typeof vIcons];
          return (
            <Reveal key={v.k} delay={i * 0.05}>
              <div className={`${i % 2 ? "d3-r" : "d3-l"} rounded-[20px] border border-line bg-card p-[24px]`}>
                <ValueArt k={v.k} flow={t.about.flow} />
                <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-chip text-accent"><Icon size={16} strokeWidth={1.8} /></span>
                <h3 className="mt-[14px] text-[13.5px] font-semibold tracking-[-0.01em]">{v.t}</h3>
                <p className="mt-2 text-[9.5px] leading-[15.5px] text-muted">{v.d}</p>
                <p className="serif-i mt-5 text-[19px] leading-none">{v.g}</p>
              </div>
            </Reveal>
          );
        })}

        <Reveal>
          <div className="d3 card relative overflow-hidden p-[38px]">
            <div aria-hidden className="teaser-glow absolute -right-16 -top-16 h-44 w-44 rounded-full" />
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

// Une icône par domaine, dans l'ordre de la liste ; un domaine ajouté au tableau de bord reçoit la dernière.
const aIcons = [Smartphone, Globe, Code2, Wrench, Cpu, PenTool, Lightbulb];

export function Mayelia() {
  const { t, site, projects } = useApp();
  const m = t.mayelia;
  const nav = useNav();
  const apps = projects.filter((p) => p.icon);
  const float = apps.slice(0, 3);
  return (
    <section id="mayelia" className="py-[72px]">
      <div className={col}>
        <Reveal soft>
          <p className="label mb-6 text-center">{m.kicker}</p>
          <div className="d3-tall card overflow-hidden p-[10px]">
            {/* La couverture : le nom de l'entreprise et sa promesse, comme une carte de visite */}
            <div className="my-cover relative overflow-hidden rounded-[14px] px-6 pb-8 pt-7 text-white">
              <div aria-hidden className="my-floats">
                {float.map((p, i) => <Image key={p.slug} src={p.icon!} alt="" width={52} height={52} className={`my-float my-float-${i + 1}`} />)}
              </div>
              <Sparkle className="absolute right-5 top-[104px]" size={14} />
              <h2 className="serif relative mt-[74px] max-w-full text-[clamp(31px,10.4vw,46px)] leading-[0.98] [overflow-wrap:anywhere]">{m.title}</h2>
              <span aria-hidden className="mt-5 block h-[3px] w-14 rounded-full bg-gradient-to-r from-[#ffb21f] to-[#f2551d]" />
              <p className="serif-i mt-5 text-[19px] leading-[26px] !text-[#c9cdf0]">«&nbsp;{t.teaser.title}&nbsp;»</p>
            </div>

            <div className="px-[22px] pb-[22px] pt-6">
              <p className="text-[12px] leading-[20px] text-body">{m.vision}</p>

              <h3 className="label mb-3 mt-8">{m.areasTitle}</h3>
              <ul className="grid grid-cols-2 gap-2 max-[359px]:grid-cols-1">
                {m.areas.map((a, i) => {
                  const Icon = aIcons[i] ?? Layers;
                  const wide = m.areas.length % 2 === 1 && i === m.areas.length - 1;
                  return (
                    <li key={a} className={`d3-tile flex min-w-0 gap-2.5 rounded-[14px] border border-line bg-bg p-3 ${wide ? "col-span-2 items-center max-[359px]:col-span-1" : "flex-col max-[359px]:flex-row max-[359px]:items-center"}`}>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] bg-chip text-accent"><Icon size={15} strokeWidth={1.8} /></span>
                      <span className="text-[11px] font-semibold leading-[15px] [overflow-wrap:anywhere]">{a}</span>
                    </li>
                  );
                })}
              </ul>

              {apps.length > 0 && (
                <>
                  <h3 className="label mb-3 mt-8">{m.appsTitle}</h3>
                  <ul className="flex flex-wrap gap-2.5">
                    {apps.map((p) => (
                      <li key={p.slug} className="d3-tile">
                        <Link href={`/projets/${p.slug}`} onClick={(e) => nav(e, `/projets/${p.slug}`)} aria-label={`${t.cta.discover} : ${p.name}`} title={p.name}
                          className="block rounded-[12px] transition-transform hover:-translate-y-1 active:scale-95">
                          <Image src={p.icon!} alt="" width={46} height={46} className="h-[46px] w-[46px] rounded-[12px] shadow-[0_10px_18px_-10px_rgba(10,10,30,.55)]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <h3 className="label mb-4 mt-8">{m.relTitle}</h3>
              <ol>
                {m.rel.map((r, i) => {
                  const cut = r.indexOf(":");
                  const name = cut > 0 ? r.slice(0, cut).trim() : r;
                  const role = cut > 0 ? r.slice(cut + 1).trim() : "";
                  const last = i === m.rel.length - 1;
                  return (
                    <li key={r} className={`relative flex gap-3.5 ${last ? "" : "pb-4"}`}>
                      {!last && <span aria-hidden className="my-line absolute bottom-0 left-[19px] top-10 w-[2px]" />}
                      <span className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border ${last ? "border-transparent bg-[#131313] text-white dark-ring" : "border-line bg-bg"}`}>
                        <span className="serif-i text-[16px] leading-none" style={last ? { color: "#ffb21f" } : undefined}>0{i + 1}</span>
                      </span>
                      <span className={`d3-tile min-w-0 flex-1 rounded-[14px] border px-3.5 py-2.5 ${last ? "border-accent bg-card" : "border-line bg-bg"}`}>
                        <span className="block text-[12px] font-bold leading-[16px] [overflow-wrap:anywhere]">{name}</span>
                        {role && <span className="mt-0.5 block text-[10.5px] leading-[15px] text-muted">{role}</span>}
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-8 flex flex-col gap-3">
                <a href={`mailto:${site.email}`} className="btn btn-dark !justify-center"><Mail size={14} />{t.cta.email}</a>
                <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-outline !h-[45px] !justify-center"><Youtube size={15} />{m.youtube}</a>
              </div>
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
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-[13px] bg-chip text-accent"><Icon size={18} strokeWidth={1.8} /></span>
                    <ServiceArt i={i} />
                  </div>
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
