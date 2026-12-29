"use client";
import { useState } from "react";
import { AppWindow, Inbox, MessageSquareText, ShoppingBag, Type } from "lucide-react";
import { dict } from "@/data/i18n";
import { flatten } from "@/lib/content-schema";
import { plain, SearchInput, Sheet } from "./ui";
import { go, type Data, type Message, type Review } from "./types";

const french = flatten(dict.fr);

/** Une seule recherche pour les applications, messages, avis et textes. */
export function SearchSheet({ data, reviews, messages, onText, onClose }: { data: Data | null; reviews: Review[] | null; messages: Message[] | null; onText: (query: string) => void; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const q = plain(query.trim());
  const has = (s: string) => plain(s).includes(q);
  const results = q.length < 2 ? [] : [
    ...(data?.projects ?? []).filter((p) => has(`${p.name} ${p.category.fr} ${p.description.fr}`)).map((p) => ({ id: `p${p.slug}`, icon: AppWindow, title: p.name, sub: "Application", open: () => go(`applications/${p.slug}`) })),
    ...(data?.shop.items ?? []).filter((p) => has(`${p.name} ${p.type?.fr ?? ""} ${p.description?.fr ?? ""}`)).map((p) => ({ id: `s${p.id}`, icon: ShoppingBag, title: p.name, sub: "Produit", open: () => go(`produits/${p.id}`) })),
    ...(messages ?? []).filter((m) => has(`${m.name} ${m.contact} ${m.message}`)).map((m) => ({ id: `m${m.id}`, icon: Inbox, title: m.name, sub: m.message, open: () => go("messages") })),
    ...(reviews ?? []).filter((r) => has(`${r.name} ${r.message}`)).map((r) => ({ id: `r${r.id}`, icon: MessageSquareText, title: r.name, sub: r.message, open: () => go("avis") })),
    ...Object.entries({ ...french, ...data?.texts.fr }).filter(([, v]) => has(v)).map(([k, v]) => ({ id: `t${k}`, icon: Type, title: v, sub: "Texte du site", open: () => { onText(query.trim()); go("textes"); } })),
  ].slice(0, 20);

  return (
    <Sheet title="Rechercher" onClose={onClose}>
      <SearchInput value={query} onChange={setQuery} placeholder="Application, produit, message ou texte" />
      <div className="mt-3 min-h-[240px]">
        {q.length >= 2 && !results.length && <p className="py-8 text-center text-[13px] text-muted">Aucun résultat pour « {query.trim()} ».</p>}
        {results.length > 0 && (
          <ul className="a-card a-list overflow-hidden">
            {results.map((r) => (
              <li key={r.id}>
                <button type="button" className="a-row !py-3" onClick={() => { r.open(); onClose(); }}>
                  <r.icon size={17} className="shrink-0 text-muted" />
                  <span className="min-w-0"><span className="block truncate text-[14px] font-semibold">{r.title}</span><span className="block truncate text-[12px] text-muted">{r.sub}</span></span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Sheet>
  );
}
