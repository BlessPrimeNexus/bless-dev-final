"use client";
import { useCallback, useEffect, useState } from "react";
import { Star, Trash2 } from "lucide-react";
import { call } from "./api";
import { btn, iconButton, Pills, type Notify } from "./ui";

type Review = { id: number; name: string; message: string; rating: number | null; approved: boolean; hidden: boolean; created_at: string };
type Tab = "pending" | "published" | "hidden";

const tabOf = (r: Review): Tab => (r.approved ? "published" : r.hidden ? "hidden" : "pending");

export function ReviewsPanel({ notify, onPending }: { notify: Notify; onPending: (n: number) => void }) {
  const [items, setItems] = useState<Review[] | null>(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("pending");
  const [busy, setBusy] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      const data = await call<{ items: Review[] }>("/api/admin/comments");
      setItems(data.items);
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { onPending(items?.filter((r) => tabOf(r) === "pending").length ?? 0); }, [items, onPending]);

  const act = async (r: Review, action: "publish" | "hide" | "delete") => {
    if (action === "delete" && !window.confirm(`Supprimer définitivement l'avis de ${r.name} ?`)) return;
    setBusy(r.id);
    try {
      if (action === "delete") await call("/api/admin/comments", "DELETE", { id: r.id });
      else await call("/api/admin/comments", "PATCH", { id: r.id, action });
      notify(action === "publish" ? "Avis publié" : action === "hide" ? "Avis masqué" : "Avis supprimé");
      await load();
    } catch (e) {
      notify((e as Error).message, true);
    } finally {
      setBusy(null);
    }
  };

  if (error) return <div className="card p-6 text-[13px]"><p>{error}</p><button onClick={load} className={`${btn} btn-outline mt-4`}>Réessayer</button></div>;
  if (!items) return <p className="py-10 text-center text-[13px] text-muted">Chargement…</p>;

  const count = (t: Tab) => items.filter((r) => tabOf(r) === t).length;
  const list = items.filter((r) => tabOf(r) === tab);

  return (
    <div>
      <Pills label="Filtrer les avis" value={tab} onChange={setTab} options={[["pending", `En attente · ${count("pending")}`], ["published", `Publiés · ${count("published")}`], ["hidden", `Masqués · ${count("hidden")}`]]} />
      <div className="mt-5 space-y-4">
        {!list.length && <p className="py-10 text-center text-[13px] text-muted">{tab === "pending" ? "Aucun avis à valider." : tab === "published" ? "Aucun avis publié." : "Aucun avis masqué."}</p>}
        {list.map((r) => (
          <article key={r.id} className="card p-5">
            <div className="flex items-start gap-3">
              <span className="serif grid h-10 w-10 shrink-0 place-items-center rounded-full bg-chip text-[18px] text-navy">{r.name.charAt(0).toUpperCase()}</span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold [overflow-wrap:anywhere]">{r.name}</p>
                <p className="mt-0.5 text-[11px] text-muted">{new Date(r.created_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</p>
                {r.rating && <div className="mt-1 flex gap-0.5" aria-label={`${r.rating}/5`}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={12} className={n <= r.rating! ? "fill-[#f9c70c] text-[#f9c70c]" : "text-line"} />)}</div>}
              </div>
            </div>
            <p className="serif-i mt-3 text-[18px] leading-[26px] [overflow-wrap:anywhere]">« {r.message} »</p>
            <div className="mt-4 flex gap-2">
              {tab !== "published" && <button disabled={busy === r.id} onClick={() => act(r, "publish")} className={`${btn} btn-dark !h-10 flex-1`}>Publier</button>}
              {tab !== "hidden" && <button disabled={busy === r.id} onClick={() => act(r, "hide")} className={`${btn} btn-outline !h-10 flex-1`}>Masquer</button>}
              <button disabled={busy === r.id} onClick={() => act(r, "delete")} aria-label="Supprimer" className={`${iconButton} !text-[#c0392b]`}><Trash2 size={15} /></button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
