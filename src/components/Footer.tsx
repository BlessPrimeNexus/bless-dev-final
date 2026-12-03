"use client";
import Link from "next/link";
import { ArrowUpRight, ArrowUp, Moon, Sun, Mail } from "lucide-react";
import { useApp } from "./Providers";
import { site } from "@/data/site";
import { Logo } from "./ui";

const BRAND: Record<string, string> = {instagram: "M7.03.084c-1.277.06-2.149.264-2.91.563a5.9 5.9 0 0 0-2.124 1.388 5.9 5.9 0 0 0-1.38 2.127C.321 4.926.12 5.8.064 7.076s-.069 1.688-.063 4.947.021 3.667.083 4.947c.061 1.277.264 2.149.563 2.911.308.789.72 1.457 1.388 2.123a5.9 5.9 0 0 0 2.129 1.38c.763.295 1.636.496 2.913.552 1.278.056 1.689.069 4.947.063s3.668-.021 4.947-.082c1.28-.06 2.147-.265 2.91-.563a5.9 5.9 0 0 0 2.123-1.388 5.9 5.9 0 0 0 1.38-2.129c.295-.763.496-1.636.551-2.912.056-1.28.07-1.69.063-4.948-.006-3.258-.02-3.667-.081-4.947-.06-1.28-.264-2.148-.564-2.911a5.9 5.9 0 0 0-1.387-2.123 5.86 5.86 0 0 0-2.128-1.38C19.074.322 18.202.12 16.924.066 15.647.009 15.236-.006 11.977 0S8.31.021 7.03.084m.14 21.693c-1.17-.05-1.805-.245-2.228-.408a3.7 3.7 0 0 1-1.382-.895 3.7 3.7 0 0 1-.9-1.378c-.165-.423-.363-1.058-.417-2.228-.06-1.264-.072-1.644-.08-4.848-.006-3.204.006-3.583.061-4.848.05-1.169.246-1.805.408-2.228.216-.561.477-.96.895-1.382a3.7 3.7 0 0 1 1.379-.9c.423-.165 1.057-.361 2.227-.417 1.265-.06 1.644-.072 4.848-.08 3.203-.006 3.583.006 4.85.062 1.168.05 1.804.244 2.227.408.56.216.96.475 1.382.895s.681.817.9 1.378c.165.422.362 1.056.417 2.227.06 1.265.074 1.645.08 4.848.005 3.203-.006 3.583-.061 4.848-.051 1.17-.245 1.805-.408 2.23-.216.56-.477.96-.896 1.38a3.7 3.7 0 0 1-1.378.9c-.422.165-1.058.362-2.226.418-1.266.06-1.645.072-4.85.079s-3.582-.006-4.848-.06m9.783-16.192a1.44 1.44 0 1 0 1.437-1.442 1.44 1.44 0 0 0-1.437 1.442M5.839 12.012a6.161 6.161 0 1 0 12.323-.024 6.162 6.162 0 0 0-12.323.024M8 12.008A4 4 0 1 1 12.008 16 4 4 0 0 1 8 12.008",facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a9 9 0 0 1 1.141.195v3.325a9 9 0 0 0-.653-.036 27 27 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.7 1.7 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647",telegram: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm4.962 7.224c.1-.002.321.023.465.14a.5.5 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024q-.159.037-5.061 3.345-.72.495-1.302.48c-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789q.04-.324.893-.663 5.247-2.286 6.998-3.014c3.332-1.386 4.025-1.627 4.476-1.635",youtube: "M23.498 6.186a3.02 3.02 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.02 3.02 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.02 3.02 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.02 3.02 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814M9.545 15.568V8.432L15.818 12z",whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"};

const links = ["about", "skills", "projects", "mayelia", "services", "contact"] as const;

const socials = [
  { name: "Instagram", href: site.social.instagram, key: "instagram" },
  { name: "Facebook", href: site.social.facebook, key: "facebook" },
  { name: "Telegram", href: site.social.telegram, key: "telegram" },
  { name: "YouTube", href: site.social.youtube, key: "youtube" },
  { name: "WhatsApp", href: site.whatsapp, key: "whatsapp" },
];

export function Footer() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();
  const year = new Date().getFullYear();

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
              {lang === "fr" ? "Un projet en tête ?" : "Have a project in mind?"} <span className="serif-i !text-[#aab6ff]">{lang === "fr" ? "Parlons-en." : "Let's talk."}</span>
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
              <span className="text-[19px] font-bold">Bless Dev</span>
            </div>
            <p className="serif-i mt-5 max-w-[280px] text-[17px] leading-[1.4] !text-[#c9cdf0]">
              {lang === "fr" ? "Des produits numériques pensés pour servir le quotidien." : "Digital products designed to serve everyday life."}
            </p>
            <div className="mt-6 space-y-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
              <p>Bless Prime Nexus</p>
              <p>MAYELIA TECHNOLOGIES</p>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="label mb-5 !text-white !opacity-50">{t.footer.nav}</p>
            <ul className="space-y-3 text-[13px]">
              {links.map((l) => (
                <li key={l}><a href={`#${l}`} className="group inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white">{t.nav[l]}</a></li>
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
          <p>© {year} {site.owner} · {site.company}. {t.footer.rights}</p>
          <p className="serif-i text-[14px] !text-[#aab6ff]">{site.signature}</p>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-white"><ArrowUp size={13} />{t.footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
