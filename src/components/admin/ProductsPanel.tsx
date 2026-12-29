"use client";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUp, Eye, EyeOff, MoreVertical, Pencil, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { ProductCard } from "@/components/Products";
import type { L } from "@/data/projects";
import type { Product, Shop } from "@/lib/content-schema";
import { Empty, Field, ImagePicker, SaveBar, Segmented, Sheet, Thumb, useConfirm, type Notify } from "./ui";
import { go } from "./types";

const input = "a-input";
type Lang = "fr" | "en";

// Tant que l'anglais n'a pas été traduit (vide ou identique), il suit le français.
const setL = (l: L | undefined, lang: Lang, v: string): L => {
  const cur = l ?? { fr: "", en: "" };
  if (lang === "en") return { ...cur, en: v };
  return { fr: v, en: !cur.en || cur.en === cur.fr ? v : cur.en };
};

const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

type Editing = { key: string; original: string; draft: Product };

export function ProductsPanel({ shop, sub, save, saving, notify, onDirty }: {
  shop: Shop; sub: string; save: (next: Shop, message: string) => Promise<Shop | null>; saving: boolean; notify: Notify; onDirty: (d: boolean) => void;
}) {
  const [editing, setEditing] = useState<Editing | null>(null);
  const [menu, setMenu] = useState<string | null>(null);
  const [lang, setLang] = useState<Lang>("fr");
  const [preview, setPreview] = useState(false);
  const confirm = useConfirm();
  const items = shop.items;
  const dirty = !!editing && JSON.stringify(editing.draft) !== editing.original;
  useEffect(() => { onDirty(dirty); }, [dirty, onDirty]);

  // L'adresse (#produits/…) décide de l'écran : le bouton « retour » du téléphone fonctionne.
  useEffect(() => {
    if (!sub) return;
    if (editing && editing.key === sub && dirty) return;
    const found = sub === "nouveau" ? null : items.find((p) => p.id === sub);
    if (found === undefined) return go("produits");
    const start = async () => {
      if (dirty && !(await confirm({ title: "Abandonner les modifications ?", text: `Les changements non enregistrés sur « ${editing!.draft.name || "le nouveau produit"} » seront perdus.`, action: "Abandonner", danger: true }))) {
        return go(`produits/${editing!.key}`);
      }
      const draft = found ? structuredClone(found) : { id: newId(), name: "" };
      setEditing({ key: sub, original: JSON.stringify(draft), draft });
      setLang("fr");
      window.scrollTo(0, 0);
    };
    start();
  }, [sub]); // eslint-disable-line react-hooks/exhaustive-deps

  const discard = () => { setEditing(null); go("produits"); };
  const write = (next: Product[], message: string) => save({ ...shop, items: next }, message);
  const askDelete = (name: string) => confirm({ title: "Supprimer le produit ?", text: `« ${name} » sera retiré du portfolio. Vous pourrez le retrouver dans l'historique.`, action: "Supprimer", danger: true });

  if (sub && editing) {
    const p = editing.draft;
    const isNew = editing.key === "nouveau";
    const set = (patch: Partial<Product>) => setEditing((e) => e && { ...e, draft: { ...e.draft, ...patch } });
    const submit = async () => {
      if (!p.name.trim()) return notify("Donnez un nom au produit.", true);
      const next = isNew ? [...items, p] : items.map((x) => (x.id === p.id ? p : x));
      if (await write(next, isNew ? "Produit ajouté" : "Produit enregistré")) discard();
    };
    const remove = async () => {
      if (!(await askDelete(p.name))) return;
      if (await write(items.filter((x) => x.id !== p.id), "Produit supprimé")) discard();
    };
    return (
      <div className="mx-auto max-w-[720px]">
        <div className="flex items-center justify-between gap-2">
          <button type="button" onClick={() => go("produits")} className="a-btn !px-0"><ArrowLeft size={16} />Produits</button>
          <button type="button" onClick={() => setPreview(true)} className="a-btn a-ghost"><Eye size={16} />Aperçu</button>
        </div>
        <h2 className="a-title mt-3 text-[30px] [overflow-wrap:anywhere]">{p.name || "Nouveau produit"}</h2>

        <section className="a-card mt-4 space-y-5 p-4">
          <div className="flex items-center gap-4">
            <Thumb src={p.image} alt="Image du produit" className="h-20 w-20 rounded-[14px]" />
            <div className="flex flex-col gap-2">
              <ImagePicker label={p.image ? "Changer l'image" : "Ajouter une image"} max={1400} notify={notify} onDone={(src) => set({ image: src })} />
              {p.image && <button type="button" onClick={() => set({ image: undefined })} className="a-btn a-ghost"><X size={15} />Retirer l'image</button>}
            </div>
          </div>
          <Field label="Nom"><input className={input} value={p.name} maxLength={80} onChange={(e) => set({ name: e.target.value })} /></Field>
          <Field label="Prix" hint="Écrit tel qu'il s'affichera, avec la devise. Laissez vide pour ne pas l'afficher.">
            <input className={input} value={p.price ?? ""} maxLength={40} onChange={(e) => set({ price: e.target.value })} />
          </Field>
          <Field label="Lien d'achat" hint="La page où l'on paie ou télécharge. Sans lien, le bouton ouvre votre WhatsApp avec le nom du produit.">
            <input className={input} type="url" inputMode="url" placeholder="https://…" value={p.url ?? ""} onChange={(e) => set({ url: e.target.value })} />
          </Field>
        </section>

        <section className="a-card mt-4 space-y-5 p-4">
          <div>
            <Segmented label="Langue des textes" value={lang} onChange={setLang} options={[["fr", "Français"], ["en", "English"]]} />
            {lang === "en" && <p className="mt-2 text-[11px] text-muted">Sans traduction, le texte français est repris.</p>}
          </div>
          <Field label="Type (formation, e-book, modèle…)"><input className={input} value={p.type?.[lang] ?? ""} maxLength={40} onChange={(e) => set({ type: setL(p.type, lang, e.target.value) })} /></Field>
          <Field label="Description"><textarea className={`${input} min-h-[140px]`} value={p.description?.[lang] ?? ""} maxLength={1000} onChange={(e) => set({ description: setL(p.description, lang, e.target.value) })} /></Field>
        </section>

        <section className="a-card mt-4 p-4">
          <label className="flex items-center justify-between gap-4 text-[13px] font-semibold">
            Visible sur le site
            <input type="checkbox" checked={!p.hidden} onChange={(e) => set({ hidden: e.target.checked ? undefined : true })} className="h-5 w-5 accent-[#f26b1d]" />
          </label>
        </section>

        {!isNew && <button type="button" disabled={saving} onClick={remove} className="a-btn a-danger mt-4 w-full"><Trash2 size={16} />Supprimer le produit</button>}

        <SaveBar show={dirty || isNew} saving={saving} onSave={submit} onCancel={discard} />

        {preview && (
          <Sheet title="Aperçu de la carte" onClose={() => setPreview(false)}>
            {/* La même carte que sur le site, sans ouvrir le lien. */}
            <div className="mx-auto w-full max-w-[300px] pb-2" onClickCapture={(e) => { if ((e.target as HTMLElement).closest("a")) e.preventDefault(); }}>
              <ProductCard p={{ ...p, name: p.name || "Nouveau produit" }} />
            </div>
            <p className="mt-2 text-center text-[12px] text-muted">{dirty || isNew ? "Pas encore enregistré." : "Version en ligne."}</p>
          </Sheet>
        )}
      </div>
    );
  }

  const i = items.findIndex((p) => p.id === menu);
  const selected = items[i];
  const move = (dir: 1 | -1) => {
    const next = [...items];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    write(next, `${selected.name} : position ${i + dir + 1}`);
  };
  // Un brouillon ouvert sur un produit modifié depuis la liste serait périmé : on le ferme.
  const forget = () => setEditing((e) => (e?.draft.id === selected.id ? null : e));
  const toggle = async () => {
    setMenu(null);
    forget();
    await write(items.map((p) => (p === selected ? { ...p, hidden: p.hidden ? undefined : true } : p)), selected.hidden ? "Produit affiché" : "Produit masqué");
  };
  const remove = async () => {
    setMenu(null);
    if (!(await askDelete(selected.name))) return;
    forget();
    await write(items.filter((p) => p !== selected), "Produit supprimé");
  };
  const shown = items.filter((p) => !p.hidden).length;

  return (
    <div className="mx-auto max-w-[720px] space-y-3">
      {dirty && editing && (
        <button type="button" onClick={() => go(`produits/${editing.key}`)} className="a-card flex w-full items-center justify-between gap-3 !border-accent p-4 text-left text-[13px]">
          <span>Modifications non enregistrées : <b>{editing.draft.name || "nouveau produit"}</b></span><span className="font-bold text-accent">Reprendre</span>
        </button>
      )}
      <section className="a-card p-4">
        <label className="flex items-center justify-between gap-4 text-[14px] font-semibold">
          Section « Produits » sur le site
          <input type="checkbox" checked={shop.visible} disabled={saving} onChange={(e) => save({ ...shop, visible: e.target.checked }, e.target.checked ? "Section affichée" : "Section masquée")} className="h-5 w-5 shrink-0 accent-[#f26b1d]" />
        </label>
        <p className="mt-1.5 text-[12px] leading-[17px] text-muted">
          {!shop.visible ? "La section et son lien dans le menu sont masqués." : shown ? `${shown} produit${shown > 1 ? "s" : ""} affiché${shown > 1 ? "s" : ""}.` : "Aucun produit affiché : le site montre « Bientôt disponibles »."}
        </p>
      </section>
      <button type="button" onClick={() => go("produits/nouveau")} className="a-btn a-primary w-full"><Plus size={17} />Ajouter un produit</button>

      {!items.length ? (
        <div className="a-card"><Empty icon={<ShoppingBag size={20} />} title="Aucun produit pour l'instant">Ajoutez le premier : un nom suffit, le reste est facultatif.</Empty></div>
      ) : (
        <ul className="a-card a-list overflow-hidden">
          {items.map((p) => (
            <li key={p.id} className="flex items-center pr-2">
              <button type="button" onClick={() => go(`produits/${p.id}`)} className="a-row min-w-0 flex-1">
                <Thumb src={p.image} alt="" className={`h-12 w-12 rounded-[12px] ${p.hidden ? "opacity-40" : ""}`} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-bold">{p.name}</span>
                  <span className="mt-0.5 block truncate text-[12px] text-muted">{[p.hidden ? "Masqué" : "Affiché", p.price].filter(Boolean).join(" · ")}</span>
                </span>
              </button>
              <button type="button" aria-label={`Actions pour ${p.name}`} onClick={() => setMenu(p.id)} className="a-icon text-muted"><MoreVertical size={18} /></button>
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <Sheet title={selected.name} onClose={() => setMenu(null)}>
          <div className="a-card a-list overflow-hidden">
            <button type="button" className="a-row" onClick={() => { setMenu(null); go(`produits/${selected.id}`); }}><Pencil size={17} />Modifier</button>
            <button type="button" className="a-row" disabled={saving} onClick={toggle}>{selected.hidden ? <Eye size={17} /> : <EyeOff size={17} />}{selected.hidden ? "Afficher sur le site" : "Masquer du site"}</button>
            <button type="button" className="a-row text-[var(--bad)]" disabled={saving} onClick={remove}><Trash2 size={17} />Supprimer</button>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="a-num whitespace-nowrap text-[13px] text-muted">Position {i + 1} sur {items.length}</p>
            <div className="flex gap-2">
              <button type="button" disabled={i === 0 || saving} onClick={() => move(-1)} className="a-btn a-ghost"><ArrowUp size={16} />Monter</button>
              <button type="button" disabled={i === items.length - 1 || saving} onClick={() => move(1)} className="a-btn a-ghost"><ArrowDown size={16} />Descendre</button>
            </div>
          </div>
        </Sheet>
      )}
    </div>
  );
}
