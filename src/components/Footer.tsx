"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowUp, Moon, Sun, Mail } from "lucide-react";
import { useApp } from "./Providers";
import { BRAND, Logo } from "./ui";

const links = ["about", "skills", "projects", "mayelia", "services", "contact"] as const;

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

  return (
    <footer className="dark-section relative overflow-hidden">
      {/* Filet de couleur de marque */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#ffb21f] via-[#f2551d] to-[#1e2a5e]" aria-hidden />

      {/* Bandeau d'appel à l'action */}
      <div className="mx-auto max-w-[1120px] px-5 pt-14 lg:px-10">
        <div className="flex flex-col gap-6 rounded-[20px] border border-white/10 bg-white/[0.03] p-7 md:flex-row md:items-center md:justify-between md:p-9">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/50">{t.footer.follow}</p>
            <p className="serif mt-3 text-[26px] leading-[1.15] text-white md:text-[32px]">
              {t.footer.ctaTitle} <span className="serif-i !text-[#aab6ff]">{t.footer.ctaAccent}</span>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-yellow !h-11 !text-[10px]">WhatsApp <ArrowUpRight size={14} /></a>
            <a href={`mailto:${site.email}`} className="btn !h-11 border border-white/20 text-white hover:border-white !text-[10px]"><Mail size={14} />{t.cta.email}</a>
          </div>
        </div>
      </div>

      {/* Colonnes */}
      <div className="mx-auto max-w-[1120px] px-5 pb-12 pt-14 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo size={30} />
              <span className="text-[19px] font-bold">{site.name}</span>
            </div>
            <p className="serif-i mt-5 max-w-[280px] text-[17px] leading-[1.4] !text-[#c9cdf0]">
              {t.footer.tagline}
            </p>
            <div className="mt-6 space-y-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
              <p>{site.entrepreneurial}</p>
              <p>{site.company}</p>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="label mb-5 !text-white !opacity-50">{t.footer.nav}</p>
            <ul className="space-y-3 text-[13px]">
              {links.map((l) => (
                <li key={l}><a href={home ? `#${l}` : `/#${l}`} className="group inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white">{t.nav[l]}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label mb-5 !text-white !opacity-50">{t.footer.follow}</p>
            <ul className="flex flex-wrap gap-2.5">
              {socials.map(({ name, href, key }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f26b1d] hover:bg-[#f26b1d] hover:text-white">
                    <svg viewBox="0 0 24 24" width={17} height={17} fill="currentColor" aria-hidden><path d={BRAND[key]} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-5 !text-white !opacity-50">{t.footer.lang} · {t.footer.theme}</p>
            <div className="flex gap-2">
              <select aria-label={t.footer.lang} value={lang} onChange={(e) => setLang(e.target.value as "fr" | "en")} className="h-11 flex-1 rounded-full border border-white/15 bg-transparent px-4 text-[12px] text-white outline-none focus:border-white/40">
                <option value="fr" className="bg-[#111]">Français</option>
                <option value="en" className="bg-[#111]">English</option>
              </select>
              <button onClick={toggleTheme} aria-label={t.a11y.theme} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-white">
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            </div>
            <Link href="/confidentialite" className="mt-6 inline-flex text-[12px] text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline">{t.footer.privacy}</Link>
          </div>
        </div>
      </div>

      {/* Barre de bas de page */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-5 py-6 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>{site.company}. {t.footer.rights}</p>
          <p className="serif-i text-[14px] !text-[#aab6ff]">{site.signature}</p>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-white"><ArrowUp size={13} />{t.footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
