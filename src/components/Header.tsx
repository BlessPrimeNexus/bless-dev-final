"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useApp } from "./Providers";
import { Logo } from "./ui";

const links = ["about", "skills", "projects", "mayelia", "services", "contact"] as const;

// Mobile : logo + bouton uniquement (identique à la vidéo). Bureau : navigation et sélecteurs en plus.
export function Header() {
  const { t, site, lang, setLang, theme, toggleTheme } = useApp();
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 4);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter] duration-300"
      style={{ background: solid ? "color-mix(in srgb, var(--bg) 82%, transparent)" : "color-mix(in srgb, var(--bg) 60%, transparent)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" }}>
      <div className="mx-auto flex h-[79px] max-w-[1120px] items-center justify-between px-5 lg:px-10">
        <a href="#top" className="flex items-center gap-[3px]" aria-label={site.name}>
          <Logo />
          <span className="text-[15px] font-bold tracking-[-0.01em] text-fg">{site.name}</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {links.map((l) => (
            <a key={l} href={`#${l}`} className="text-[12px] font-medium text-muted transition-colors hover:text-fg">{t.nav[l]}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} aria-label={t.a11y.lang}
            className="hidden h-8 items-center rounded border border-line px-2.5 text-[10px] font-semibold uppercase tracking-widest lg:flex">{lang === "fr" ? "EN" : "FR"}</button>
          <button onClick={toggleTheme} aria-label={t.a11y.theme} className="hidden h-8 w-8 place-items-center rounded border border-line lg:grid">
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <a href="#contact" className="btn btn-dark !h-8 !w-[153px] !justify-center !px-0 !text-[10px]">{t.cta.start}</a>
        </div>
      </div>
    </header>
  );
}
