"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "./Providers";
import { Logo } from "./ui";

const links = ["about", "skills", "projects", "mayelia", "services", "contact"] as const;

export function Header() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${solid ? "border-b border-line backdrop-blur-md" : ""}`}
        style={{ background: solid ? "color-mix(in srgb, var(--bg) 92%, transparent)" : "transparent" }}>
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-5 md:px-10">
          <a href="#top" className="flex items-center gap-2" aria-label="Bless Dev">
            <Logo size={30} />
            <span className="text-[17px] font-bold leading-tight tracking-tight">Bless<br className="md:hidden" /> Dev</span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
            {links.map((l) => (
              <a key={l} href={`#${l}`} className="text-[13px] font-medium text-muted transition-colors hover:text-fg">{t.nav[l]}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} aria-label={t.a11y.lang}
              className="hidden h-10 items-center rounded border border-line px-3 text-xs font-semibold uppercase tracking-widest lg:flex">
              {lang === "fr" ? "EN" : "FR"}
            </button>
            <button onClick={toggleTheme} aria-label={t.a11y.theme} className="hidden h-10 w-10 place-items-center rounded border border-line lg:grid">
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a href="#contact" className="btn btn-dark !h-11 !px-4 !text-[11px] md:!px-5">{t.cta.start}</a>
            <button onClick={() => setOpen(true)} aria-label={t.nav.menu} className="grid h-10 w-10 place-items-center lg:hidden"><Menu size={22} /></button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex flex-col bg-bg px-6 py-5"
            initial={{ clipPath: "circle(0% at 92% 6%)" }} animate={{ clipPath: "circle(150% at 92% 6%)" }} exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2"><Logo size={30} /><b className="text-[17px]">Bless Dev</b></span>
              <button onClick={() => setOpen(false)} aria-label={t.nav.close} className="grid h-10 w-10 place-items-center"><X size={24} /></button>
            </div>
            <nav className="mt-10 flex flex-1 flex-col" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.a key={l} href={`#${l}`} onClick={() => setOpen(false)} className="serif border-b border-line py-4 text-4xl"
                  initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                  {t.nav[l]}
                </motion.a>
              ))}
            </nav>
            <div className="flex items-center gap-2 pt-6">
              <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} className="h-11 rounded border border-line px-4 text-xs font-semibold uppercase tracking-widest">{lang === "fr" ? "English" : "Français"}</button>
              <button onClick={toggleTheme} aria-label={t.a11y.theme} className="grid h-11 w-11 place-items-center rounded border border-line">{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
