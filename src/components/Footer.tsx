"use client";
import { ArrowUp } from "lucide-react";
import { useApp } from "./Providers";
import { socials } from "./Contact";
import { site } from "@/data/site";
import { Logo } from "./ui";

const links = ["about", "skills", "projects", "mayelia", "services", "contact"] as const;

export function Footer() {
  const { t, lang, setLang } = useApp();
  return (
    <footer className="dark-section">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2"><Logo size={30} /><span className="text-[19px] font-bold">Bless Dev</span></div>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">Bless Prime Nexus</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">MAYELIA TECHNOLOGIES</p>
            <p className="mt-6 text-[10.5px] uppercase tracking-[0.16em] text-white/55">{site.slogan}</p>
            <p className="serif-i mt-3 text-[18px] !text-[#aab6ff]">{site.signature}</p>
          </div>
          <nav aria-label="Footer">
            <p className="label mb-4 !text-white/50">{t.footer.nav}</p>
            <ul className="space-y-3 text-[14px]">{links.map((l) => <li key={l}><a href={`#${l}`} className="text-white/80 hover:text-white">{t.nav[l]}</a></li>)}</ul>
          </nav>
          <div>
            <p className="label mb-4 !text-white/50">{t.footer.follow}</p>
            <ul className="space-y-3 text-[14px]">{socials.map(({ name, href }) => <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">{name}</a></li>)}</ul>
            <label className="mt-8 block">
              <span className="label mb-2 block !text-white/50">{t.footer.lang}</span>
              <select value={lang} onChange={(e) => setLang(e.target.value as "fr" | "en")} className="h-10 w-full rounded-md border border-white/15 bg-transparent px-3 text-[13px]">
                <option value="fr" className="bg-[#111]">Français</option>
                <option value="en" className="bg-[#111]">English</option>
              </select>
            </label>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[12px] text-white/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.owner} · {site.company}. {t.footer.rights}</p>
          <a href="#top" className="inline-flex items-center gap-2 hover:text-white"><ArrowUp size={14} />{t.footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
