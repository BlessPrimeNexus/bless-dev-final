"use client";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, ShoppingBag } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import type { Product } from "@/lib/content-schema";
import { useApp } from "./Providers";
import { BRAND, Reveal, Sparkle } from "./ui";

// Carte d'un produit. Sert aussi à l'aperçu du tableau de bord.
export const ProductCard = memo(function ProductCard({ p, turning = false }: { p: Product; turning?: boolean }) {
  const { t, lang, site } = useApp();
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);
  const text = useRef<HTMLParagraphElement>(null);
  const description = p.description?.[lang] ?? "";

  // « Voir plus » seulement si le texte dépasse vraiment.
  useEffect(() => {
    const el = text.current;
    if (!el || open) return;
    const check = () => setClamped(el.scrollHeight > el.clientHeight + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [description, open]);

  const href = p.url ?? `${site.whatsapp}?text=${encodeURIComponent(`${t.products.message} ${p.name}`)}`;
  return (
    <article className={`${turning ? "rv-card " : ""}pd-card flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-card`}>
      <div className="pj-stage relative m-2 aspect-[4/3] overflow-hidden rounded-[18px]" style={{ "--h": 24 } as React.CSSProperties}>
        {p.image ? (
          <Image src={p.image} alt={p.name} fill sizes="(max-width:640px) 76vw, 300px" draggable={false} className="object-contain" />
        ) : (
          <span className="absolute inset-0 grid place-items-center"><span className="grid h-20 w-20 place-items-center rounded-[24px] bg-card text-accent shadow-[0_24px_40px_-18px_rgba(10,10,30,.55)]"><ShoppingBag size={32} strokeWidth={1.6} /></span></span>
        )}
        {p.type?.[lang] && <span className="absolute left-3 top-3 max-w-[80%] truncate rounded-full bg-card px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.11em] text-fg shadow-sm">{p.type[lang]}</span>}
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-2">
        <h3 className="serif text-[23px] leading-[1.15] text-fg [overflow-wrap:anywhere]">{p.name}</h3>
        {description && (
          <p ref={text} className={`mt-2 whitespace-pre-line text-[12px] leading-[19px] text-body [overflow-wrap:anywhere] ${open ? "" : "line-clamp-3"}`}>{description}</p>
        )}
        {(clamped || open) && (
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="self-start py-2 text-[11px] font-semibold underline underline-offset-4">
            {open ? t.products.less : t.products.more}
          </button>
        )}
        <div className="mt-auto pt-4">
          {p.price && <p className="serif mb-2.5 text-[22px] leading-none text-fg [overflow-wrap:anywhere]">{p.price}</p>}
          <a href={href} target="_blank" rel="noopener noreferrer"
            className="flex h-11 items-center justify-center gap-2 rounded-full bg-fg px-3 text-[13px] font-semibold text-bg transition-colors duration-300 hover:bg-accent hover:text-white">
            {p.url ? (
              <>{t.products.get}<ArrowUpRight size={15} aria-hidden /></>
            ) : (
              <><svg viewBox="0 0 24 24" width={15} height={15} fill="currentColor" aria-hidden><path d={BRAND.whatsapp} /></svg>{t.products.order}</>
            )}
          </a>
        </div>
      </div>
    </article>
  );
});

// Place réservée tant qu'aucun produit n'est publié.
function Soon() {
  const { t, site } = useApp();
  return (
    <div className="mx-auto w-full max-w-[640px] px-5">
      <Reveal>
        <div className="d3-tile rounded-[22px] border border-dashed border-line bg-card px-6 py-8 text-center">
          <div aria-hidden className="pd-fan relative mx-auto h-[86px] w-[150px]">
            <span className="pd-sheet left-[8px] top-[12px] -rotate-12" />
            <span className="pd-sheet right-[8px] top-[12px] rotate-12" />
            <span className="pd-sheet pd-sheet-front left-1/2 top-0 -translate-x-1/2"><ShoppingBag size={24} strokeWidth={1.7} /></span>
          </div>
          <h3 className="serif mt-5 text-[24px] leading-[1.15] text-fg">{t.products.soonTitle}</h3>
          <p className="mt-2 text-[12px] leading-[19px] text-muted">{t.products.soonText}</p>
          <a href={site.whatsappChannelUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark mx-auto mt-5 !w-fit !justify-center">
            {t.products.notify}<ArrowUpRight size={13} aria-hidden />
          </a>
        </div>
      </Reveal>
    </div>
  );
}

function Row({ items }: { items: Product[] }) {
  const { t } = useApp();
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [overflow, setOverflow] = useState(false);
  const [end, setEnd] = useState(false);
  const n = items.length;

  const slides = () => Array.from(track.current?.children ?? []) as HTMLElement[];
  const leftOf = (el: HTMLElement, card: HTMLElement) => card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const cards = slides();
    const gapPx = parseFloat(getComputedStyle(el).columnGap) || 0;
    const room = el.clientWidth - (window.innerWidth >= 768 ? 80 : 40);
    setOverflow(cards.reduce((w, c) => w + c.offsetWidth, gapPx * Math.max(0, cards.length - 1)) > room + 1);
    setEnd(el.scrollLeft >= max - 4);
    let best = 0, gap = Infinity;
    slides().forEach((c, i) => {
      const d = Math.abs(Math.min(max, Math.max(0, leftOf(el, c))) - el.scrollLeft);
      if (d < gap) { gap = d; best = i; }
    });
    setIndex(best);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => { window.removeEventListener("resize", sync); if (raf.current !== null) cancelAnimationFrame(raf.current); };
  }, [n, sync]);

  const onScroll = () => {
    if (raf.current !== null) return;
    raf.current = requestAnimationFrame(() => { raf.current = null; sync(); });
  };
  const goTo = (i: number) => {
    const el = track.current;
    const card = slides()[Math.max(0, Math.min(n - 1, i))];
    if (el && card) el.scrollTo({ left: leftOf(el, card), behavior: reduce ? "auto" : "smooth" });
  };

  const arrow = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-card text-fg transition-colors hover:border-fg disabled:opacity-30 disabled:hover:border-line";
  return (
    <>
      <div ref={track} onScroll={onScroll} tabIndex={0} role="region" aria-label={t.products.kicker}
        style={{ "--slide": "min(76vw, 300px)" } as React.CSSProperties}
        className={`no-scrollbar relative flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain py-3 md:gap-5 md:px-10 [&>:first-child]:ml-auto [&>:last-child]:mr-auto ${overflow ? "max-md:px-[calc(50%-var(--slide)/2)]" : "px-5"}`}>
        {items.map((p) => (
          <div key={p.id} className={`${overflow ? "rv-slide " : ""}w-[var(--slide)] shrink-0 snap-center`}>
            <ProductCard p={p} turning={overflow} />
          </div>
        ))}
      </div>
      {overflow && (
        <div className="mt-2 flex items-center justify-center gap-4">
          <button type="button" onClick={() => goTo(index - 1)} aria-label={t.products.prev} disabled={index === 0} className={arrow}><ArrowLeft size={16} /></button>
          <span className="min-w-[56px] text-center text-[11px] font-semibold tabular-nums text-muted">{index + 1} / {n}</span>
          <button type="button" onClick={() => goTo(index + 1)} aria-label={t.products.next} disabled={index === n - 1 || end} className={arrow}><ArrowRight size={16} /></button>
        </div>
      )}
    </>
  );
}

export function Products() {
  const { t, shop } = useApp();
  if (!shop.visible) return null;
  return (
    <section id="products" className="relative overflow-hidden pb-[72px]">
      <Sparkle className="absolute right-[9%] top-[6px]" size={14} />
      <div className="mx-auto w-full max-w-[640px] px-5">
        <div className="d3-t mb-6">
          <p className="label">{t.products.kicker}</p>
          <h2 className="serif mt-4 text-[28px] leading-[1.1]">{t.products.t1} <span className="italic text-muted">{t.products.t2}</span></h2>
          {shop.items.length > 0 && <p className="mt-3 text-[11px] leading-[17px] text-muted">{t.products.sub}</p>}
        </div>
      </div>
      {shop.items.length ? <Row items={shop.items} /> : <Soon />}
    </section>
  );
}
