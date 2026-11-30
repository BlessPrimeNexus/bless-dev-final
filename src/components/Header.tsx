"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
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
    const on = () => setSolid(window.scrollY > 10);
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

  const Controls = () => (
    <div className="flex items-center gap-2">
      <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} aria-label={t.a11y.lang}
        className="h-10 rounded border border-line px-3 text-xs font-semibold uppercase tracking-widest">
        {lang === "fr" ? "EN" : "FR"}
      </button>
      <button onClick={toggleTheme} aria-label={t.a11y.theme} className="grid h-10 w-10 place-items-center rounded border border-line">
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </div>
  );

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 transition-colors ${solid ? "border-b border-line bg-bg/85 backdrop-blur-md" : "bg-transparent"}`}>
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 md:px-10">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Bless Dev">
            <Logo size={34} />
            <span className="text-[19px] font-semibold tracking-tight">Bless Dev</span>
          </Link>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
            {links.map((l) => (
              <a key={l} href={`/#${l}`} className="text-[13px] font-medium text-muted transition-colors hover:text-fg">{t.nav[l]}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden lg:block"><Controls /></div>
            <a href="/#contact" className="btn btn-ink !px-4 !py-3 !text-[11px] md:!px-6">{t.cta.start}</a>
            <button onClick={() => setOpen(true)} aria-label={t.nav.menu} className="grid h-10 w-10 place-items-center lg:hidden"><Menu size={22} /></button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex flex-col bg-bg px-6 py-5"
            initial={{ clipPath: "circle(0% at 90% 5%)" }} animate={{ clipPath: "circle(150% at 90% 5%)" }} exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5"><Logo size={34} /><b className="text-[19px]">Bless Dev</b></span>
              <button onClick={() => setOpen(false)} aria-label={t.nav.close} className="grid h-10 w-10 place-items-center"><X size={24} /></button>
            </div>
            <nav className="mt-12 flex flex-1 flex-col gap-1" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.a key={l} href={`/#${l}`} onClick={() => setOpen(false)} className="serif border-b border-line py-4 text-4xl"
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  {t.nav[l]}
                </motion.a>
              ))}
            </nav>
            <div className="flex items-center justify-between pt-6"><Controls /><span className="kicker">INTELLIGENCE • INNOVATION • ENGINEERING</span></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
