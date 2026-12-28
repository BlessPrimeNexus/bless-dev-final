"use client";
import { useState } from "react";
import { History, RotateCcw } from "lucide-react";
import type { ContentKey } from "@/lib/content-schema";
import { call } from "./api";
import { Empty, Loading, useConfirm, type Notify } from "./ui";
import { contentLabel, type Version } from "./types";

export function HistoryPanel({ items, error, reload, restore, saving, notify }: {
  items: Version[] | null; error: string; reload: () => Promise<void>; restore: (key: ContentKey, value: unknown) => Promise<boolean>; saving: boolean; notify: Notify;
}) {
  const [busy, setBusy] = useState<number | null>(null);
  const confirm = useConfirm();
  if (!items) return <Loading error={error} retry={reload} />;
  const date = (iso: string) => new Date(iso).toLocaleString("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

  const run = async (v: Version) => {
    const ok = await confirm({ title: "Restaurer cette version ?", text: `« ${contentLabel[v.key]} » reviendra à l'état d'avant la modification du ${date(v.saved_at)}. L'état actuel reste dans l'historique.`, action: "Restaurer" });
    if (!ok) return;
    setBusy(v.id);
    try {
      const old = await call<{ value: unknown }>(`/api/admin/history?id=${v.id}`);
      await restore(v.key, old.value);
    } catch (e) {
      notify((e as Error).message, true);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mx-auto max-w-[720px] space-y-3">
      <p className="px-1 text-[13px] leading-[19px] text-muted">Chaque enregistrement garde l'état précédent. Restaurer remet le contenu tel qu'il était avant.</p>
      {!items.length ? (
        <div className="a-card"><Empty icon={<History size={20} />} title="Aucune modification pour l'instant" /></div>
      ) : (
        <ul className="a-card a-list overflow-hidden">
          {items.map((v) => (
            <li key={v.id} className="flex items-center gap-3 py-3 pl-4 pr-3">
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-semibold">{contentLabel[v.key]}</span>
                <span className="block text-[12px] text-muted">Avant le {date(v.saved_at)}</span>
              </span>
              <button type="button" disabled={saving || busy !== null} onClick={() => run(v)} className="a-btn a-ghost"><RotateCcw size={15} />Restaurer</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
