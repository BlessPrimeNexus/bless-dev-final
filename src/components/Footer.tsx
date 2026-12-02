"use client";
import { ArrowUp, Moon, Sun } from "lucide-react";
import { useApp } from "./Providers";
import { socials } from "./Contact";
import { site } from "@/data/site";
import { Logo } from "./ui";

const links = ["about", "skills", "projects", "mayelia", "services", "contact"] as const;

export function Footer() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();
  return (
    <footer className="dark-section">
      <div className="mx-auto max-w-[1120px] px-5 pb-10 pt-[70px] lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-[3px]"><Logo /><span className="text-[15px] font-bold">Bless Dev</span></div>
            <p className="mt-6 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/75">Bless Prime Nexus</p>
            <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/75">MAYELIA TECHNOLOGIES</p>
            <p className="mt-6 text-[8px] font-semibold uppercase tracking-[0.2em] text-white/55">{site.slogan}</p>
            <p className="serif mt-3 text-[17px] italic text-[#b9b9c2]">{site.signature}</p>
          </div>
          <nav aria-label="Footer">
            <p className="label mb-4 !text-white !opacity-50">{t.footer.nav}</p>
            <ul className="space-y-3 text-[11px]">{links.map((l) => <li key={l}><a href={`#${l}`} className="text-white/80 transition-colors hover:text-white">{t.nav[l]}</a></li>)}</ul>
          </nav>
          <div>
            <p className="label mb-4 !text-white !opacity-50">{t.footer.follow}</p>
            <ul className="space-y-3 text-[11px]">{socials.map(({ name, href }) => <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" className="text-white/80 transition-colors hover:text-white">{name}</a></li>)}</ul>
            <div className="mt-8 flex gap-2">
              <select aria-label={t.footer.lang} value={lang} onChange={(e) => setLang(e.target.value as "fr" | "en")} className="h-9 flex-1 rounded border border-white/15 bg-transparent px-3 text-[11px] text-white">
                <option value="fr" className="bg-[#111]">Français</option>
                <option value="en" className="bg-[#111]">English</option>
              </select>
              <button onClick={toggleTheme} aria-label={t.a11y.theme} className="grid h-9 w-9 place-items-center rounded border border-white/15 text-white">{theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}</button>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[10px] text-white/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.owner} · {site.company}. {t.footer.rights} Code, design et contenus originaux : toute reproduction sans autorisation est interdite.</p>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-white"><ArrowUp size={13} />{t.footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
