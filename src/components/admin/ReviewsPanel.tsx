"use client";
import { useState } from "react";
import { MessageSquareText, Reply, Star, Trash2 } from "lucide-react";
import { call } from "./api";
import { Empty, Loading, plain, SearchInput, Segmented, Sheet, useConfirm, when, type Notify } from "./ui";
import { reviewState, type Review } from "./types";

type Tab = ReturnType<typeof reviewState>;

export function ReviewsPanel({ items, error, reload, notify }: { items: Review[] | null; error: string; reload: () => Promise<void>; notify: Notify }) {
  const [tab, setTab] = useState<Tab | null>(null);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState<number | null>(null);
  const [replying, setReplying] = useState<{ review: Review; text: string } | null>(null);
  const confirm = useConfirm();
  if (!items) return <Loading error={error} retry={reload} />;

  const count = (t: Tab) => items.filter((r) => reviewState(r) === t).length;
  const current: Tab = tab ?? (count("pending") ? "pending" : "published");
  const q = plain(query);
  const list = items.filter((r) => reviewState(r) === current && (!q || plain(`${r.name} ${r.message}`).includes(q)));

  const act = async (r: Review, action: "publish" | "hide" | "delete" | "reply", reply?: string) => {
    if (action === "delete" && !(await confirm({ title: "Supprimer l'avis ?", text: `L'avis de ${r.name} sera effacé définitivement.`, action: "Supprimer", danger: true }))) return false;
    setBusy(r.id);
    try {
      if (action === "delete") await call("/api/admin/comments", "DELETE", { id: r.id });
      else await call("/api/admin/comments", "PATCH", { id: r.id, action, reply });
      notify(action === "publish" ? "Avis publié" : action === "hide" ? "Avis masqué" : action === "delete" ? "Avis supprimé" : reply?.trim() ? "Réponse enregistrée" : "Réponse retirée");
      await reload();
      return true;
    } catch (e) {
      notify((e as Error).message, true);
      return false;
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mx-auto max-w-[720px] space-y-3">
      <Segmented label="Filtrer les avis" value={current} onChange={setTab} options={[["pending", "En attente", count("pending")], ["published", "Publiés", count("published")], ["hidden", "Masqués", count("hidden")]]} />
      {items.length > 5 && <SearchInput value={query} onChange={setQuery} placeholder="Chercher un avis" />}
      {!list.length && (
        <div className="a-card"><Empty icon={<MessageSquareText size={20} />} title={query ? "Aucun avis trouvé" : current === "pending" ? "Aucun avis à valider" : current === "published" ? "Aucun avis publié" : "Aucun avis masqué"} /></div>
      )}
      {list.map((r) => (
        <article key={r.id} className="a-card p-4">
          <div className="flex items-center gap-3">
            <span className="a-title grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--soft)] text-[19px] text-navy">{r.name.charAt(0).toUpperCase()}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-bold">{r.name}</p>
              <div className="flex items-center gap-2 text-[12px] text-muted">
                {r.rating && <span className="flex gap-0.5" aria-label={`${r.rating} sur 5`}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={11} className={n <= r.rating! ? "fill-[#f9c70c] text-[#f9c70c]" : "text-line"} />)}</span>}
                <span>{when(r.created_at)}</span>
              </div>
            </div>
            <button type="button" disabled={busy === r.id} onClick={() => act(r, "delete")} aria-label="Supprimer" className="a-icon !text-muted"><Trash2 size={17} /></button>
          </div>
          <p className="mt-3 text-[15px] leading-[23px] [overflow-wrap:anywhere]">{r.message}</p>
          {r.reply && <p className="mt-3 border-l-2 border-accent pl-3 text-[13px] leading-[20px] text-body [overflow-wrap:anywhere]">{r.reply}</p>}
          <div className="mt-4 flex gap-2">
            {current !== "published" && <button type="button" disabled={busy === r.id} onClick={() => act(r, "publish")} className="a-btn a-primary flex-1">Publier</button>}
            {current !== "hidden" && <button type="button" disabled={busy === r.id} onClick={() => act(r, "hide")} className="a-btn a-ghost flex-1">Masquer</button>}
            <button type="button" disabled={busy === r.id} onClick={() => setReplying({ review: r, text: r.reply ?? "" })} className="a-btn a-ghost flex-1"><Reply size={16} />{r.reply ? "Modifier" : "Répondre"}</button>
          </div>
        </article>
      ))}

      {replying && (
        <Sheet title={`Répondre à ${replying.review.name}`} onClose={() => setReplying(null)}>
          <p className="mb-3 text-[13px] leading-[19px] text-muted">La réponse s'affiche sous l'avis, sur votre site.</p>
          <textarea aria-label="Votre réponse" autoFocus rows={4} maxLength={600} value={replying.text} onChange={(e) => setReplying({ ...replying, text: e.target.value })} className="a-input" />
          <button type="button" disabled={busy !== null} className="a-btn a-primary mt-3 w-full"
            onClick={async () => { if (await act(replying.review, "reply", replying.text)) setReplying(null); }}>Enregistrer la réponse</button>
        </Sheet>
      )}
    </div>
  );
}
