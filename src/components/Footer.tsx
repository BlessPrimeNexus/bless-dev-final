"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowUp, Moon, Sun, Mail } from "lucide-react";
import { useApp } from "./Providers";
import { BRAND, Logo } from "./ui";

const links = ["about", "skills", "projects", "mayelia", "services", "contact"] as const;

function Choice<T extends string>({ label, value, options, onPick }: { label: string; value: T; options: [T, React.ReactNode][]; onPick: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="ft-surface inline-flex rounded-full border border-line p-1">
      {options.map(([v, content]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => value !== v && onPick(v)}
          className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[11px] font-semibold transition-colors ${value === v ? "bg-fg text-bg" : "text-body hover:text-fg"}`}>
          {content}
        </button>
      ))}
    </div>
  );
}

export function Footer() {
  const { t, site, lang, setLang, theme, toggleTheme } = useApp();
  const home = usePathname() === "/";
  const socials = [
    { name: "Instagram", href: site.social.instagram, key: "instagram" },
    { name: "Facebook", href: site.social.facebook, key: "facebook" },
    { name: "Telegram", href: site.social.telegram, key: "telegram" },
    { name: "YouTube", href: site.social.youtube, key: "youtube" },
    { name: "WhatsApp", href: site.whatsapp, key: "whatsapp" },
  ];
  const heading = "mb-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-body";

  return (
    <footer className="site-foot relative overflow-hidden">
      {/* Filet de couleur de marque */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#ffb21f] via-[#f2551d] to-[#1e2a5e]" aria-hidden />

      {/* Bandeau d'appel à l'action : carte sombre dans les deux thèmes */}
      <div className="mx-auto max-w-[1120px] px-5 pt-12 lg:px-10">
        <div className="d3-tile ft-cta flex flex-col gap-7 rounded-[22px] p-6 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/60">
              <span className="ft-dot" aria-hidden />{t.hero.badge}
            </p>
            <p className="serif mt-4 text-[29px] leading-[1.12] text-white md:text-[38px]">
              {t.footer.ctaTitle} <span className="serif-i whitespace-nowrap !text-[#aab6ff]">{t.footer.ctaAccent}</span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 max-[359px]:grid-cols-1 md:flex">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-yellow !h-11 !justify-center !px-3 !text-[10px]">WhatsApp <ArrowUpRight size={14} /></a>
            <a href={`mailto:${site.email}`} className="btn !h-11 !justify-center !px-3 border border-white/20 text-white hover:border-white !text-[10px] whitespace-nowrap"><Mail size={14} />{t.cta.email}</a>
          </div>
        </div>
      </div>

      {/* Colonnes */}
      <div className="mx-auto max-w-[1120px] px-5 pb-10 pt-12 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_1.1fr] lg:gap-14">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo size={30} />
              <span className="text-[19px] font-bold">{site.name}</span>
            </div>
            <p className="serif-i mt-4 max-w-[300px] text-[19px] leading-[1.35]">
              {t.footer.tagline}
            </p>
            <ul className="mt-5 space-y-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-body">
              {[site.entrepreneurial, site.company].map((name) => (
                <li key={name} className="flex items-center gap-2.5"><span className="h-[5px] w-[5px] shrink-0 rounded-full bg-accent" aria-hidden />{name}</li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <p className={heading}>{t.footer.nav}</p>
            <ul className="grid grid-cols-2 gap-x-5">
              {links.map((l) => (
                <li key={l}>
                  <a href={home ? `#${l}` : `/#${l}`} className="group flex items-center justify-between gap-2 border-b border-line py-3 text-[13px] font-medium transition-colors hover:border-accent">
                    {t.nav[l]}
                    <ArrowUpRight size={13} aria-hidden className="shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2 lg:col-span-1">
            <p className={heading}>{t.footer.follow}</p>
            <ul className="flex flex-wrap gap-2.5">
              {socials.map(({ name, href, key }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}
                    className="ft-surface grid h-12 w-12 place-items-center rounded-[14px] border border-line transition-all duration-300 hover:-translate-y-1 hover:border-[#f26b1d] hover:!bg-[#f26b1d] hover:text-white">
                    <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden><path d={BRAND[key]} /></svg>
                  </a>
                </li>
              ))}
            </ul>
            <p className={`${heading} mt-7`}>{t.footer.lang} · {t.footer.theme}</p>
            <div className="flex flex-wrap gap-2.5">
              <Choice label={t.footer.lang} value={lang} onPick={setLang} options={[["fr", "Français"], ["en", "English"]]} />
              <Choice label={t.footer.theme} value={theme} onPick={toggleTheme}
                options={[["light", <><Sun size={13} aria-hidden />{t.footer.light}</>], ["dark", <><Moon size={13} aria-hidden />{t.footer.dark}</>]]} />
            </div>
          </div>
        </div>
      </div>

      {/* Barre de bas de page */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-4 px-5 py-6 text-[11px] text-body md:flex-row md:items-center md:justify-between lg:px-10">
          <div className="space-y-1.5">
            <p suppressHydrationWarning>© {new Date().getFullYear()} {site.company}. {t.footer.rights}</p>
            <Link href="/confidentialite" className="-my-1 inline-block py-2 underline underline-offset-4 transition-colors hover:text-fg">{t.footer.privacy}</Link>
          </div>
          <p className="serif-i text-[15px]">{site.signature}</p>
          <a href="#top" className="ft-surface inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 font-semibold text-fg transition-colors hover:border-accent"><ArrowUp size={13} className="text-accent" />{t.footer.top}</a>
        </div>
      </div>

      {/* Signature : le nom en très grand */}
      <div className="ft-word-wrap" aria-hidden>
        <p className="ft-word serif" style={{ "--n": Math.max(site.name.length, 6) } as React.CSSProperties}>{site.name}</p>
      </div>
    </footer>
  );
}
