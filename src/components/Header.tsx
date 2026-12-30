"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSelectedLayoutSegment } from "next/navigation";
import { ArrowUpRight, Moon, Sun, X } from "lucide-react";
import { useApp } from "./Providers";
import { Logo } from "./ui";

const allLinks = ["about", "skills", "projects", "mayelia", "services", "products", "contact"] as const;

// Mobile : logo, bouton et menu. Bureau : navigation et sélecteurs en plus.
export function Header() {
  const { t, site, shop, lang, setLang, theme, toggleTheme } = useApp();
  const links = shop.visible ? allLinks : allLinks.filter((l) => l !== "products");
  // Pas usePathname : à la mise à jour automatique de la page, le serveur y lisait une autre adresse que « / ».
  const home = useSelectedLayoutSegment() === null;
  const router = useRouter();
  const bar = useRef<HTMLDivElement>(null);
  const [solid, setSolid] = useState(false);
  const [current, setCurrent] = useState("");
  const [open, setOpen] = useState(false);
  const pending = useRef<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  // Depuis une autre page (projet, confidentialité), les rubriques renvoient à l'accueil.
  const to = (id: string) => (home ? `#${id}` : `/#${id}`);

  useEffect(() => {
    // Sans animation liée au défilement (anciens navigateurs, iPhone), le repère de lecture suit par script.
    const script = !window.CSS?.supports?.("animation-timeline: scroll()");
    let frame = 0, timer = 0;
    const progress = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const read = () => {
      timer = 0;
      setSolid(window.scrollY > 4);
      let found = "";
      if (home) for (const id of allLinks) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 140) found = id; }
      setCurrent(found);
    };
    // La rubrique en cours n'est relue que quelques fois par seconde : la mesurer à chaque image ralentit le défilement.
    const on = () => {
      if (script && !frame) frame = requestAnimationFrame(progress);
      if (!timer) timer = window.setTimeout(read, 120);
    };
    read();
    if (script) progress();
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); window.clearTimeout(timer); cancelAnimationFrame(frame); };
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

  const langButton = "h-8 items-center rounded border border-line px-2.5 text-[10px] font-semibold uppercase tracking-widest";

  return (
    <>
      <header data-solid={solid || undefined} data-open={open || undefined}
        className={`site-header fixed inset-x-0 top-0 transition-[background-color] duration-300 ${open ? "z-[55]" : "z-40"}`}>
        <div className="mx-auto flex h-[79px] max-w-[1120px] items-center justify-between gap-2 px-5 max-[359px]:px-3 lg:px-10">
          <a href={home ? "#top" : "/"} onClick={open ? (e) => pick(e, "top") : undefined} className="flex shrink-0 items-center gap-[3px]" aria-label={site.name}>
            <Logo />
            <span className="whitespace-nowrap text-[15px] font-bold tracking-[-0.01em] text-fg">{site.name}</span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
            {links.map((l) => (
              <a key={l} href={to(l)} aria-current={current === l ? "true" : undefined}
                className={`relative text-[12px] font-medium transition-colors hover:text-fg ${current === l ? "text-fg after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[2px] after:rounded after:bg-accent" : "text-muted"}`}>{t.nav[l]}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} aria-label={t.a11y.lang} className={`hidden lg:flex ${langButton}`}>{lang === "fr" ? "EN" : "FR"}</button>
            <button onClick={toggleTheme} aria-label={t.a11y.theme} className="hidden h-8 w-8 place-items-center rounded border border-line lg:grid">
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <a href={to("contact")} onClick={open ? (e) => pick(e, "contact") : undefined}
              className="btn btn-dark !h-8 !w-[153px] !justify-center !px-0 !text-[10px] max-[359px]:!w-auto max-[359px]:!px-2 max-[359px]:!text-[9px] max-[359px]:!tracking-normal">{t.cta.start}</a>
            <button ref={button} type="button" onClick={() => (open ? close() : show())} aria-expanded={open} aria-controls="menu" aria-label={open ? t.a11y.closeMenu : t.a11y.menu}
              className="grid h-8 w-8 shrink-0 place-items-center rounded border border-line text-fg lg:hidden">
              {open ? <X size={15} /> : <span aria-hidden className="flex flex-col gap-[4px]"><span className="h-[1.5px] w-[14px] rounded bg-current" /><span className="h-[1.5px] w-[14px] rounded bg-current" /><span className="h-[1.5px] w-[9px] rounded bg-accent" /></span>}
            </button>
          </div>
        </div>
        {/* Repère de lecture : avance au fil du défilement, aux couleurs du logo */}
        <div ref={bar} aria-hidden className="hd-progress absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#ffb21f] to-[#f2551d]" />
      </header>

      {open && (
        <div className="hd-fade fixed inset-0 z-[50] bg-[rgba(8,8,12,.4)] lg:hidden" onClick={() => close()}>
          <div ref={panel} id="menu" onClick={(e) => e.stopPropagation()} className="hd-drop max-h-[calc(100dvh-20px)] overflow-y-auto border-b border-line bg-bg px-5 pb-5 pt-[81px] shadow-2xl">
            <nav aria-label="Principal">
              {links.map((l) => (
                <a key={l} href={to(l)} onClick={(e) => pick(e, l)} aria-current={current === l ? "true" : undefined}
                  className="flex h-[52px] items-center justify-between border-b border-line">
                  <span className={current === l ? "serif-i text-[25px]" : "serif text-[25px] text-fg"}>{t.nav[l]}</span>
                  {current === l ? <span className="h-[6px] w-[6px] rounded-full bg-accent" /> : <ArrowUpRight size={15} className="text-muted" />}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button type="button" onClick={() => setLang(lang === "fr" ? "en" : "fr")} aria-label={t.a11y.lang} className={`flex ${langButton}`}>{lang === "fr" ? "EN" : "FR"}</button>
              <button type="button" onClick={toggleTheme} aria-label={t.a11y.theme} className="grid h-8 w-8 place-items-center rounded border border-line text-fg">
                {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
