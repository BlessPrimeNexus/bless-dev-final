"use client";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star, X } from "lucide-react";
import { useApp } from "./Providers";

export type Review = { id: number; name: string; message: string; rating: number | null; created_at: string; reply?: string | null };

const GAP = 12; // gap-3
const arrow = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-fg transition-colors hover:border-fg disabled:opacity-30 disabled:hover:border-line";

// Vrai quand le texte dépasse le nombre de lignes affichées sur la carte.
function useClamped(text: string | null | undefined) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [clamped, setClamped] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setClamped(el.scrollHeight - el.clientHeight > 6);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    document.fonts?.ready.then(check);
    return () => observer.disconnect();
  }, [text]);
  return [ref, clamped] as const;
}

function Stars({ rating }: { rating: number | null }) {
  if (!rating) return null;
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating}/5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className="rv-star" style={{ "--i": n } as React.CSSProperties}><Star size={13} aria-hidden className={n <= rating ? "fill-[#f9c70c] text-[#f9c70c]" : "text-line"} /></span>
      ))}
    </div>
  );
}

function Author({ review, date }: { review: Review; date: string }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="serif grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ffb21f] to-[#f2551d] text-[18px] text-white">{review.name.charAt(0).toUpperCase()}</span>
      <div className="min-w-0">
        <p className="truncate text-[13px] font-semibold">{review.name}</p>
        <p className="text-[10px] text-muted">{date}</p>
      </div>
    </div>
  );
}

const Card = memo(function Card({ review, date, onOpen }: { review: Review; date: string; onOpen: (r: Review) => void }) {
  const { t, site } = useApp();
  const [messageRef, longMessage] = useClamped(review.message);
  const [replyRef, longReply] = useClamped(review.reply);

  return (
    <article className="rv-card card relative flex h-full flex-col overflow-hidden p-6">
      <span aria-hidden className="serif pointer-events-none absolute -top-4 right-4 text-[110px] leading-none text-accent opacity-[0.16]">“</span>
      <Stars rating={review.rating} />
      <p ref={messageRef} className={`serif-i line-clamp-4 text-[18px] leading-[27px] [overflow-wrap:anywhere] ${review.rating ? "mt-4" : ""}`}>« {review.message} »</p>
      {review.reply && (
        <div className="mt-4 border-l-2 border-accent pl-3">
          <p className="text-[11px] font-semibold">{t.reviews.reply} · {site.name}</p>
          <p ref={replyRef} className="mt-1 line-clamp-2 text-[12px] leading-[19px] text-body [overflow-wrap:anywhere]">{review.reply}</p>
        </div>
      )}
      {(longMessage || longReply) && (
        <button type="button" onClick={() => onOpen(review)} aria-haspopup="dialog" className="mt-2 self-start py-2 text-[11px] font-semibold underline underline-offset-4">
          {t.reviews.more}
        </button>
      )}
      <div className="mt-auto pt-6"><Author review={review} date={date} /></div>
    </article>
  );
});

// Avis complet : fenêtre par-dessus la page, pour que les cartes gardent toutes la même taille.
function FullReview({ review, date, onClose }: { review: Review; date: string; onClose: () => void }) {
  const { t, site } = useApp();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = previous; };
  }, []);

  return (
    <dialog ref={dialog} onClose={onClose} onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}
      aria-label={review.name}
      className="m-auto max-h-[80vh] w-[calc(100%-32px)] max-w-[520px] overflow-y-auto overscroll-contain rounded-[20px] border border-line bg-card p-0 text-fg backdrop:bg-black/60">
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <Author review={review} date={date} />
          <button type="button" onClick={() => dialog.current?.close()} aria-label={t.reviews.close} className={arrow}><X size={16} /></button>
        </div>
        <div className="mt-5"><Stars rating={review.rating} /></div>
        <p className="serif-i mt-4 whitespace-pre-line text-[18px] leading-[28px] [overflow-wrap:anywhere]">« {review.message} »</p>
        {review.reply && (
          <div className="mt-5 border-l-2 border-accent pl-3">
            <p className="text-[11px] font-semibold">{t.reviews.reply} · {site.name}</p>
            <p className="mt-1 whitespace-pre-line text-[13px] leading-[21px] text-body [overflow-wrap:anywhere]">{review.reply}</p>
          </div>
        )}
      </div>
    </dialog>
  );
}

export function ReviewsCarousel({ items }: { items: Review[] }) {
  const { t, lang } = useApp();
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const dragged = useRef(false);
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [open, setOpen] = useState<Review | null>(null);
  const n = items.length;

  const dateLabel = (iso: string) =>
    new Date(iso).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", { day: "numeric", month: "long", year: "numeric" });

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const progress = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
    setIndex(Math.round(progress * (n - 1)));
  }, [n]);

  const onScroll = () => {
    if (raf.current !== null) return;
    raf.current = requestAnimationFrame(() => { raf.current = null; sync(); });
  };

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => { window.removeEventListener("resize", sync); if (raf.current !== null) { cancelAnimationFrame(raf.current); raf.current = null; } };
  }, [sync]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    if (el && first) el.scrollBy({ left: dir * (first.offsetWidth + GAP), behavior: reduce ? "auto" : "smooth" });
  };

  // Glisser à la souris (ordinateur). Sur téléphone, le balayage tactile natif s'applique.
  const onPointerDown = (e: React.PointerEvent) => {
    dragged.current = false;
    if (e.pointerType !== "mouse" || !track.current || n < 2) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (!dragged.current && Math.abs(dx) < 5) return;
    dragged.current = true;
    setDragging(true);
    track.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => { drag.current = null; setDragging(false); };
  const onClickCapture = (e: React.MouseEvent) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); dragged.current = false; } };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={t.reviews.kicker}>
      <div ref={track} tabIndex={0} onScroll={onScroll} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag}
        onPointerLeave={endDrag} onClickCapture={onClickCapture} onKeyDown={onKeyDown}
        className={`no-scrollbar flex gap-3 overflow-x-auto overscroll-x-contain px-5 pb-7 pt-1 [scroll-padding-inline:20px] ${dragging ? "cursor-grabbing select-none" : `snap-x snap-mandatory ${n > 1 ? "cursor-grab" : ""}`}`}>
        {items.map((review, i) => (
          <div key={review.id} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${n}`}
            className={`rv-slide min-w-0 shrink-0 snap-start ${n > 1 ? "basis-[86%]" : "basis-full"}`}>
            <Card review={review} date={dateLabel(review.created_at)} onOpen={setOpen} />
          </div>
        ))}
      </div>

      {n > 1 && (
        <div className="flex items-center gap-4 px-5">
          <span className="font-mono text-[11px] tracking-[0.1em] text-muted">{String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
          <div className="h-px flex-1 bg-line" aria-hidden>
            <div className="h-px bg-[#f26b1d] transition-[width] duration-300" style={{ width: `${((index + 1) / n) * 100}%` }} />
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label={t.reviews.prev} className={arrow}><ArrowLeft size={16} /></button>
            <button type="button" onClick={() => go(1)} disabled={index === n - 1} aria-label={t.reviews.next} className={arrow}><ArrowRight size={16} /></button>
          </div>
        </div>
      )}

      {open && <FullReview review={open} date={dateLabel(open.created_at)} onClose={() => setOpen(null)} />}
    </div>
  );
}
