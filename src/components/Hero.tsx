"use client";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useApp } from "./Providers";
import { Sparkle } from "./ui";

// Entrée en douceur, en CSS : le texte est lisible même avant le chargement du JavaScript.
const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export function Hero() {
  const { t, site, projects } = useApp();
  const h = t.hero;
  const icons = projects.filter((p) => p.icon).slice(0, 4);
  const first = h.h.findIndex(([, ital]) => ital);

  return (
    <section id="top" className="grid-bg relative overflow-x-clip pb-[64px] pt-[96px] lg:pb-[96px] lg:pt-[128px]">
      <div className="mx-auto max-w-[1120px] px-5 lg:grid lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-14 lg:px-10">
        <div className="min-w-0">
          <p className="hr-in inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-card py-1.5 pl-1.5 pr-4 shadow-sm">
            {site.portrait && (
              <span className="relative h-8 w-8 shrink-0">
                <Image src={site.portrait} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover object-[50%_28%]" />
                <span className="hr-dot absolute -bottom-0.5 -right-0.5 h-[10px] w-[10px] rounded-full border-2 border-card bg-emerald-500" />
              </span>
            )}
            <span className="truncate text-[11.5px] font-semibold text-fg">{h.badge}</span>
          </p>

          <h1 style={delay(0.08)} className="hr-in mt-5 text-[33px] font-bold leading-[1.18] tracking-[-0.025em] text-fg min-[400px]:text-[38px] lg:mt-7 lg:text-[56px] lg:leading-[1.12]">
            {h.h.map(([txt, ital], i) => (
              <span key={i}>
                {ital
                  ? <span className={`serif-i text-[1.14em] tracking-normal ${i === first ? "hr-stroke" : ""}`}>{txt}</span>
                  : txt}
                {i < h.h.length - 1 ? " " : <span aria-hidden="true" className="text-accent">.</span>}
              </span>
            ))}
          </h1>

          <p style={delay(0.16)} className="hr-in mt-5 max-w-[500px] text-[14px] leading-[23px] text-body lg:text-[16px] lg:leading-[27px]">{h.text}</p>

          <div style={delay(0.22)} className="hr-in mt-7 flex max-w-[460px] gap-2.5 max-[359px]:flex-col">
            <a href="#projects" className="group flex h-[52px] flex-[1.35] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-fg px-4 text-[13px] font-semibold text-bg shadow-[0_14px_24px_-16px_rgba(0,0,0,.7)] transition-colors hover:bg-accent hover:text-white max-[359px]:flex-none">
              {t.cta.explore}<ArrowDown size={15} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a href="#contact" className="flex h-[52px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-card px-4 text-[13px] font-semibold text-fg transition-colors hover:border-fg max-[359px]:flex-none">
              {t.cta.contact}
            </a>
          </div>

          <p style={delay(0.28)} className="hr-in mt-6 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">{h.slogan}</p>
        </div>

        {/* Carte photo */}
        <div style={delay(0.2)} className="hr-in relative mx-auto mt-10 w-full max-w-[440px] pb-9 lg:mt-0">
          <div aria-hidden className="hr-glow absolute -inset-6 -z-0" />
          <div className="relative rounded-[32px] border border-line bg-card p-2 shadow-[0_30px_60px_-34px_rgba(0,0,0,.5)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[25px] bg-[#c9663b]">
              {site.portrait ? (
                <Image src={site.portrait} alt={`${site.owner} — ${site.name}`} fill priority sizes="(max-width:1023px) 90vw, 440px" className="object-cover object-top" />
              ) : (
                <span className="absolute inset-0 grid place-items-center text-[13px] font-semibold text-white">{h.portrait}</span>
              )}
              <span className="absolute right-3 top-3 rounded-full bg-[rgba(255,255,255,.92)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#151515]">{h.tagTop}</span>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(8,8,16,.92)] via-[rgba(8,8,16,.6)] to-transparent px-5 pb-12 pt-16 text-white">
                <p className="serif text-[27px] leading-[1.08]">{site.owner}</p>
                <p className="mt-1.5 text-[11.5px] font-medium text-[rgba(255,255,255,.82)]">{h.tagBottom} · {h.cardText}</p>
              </div>
            </div>
          </div>
          {/* Les applications, avec leurs vraies icônes : un toucher mène à la liste */}
          <a href="#projects" className="absolute bottom-0 left-3 right-3 flex h-[68px] items-center gap-2.5 sm:left-4 sm:right-4 sm:gap-3 rounded-[22px] border border-line bg-card pl-3.5 pr-3 shadow-[0_22px_34px_-22px_rgba(0,0,0,.55)] transition-transform hover:-translate-y-0.5">
            <span className="flex shrink-0 -space-x-2.5" aria-hidden>
              {icons.map((p, i) => <Image key={p.slug} src={p.icon!} alt="" width={38} height={38} className={`h-[38px] w-[38px] rounded-[11px] border-2 border-card ${i > 2 ? "max-[399px]:hidden" : i > 1 ? "max-[339px]:hidden" : ""}`} />)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline gap-1.5">
                <span className="serif text-[26px] leading-none text-navy">{h.s1v}</span>
                <span className="truncate text-[10px] text-muted">{h.s1s}</span>
              </span>
              <span className="mt-0.5 line-clamp-2 block text-[11px] font-semibold leading-[13px] text-fg">{h.s1l}</span>
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-white"><ArrowUpRight size={16} /></span>
          </a>
          <Sparkle className="absolute -right-2 top-[34%] hidden lg:block" size={20} />
        </div>
      </div>
    </section>
  );
}
