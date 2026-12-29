"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Mail, MessageCircle, Moon, Sun, X } from "lucide-react";
import { useApp } from "./Providers";
import { Logo } from "./ui";

export const sections = ["about", "skills", "projects", "mayelia", "services", "contact"] as const;

// Barre du haut : logo, rubriques (ordinateur) ou menu (téléphone), langue, thème et « Démarrer un projet ».
export function Header() {
  const { t, site, lang, setLang, theme, toggleTheme } = useApp();
  const home = usePathname() === "/";
  const router = useRouter();
  const [solid, setSolid] = useState(false);
  const [current, setCurrent] = useState<string>("");
  const [open, setOpen] = useState(false);
  const pending = useRef<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  // Depuis une autre page (projet, confidentialité), les rubriques renvoient à l'accueil.
  const to = (id: string) => (home ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const on = () => {
      setSolid(window.scrollY > 8);
      let found = "";
      if (home) for (const id of sections) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 140) found = id; }
      setCurrent(found);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [home]);

  // Le menu ajoute une étape à l'historique : la touche Retour du téléphone le referme.
  const show = () => {
    pending.current = null;
    window.history.pushState({ ...window.history.state, menu: true }, "");
    setOpen(true);
  };
  const close = useCallback((then: string | null = null) => {
    pending.current = then;
    if (window.history.state?.menu) window.history.back();
    else setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const back = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => { if (wide.matches) close(); };
    window.addEventListener("popstate", back);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("popstate", back);
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      html.style.overflow = overflow;
      const id = pending.current;
      pending.current = null;
      if (!id) { button.current?.focus({ preventScroll: true }); return; }
      // Une rubrique a été choisie : on y va une fois le menu retiré de l'historique.
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (window.location.pathname === "/" && el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(window.history.state, "", `#${id}`);
        } else router.push(`/#${id}`);
      }, 60);
    };
  }, [open, close, router]);

  const pick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    close(id);
  };

  const icon = "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-card text-fg transition-colors hover:border-fg";
  const langs = (
    <div className="flex h-10 shrink-0 items-center rounded-full border border-line bg-card p-1" role="group" aria-label={t.a11y.lang}>
      {(["fr", "en"] as const).map((l) => (
        <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l}
          className={`h-8 rounded-full px-3 text-[11px] font-semibold uppercase ${lang === l ? "bg-fg text-bg" : "text-muted"}`}>{l}</button>
      ))}
    </div>
  );
  const themeButton = (
    <button type="button" onClick={toggleTheme} aria-label={t.a11y.theme} title={t.a11y.theme} className={icon}>
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );

  return (
    <>
      <header className={`fixed inset-x-0 top-0 px-3 pt-2.5 ${open ? "z-[55]" : "z-40"}`}>
        <div className={`mx-auto flex h-[60px] max-w-[1096px] items-center justify-between gap-2 rounded-full border pl-3 pr-2.5 sm:pl-4 transition-[background-color,border-color,box-shadow] duration-300 ${solid || open ? "hd-solid border-line shadow-[0_14px_30px_-20px_rgba(0,0,0,.45)]" : "border-transparent"}`}>
          <a href={home ? "#top" : "/"} onClick={open ? (e) => pick(e, "top") : undefined} className="flex min-w-0 items-center gap-[3px]" aria-label={site.name}>
            <Logo size={23} />
            <span className="truncate text-[15px] font-bold tracking-[-0.01em] text-fg">{site.name}</span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {sections.map((l) => (
              <a key={l} href={to(l)} aria-current={current === l ? "true" : undefined}
                className={`rounded-full px-3 py-2 text-[12.5px] font-medium transition-colors ${current === l ? "bg-chip text-fg" : "text-muted hover:text-fg"}`}>{t.nav[l]}</a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden items-center gap-2 lg:flex">{langs}{themeButton}</div>
            <a href={to("contact")} onClick={open ? (e) => pick(e, "contact") : undefined}
              className="flex h-10 items-center whitespace-nowrap rounded-full bg-fg px-3 text-[11.5px] sm:px-4 sm:text-[12px] font-semibold text-bg transition-colors hover:bg-accent hover:text-white max-[354px]:hidden">{t.cta.start}</a>
            <button ref={button} type="button" onClick={() => (open ? close() : show())} aria-expanded={open} aria-controls="menu" aria-label={open ? t.a11y.closeMenu : t.a11y.menu} className={`${icon} lg:hidden`}>
              {open ? <X size={18} /> : <span aria-hidden className="flex flex-col gap-[5px]"><span className="h-[2px] w-[17px] rounded bg-current" /><span className="h-[2px] w-[11px] self-end rounded bg-accent" /></span>}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="hd-fade fixed inset-0 z-[50] bg-[rgba(8,8,12,.45)] lg:hidden" onClick={() => close()}>
          <div ref={panel} id="menu" onClick={(e) => e.stopPropagation()} className="hd-drop mx-3 mt-[78px] max-h-[calc(100dvh-90px)] overflow-y-auto rounded-[28px] border border-line bg-card p-3 shadow-2xl">
            <nav aria-label="Principal">
              {sections.map((l) => (
                <a key={l} href={to(l)} onClick={(e) => pick(e, l)} aria-current={current === l ? "true" : undefined}
                  className={`flex h-[52px] items-center justify-between rounded-[18px] px-4 ${current === l ? "bg-chip" : "active:bg-chip"}`}>
                  <span className="serif text-[25px] text-fg">{t.nav[l]}</span>
                  {current === l ? <span className="h-2 w-2 rounded-full bg-accent" /> : <ArrowUpRight size={17} className="text-muted" />}
                </a>
              ))}
            </nav>
            <div className="mt-2 flex items-center justify-between gap-2 border-t border-line px-1 pt-3">
              {langs}
              <div className="flex gap-2">
                {themeButton}
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t.cta.whatsapp} className={icon}><MessageCircle size={16} /></a>
                <a href={`mailto:${site.email}`} aria-label={t.cta.email} className={icon}><Mail size={16} /></a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
