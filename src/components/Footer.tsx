"use client";
import { Fragment } from "react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { ArrowUpRight, ArrowUp, Moon, Sun, Mail } from "lucide-react";
import { useApp } from "./Providers";
import { BRAND, Logo } from "./ui";

const allLinks = ["about", "skills", "projects", "mayelia", "services", "products", "contact"] as const;

function Choice<T extends string>({ label, value, options, onPick }: { label: string; value: T; options: [T, React.ReactNode, string][]; onPick: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="ft-surface inline-flex rounded-full border border-line p-[3px]">
      {options.map(([v, content, name]) => (
        <button key={v} type="button" aria-label={name} title={name} aria-pressed={value === v} onClick={() => value !== v && onPick(v)}
          className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-3.5 text-[11px] font-semibold transition-colors ${value === v ? "bg-fg text-bg" : "text-body hover:text-fg"}`}>
          {content}
        </button>
      ))}
    </div>
  );
}

export function Footer() {
  const { t, site, shop, lang, setLang, theme, toggleTheme } = useApp();
  const links = shop.visible ? allLinks : allLinks.filter((l) => l !== "products");
  // Pas usePathname : voir Header.
  const home = useSelectedLayoutSegment() === null;
  const socials = [
    { name: "Instagram", href: site.social.instagram, key: "instagram" },
    { name: "Facebook", href: site.social.facebook, key: "facebook" },
    { name: "Telegram", href: site.social.telegram, key: "telegram" },
    { name: "YouTube", href: site.social.youtube, key: "youtube" },
    { name: "WhatsApp", href: site.whatsapp, key: "whatsapp" },
  ];
  return (
    <footer className="site-foot relative overflow-hidden">
      {/* Filet de couleur de marque */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#ffb21f] via-[#f2551d] to-[#1e2a5e]" aria-hidden />

      <div className="mx-auto max-w-[1120px] px-5 pt-7 lg:px-10 lg:pt-10">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-12">
          {/* Marque et retour en haut */}
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5">
                <Logo size={26} />
                <span className="text-[17px] font-bold">{site.name}</span>
              </span>
              <a href="#top" aria-label={t.footer.top} title={t.footer.top} className="ft-surface grid h-10 w-10 place-items-center rounded-full border border-line text-accent transition-colors hover:border-accent lg:hidden"><ArrowUp size={15} /></a>
            </div>
            <p className="serif-i mt-2 text-[15px] leading-[1.35]">{t.footer.tagline}</p>
          </div>

          {/* Appel à l'action compact */}
          <div className="d3-tile ft-cta flex flex-col gap-3.5 rounded-[18px] p-4 md:flex-row md:items-center md:justify-between md:px-6">
            <p className="serif text-[21px] leading-[1.15] text-white md:text-[24px]">
              {t.footer.ctaTitle} <span className="serif-i whitespace-nowrap !text-[#aab6ff]">{t.footer.ctaAccent}</span>
            </p>
            <div className="grid grid-cols-2 gap-2.5 md:flex md:shrink-0">
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-yellow !h-10 !justify-center !px-3 !text-[10px]">WhatsApp <ArrowUpRight size={13} /></a>
              <a href={`mailto:${site.email}`} className="btn !h-10 !justify-center !px-3 border border-white/20 text-white hover:border-white !text-[10px] whitespace-nowrap"><Mail size={13} />E-mail</a>
            </div>
          </div>
        </div>

        {/* Liens sur deux lignes au plus */}
        <nav aria-label="Footer" className="mt-5 lg:mt-8">
          <ul className={`${links.length > 6 ? "flex flex-wrap gap-x-6" : "grid grid-cols-3 gap-x-3"} md:flex md:flex-wrap md:gap-x-8`}>
            {links.map((l) => (
              <li key={l}>
                <a href={home ? `#${l}` : `/#${l}`} className="block py-2 text-[12.5px] font-medium text-body transition-colors hover:text-fg">{t.nav[l]}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Réseaux, langue et thème */}
        <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <ul className="flex gap-2">
            {socials.map(({ name, href, key }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}
                  className="ft-surface grid h-10 w-10 place-items-center rounded-[12px] border border-line transition-all duration-300 hover:-translate-y-1 hover:border-[#f26b1d] hover:!bg-[#f26b1d] hover:text-white">
                  <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" aria-hidden><path d={BRAND[key]} /></svg>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2.5">
            <Choice label={t.footer.lang} value={lang} onPick={setLang} options={[["fr", "Français", "Français"], ["en", "English", "English"]]} />
            <Choice label={t.footer.theme} value={theme} onPick={toggleTheme}
              options={[["light", <Fragment key="l"><Sun size={13} aria-hidden />{t.footer.light}</Fragment>, t.footer.light], ["dark", <Fragment key="d"><Moon size={13} aria-hidden />{t.footer.dark}</Fragment>, t.footer.dark]]} />
          </div>
        </div>

        {/* Mentions */}
        <div className="mt-5 flex flex-col gap-1.5 border-t border-line py-4 text-[10.5px] text-body md:flex-row md:items-center md:justify-between">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span suppressHydrationWarning>© {new Date().getFullYear()} {site.company}. {t.footer.rights}</span>
            <Link href="/confidentialite" className="-my-1 inline-block py-1.5 underline underline-offset-4 transition-colors hover:text-fg">{t.footer.privacy}</Link>
          </p>
          <p className="serif-i text-[13px]">{site.signature}</p>
          <a href="#top" className="hidden items-center gap-2 font-semibold text-fg transition-colors hover:text-accent lg:inline-flex"><ArrowUp size={13} className="text-accent" />{t.footer.top}</a>
        </div>
      </div>

      {/* Signature : le nom en grand */}
      <div className="ft-word-wrap" aria-hidden>
        <p className="ft-word serif" style={{ "--n": Math.max(site.name.length, 6) } as React.CSSProperties}>{site.name}</p>
      </div>
    </footer>
  );
}
