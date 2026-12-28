"use client";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUp, Eye, Plus, Trash2 } from "lucide-react";
import { ProjectCard } from "@/components/Projects";
import type { L, Project, Status } from "@/data/projects";
import { slugify } from "@/lib/content-schema";
import { Field, ImagePicker, SaveBar, Segmented, Sheet, Thumb, type Notify } from "./ui";

const input = "a-input";
const iconButton = "a-icon border border-line !h-10 !w-10 disabled:opacity-25";

type Lang = "fr" | "en";
const empty: L = { fr: "", en: "" };

// Tant que l'anglais n'a pas été traduit (vide ou identique), il suit le français.
const setL = (l: L | undefined, lang: Lang, v: string): L => {
  const cur = l ?? empty;
  if (lang === "en") return { ...cur, en: v };
  return { fr: v, en: !cur.en || cur.en === cur.fr ? v : cur.en };
};

function move<T>(list: T[], i: number, dir: 1 | -1) {
  const next = [...list];
  [next[i], next[i + dir]] = [next[i + dir], next[i]];
  return next;
}

export function ProjectEditor({ draft, setDraft, isNew, dirty, saving, onSave, onClose, onDiscard, onDelete, notify }: {
  draft: Project; setDraft: (fn: (p: Project) => Project) => void; isNew: boolean; dirty: boolean; saving: boolean;
  onSave: () => void; onClose: () => void; onDiscard: () => void; onDelete: () => void; notify: Notify;
}) {
  const [lang, setLang] = useState<Lang>("fr");
  const [slugTouched, setSlugTouched] = useState(false);
  const [preview, setPreview] = useState(false);
  const p = draft;
  const set = (patch: Partial<Project>) => setDraft((d) => ({ ...d, ...patch }));
  const setText = (k: "category" | "tagline" | "description", v: string) => setDraft((d) => ({ ...d, [k]: setL(d[k], lang, v) }));
  const features = p.features ?? [];
  const shots = p.screenshots ?? [];
  const en = lang === "en";

  return (
    <div className="mx-auto max-w-[720px]">
      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={onClose} className="a-btn !px-0"><ArrowLeft size={16} />Applications</button>
        <button type="button" onClick={() => setPreview(true)} className="a-btn a-ghost"><Eye size={16} />Aperçu</button>
      </div>
      <h2 className="a-title mt-3 text-[30px] [overflow-wrap:anywhere]">{p.name || "Nouvelle application"}</h2>

      <section className="a-card mt-4 space-y-5 p-4">
        <div className="flex items-center gap-4">
          <Thumb src={p.icon} alt="Icône" className="h-16 w-16 rounded-[16px]" />
          <ImagePicker label={p.icon ? "Changer l'icône" : "Ajouter l'icône"} max={512} notify={notify} onDone={(src) => set({ icon: src })} />
        </div>
        <Field label="Nom">
          <input className={input} value={p.name} maxLength={60} onChange={(e) => set(isNew && !slugTouched ? { name: e.target.value, slug: slugify(e.target.value) } : { name: e.target.value })} />
        </Field>
        {isNew && (
          <Field label="Adresse de la page" hint={`/projets/${p.slug || "…"}. Elle ne pourra plus changer ensuite.`}>
            <input className={input} value={p.slug} maxLength={60} autoCapitalize="none" onChange={(e) => { setSlugTouched(true); set({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") }); }} />
          </Field>
        )}
      </section>

      <section className="a-card mt-4 space-y-5 p-4">
        <div>
          <Segmented label="Langue des textes" value={lang} onChange={setLang} options={[["fr", "Français"], ["en", "English"]]} />
          {en && <p className="mt-2 text-[11px] text-muted">Sans traduction, le texte français est repris.</p>}
        </div>
        <Field label="Catégorie"><input className={input} value={p.category[lang]} maxLength={80} onChange={(e) => setText("category", e.target.value)} /></Field>
        <Field label="Phrase d'accroche"><input className={input} value={p.tagline?.[lang] ?? ""} maxLength={160} onChange={(e) => setText("tagline", e.target.value)} /></Field>
        <Field label="Description"><textarea className={`${input} min-h-[160px]`} value={p.description[lang]} maxLength={3000} onChange={(e) => setText("description", e.target.value)} /></Field>
        <div>
          <p className="mb-2 text-[12px] font-semibold">Fonctionnalités</p>
          <ul className="space-y-3">
            {features.map((f, i) => (
              <li key={i} className="rounded-[14px] border border-line p-3">
                <textarea aria-label={`Fonctionnalité ${i + 1}`} className={`${input} resize-none`} rows={2} maxLength={400} value={f[lang]} onChange={(e) => setDraft((d) => ({ ...d, features: (d.features ?? []).map((x, j) => (j === i ? setL(x, lang, e.target.value) : x)) }))} />
                <div className="mt-2 flex justify-end gap-2">
                  <button type="button" aria-label="Monter" disabled={i === 0} onClick={() => set({ features: move(features, i, -1) })} className={iconButton}><ArrowUp size={14} /></button>
                  <button type="button" aria-label="Descendre" disabled={i === features.length - 1} onClick={() => set({ features: move(features, i, 1) })} className={iconButton}><ArrowDown size={14} /></button>
                  <button type="button" aria-label="Retirer" onClick={() => set({ features: features.filter((_, j) => j !== i) })} className={`${iconButton} !text-[#c0392b]`}><Trash2 size={14} /></button>
                </div>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => set({ features: [...features, { ...empty }] })} className="a-btn a-ghost mt-3"><Plus size={14} />Ajouter une fonctionnalité</button>
        </div>
      </section>

      <section className="a-card mt-4 space-y-5 p-4">
        <Field label="Lien (téléchargement ou site)" hint="Sans lien, le bouton de la page propose de vous contacter.">
          <input className={input} type="url" inputMode="url" placeholder="https://…" value={p.url ?? ""} onChange={(e) => set({ url: e.target.value })} />
        </Field>
        <Field label="Statut">
          <select className={input} value={p.statusOverride ?? ""} onChange={(e) => set({ statusOverride: (e.target.value || undefined) as Status | undefined })}>
            <option value="">Automatique : {p.url ? "Disponible" : "En développement"}</option>
            <option value="available">Disponible</option>
            <option value="dev">En développement</option>
            <option value="tbd">À préciser</option>
          </select>
        </Field>
        <Field label="Version"><input className={input} value={p.version ?? ""} maxLength={30} onChange={(e) => set({ version: e.target.value })} /></Field>
      </section>

      <section className="a-card mt-4 p-4">
        <p className="mb-3 text-[12px] font-semibold">Captures d'écran</p>
        <ul className="space-y-3">
          {shots.map((s, i) => (
            <li key={s.src} className="flex gap-3 rounded-[14px] border border-line p-3">
              <Thumb src={s.src} alt={s.alt.fr} className="h-[128px] w-[64px] rounded-[8px]" />
              <div className="min-w-0 flex-1">
                <textarea aria-label={`Légende de la capture ${i + 1}`} placeholder="Légende" className={`${input} resize-none !text-[13px]`} rows={2} maxLength={200} value={s.alt[lang]} onChange={(e) => setDraft((d) => ({ ...d, screenshots: (d.screenshots ?? []).map((x, j) => (j === i ? { ...x, alt: setL(x.alt, lang, e.target.value) } : x)) }))} />
                <div className="mt-2 flex justify-end gap-2">
                  <button type="button" aria-label="Monter" disabled={i === 0} onClick={() => set({ screenshots: move(shots, i, -1) })} className={iconButton}><ArrowUp size={14} /></button>
                  <button type="button" aria-label="Descendre" disabled={i === shots.length - 1} onClick={() => set({ screenshots: move(shots, i, 1) })} className={iconButton}><ArrowDown size={14} /></button>
                  <button type="button" aria-label="Retirer" onClick={() => set({ screenshots: shots.filter((_, j) => j !== i) })} className={`${iconButton} !text-[#c0392b]`}><Trash2 size={14} /></button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-3"><ImagePicker label="Ajouter des captures" max={1600} multiple notify={notify} onDone={(src) => setDraft((d) => ({ ...d, screenshots: [...(d.screenshots ?? []), { src, alt: { fr: d.name, en: d.name } }] }))} /></div>
      </section>

      <section className="a-card mt-4 space-y-5 p-4">
        <Field label="Image de la carte">
          <select className={input} value={p.cardImage === "icon" ? "icon" : "screenshot"} onChange={(e) => set({ cardImage: e.target.value === "icon" ? "icon" : undefined })}>
            <option value="screenshot">Première capture</option>
            <option value="icon">Icône</option>
          </select>
        </Field>
        <Field label="Couleur de fond">
          <span className="flex items-center gap-3">
            <span className="h-10 w-10 shrink-0 rounded-full" style={{ background: `linear-gradient(145deg, hsl(${p.hue} 70% 46%), hsl(${(p.hue + 40) % 360} 65% 20%))` }} />
            <input type="range" min={0} max={359} value={p.hue} onChange={(e) => set({ hue: Number(e.target.value) })} className="w-full accent-[#f26b1d]" />
          </span>
        </Field>
        <label className="flex items-center justify-between gap-4 text-[13px] font-semibold">
          Visible sur le site
          <input type="checkbox" checked={!p.hidden} onChange={(e) => set({ hidden: e.target.checked ? undefined : true })} className="h-5 w-5 accent-[#f26b1d]" />
        </label>
      </section>

      {!isNew && <button type="button" disabled={saving} onClick={onDelete} className="a-btn a-danger mt-4 w-full"><Trash2 size={16} />Supprimer l'application</button>}

      <SaveBar show={dirty || isNew} saving={saving} onSave={onSave} onCancel={onDiscard} />

      {preview && (
        <Sheet title="Aperçu de la carte" onClose={() => setPreview(false)}>
          {/* La même carte que sur le site, sans le lien. */}
          <div className="flex justify-center pb-2" onClickCapture={(e) => { e.preventDefault(); e.stopPropagation(); }}>
            <div className="pj-slide" data-active="true"><ProjectCard p={{ ...p, name: p.name || "Nouvelle application" }} preview /></div>
          </div>
          <p className="mt-2 text-center text-[12px] text-muted">{dirty || isNew ? "Pas encore enregistré." : "Version en ligne."}</p>
        </Sheet>
      )}
    </div>
  );
}
