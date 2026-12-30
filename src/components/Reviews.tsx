"use client";
import { useEffect, useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import { useApp } from "./Providers";
import { Reveal, Sparkle } from "./ui";
import { ReviewsCarousel, type Review } from "./ReviewsCarousel";

const field = "w-full rounded-md border border-line bg-bg px-4 py-3 text-[14px] outline-none transition-colors focus:border-fg";

export function Reviews() {
  const { t } = useApp();
  const r = t.reviews;
  const [items, setItems] = useState<Review[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error" | "invalid" | "limit">("idle");

  const load = async () => {
    try {
      const res = await fetch("/api/comments", { cache: "no-store" });
      const data = await res.json();
      setItems(data.items ?? []);
    } catch {
      setItems([]);
    } finally {
      setLoaded(true);
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (Array.from(name.trim()).length < 2 || Array.from(message.trim()).length < 5) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message, rating: rating || null, website: hp }),
      });
      if (res.status === 429) {
        setStatus("limit");
        return;
      }
      if (!res.ok) throw new Error("server");
      setStatus("ok");
      setName("");
      setMessage("");
      setRating(0);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="avis" className="rv-section relative pb-[72px]">
      <Sparkle className="absolute right-5 top-8" size={14} />
      <div className="mx-auto w-full max-w-[640px] px-5">
        <Reveal>
          <p className="label">{r.kicker}</p>
          <h2 className="serif mt-5 text-[27px] leading-[32px]">{r.title} <span className="serif-i">{r.titleI}</span></h2>
          <p className="mt-5 text-[10.5px] leading-[17px] text-muted">{r.sub}</p>
        </Reveal>
      </div>

      {/* Les avis d'abord, en carrousel : la page garde la même longueur quel que soit leur nombre. */}
      <Reveal delay={0.05} className="mx-auto mt-8 w-full max-w-[640px]">
        {items.length > 0 ? (
          <ReviewsCarousel items={items} />
        ) : loaded ? (
          <p className="px-5 text-center text-[12px] text-muted">{r.empty}</p>
        ) : (
          <div className="mx-5 h-[210px] animate-pulse rounded-[20px] border border-line bg-card" aria-hidden />
        )}
      </Reveal>

      <div className="mx-auto w-full max-w-[640px] px-5">
        <Reveal delay={0.05}>
          <form onSubmit={submit} className="d3 card mt-8 space-y-5 p-6 md:p-8">
            <div>
              <label htmlFor="rv-name" className="label mb-2 block">{r.name}</label>
              <input id="rv-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} className={field} autoComplete="name" />
            </div>

            <div>
              <p className="label mb-2">{r.rating}</p>
              <div className="flex gap-1.5" role="radiogroup" aria-label={r.rating}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n}/5`} onClick={() => setRating(rating === n ? 0 : n)}
                    className={`grid h-9 w-9 place-items-center rounded-md border transition-colors hover:border-fg ${n <= rating ? "rv-pick border-[#f9c70c]" : "border-line"}`} style={{ "--i": n } as React.CSSProperties}>
                    <Star size={16} className={n <= rating ? "fill-[#f9c70c] text-[#f9c70c]" : "text-muted"} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="rv-message" className="label mb-2 block">{r.message}</label>
              <textarea id="rv-message" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={600} rows={4} className={`${field} resize-none`} />
            </div>

            {/* Champ piège : invisible pour les visiteurs. */}
            <input type="text" name="website" value={hp} onChange={(e) => setHp(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

            <button type="submit" disabled={status === "sending"} className="btn btn-dark w-full disabled:opacity-60">
              {status === "sending" ? r.sending : r.send}
            </button>

            {status === "ok" && <p className="text-[12px] leading-[18px] text-muted">{r.thanks}</p>}
            {status === "error" && <p className="text-[12px] leading-[18px] text-[#c0392b]">{r.error}</p>}
            {status === "limit" && <p className="text-[12px] leading-[18px] text-[#c0392b]">{r.limit}</p>}
            {status === "invalid" && <p className="text-[12px] leading-[18px] text-[#c0392b]">{r.invalid}</p>}
          </form>
        </Reveal>

      </div>
    </section>
  );
}
