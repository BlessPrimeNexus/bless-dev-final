"use client";
import { useEffect, useState } from "react";
import { dict } from "@/data/i18n";
import { flatten, type TextOverrides } from "@/lib/content-schema";
import { input, Pills, SaveBar } from "./ui";

type Lang = "fr" | "en";
const base = { fr: flatten(dict.fr), en: flatten(dict.en) };

const sections: [string, string][] = [
  ["hero", "Haut de page"], ["about", "À propos"], ["tech", "Technologies"], ["values", "Mes valeurs"], ["teaser", "Bloc Mayelia"],
  ["projects", "Projets"], ["mayelia", "Entreprise Mayelia"], ["services", "Services"], ["reviews", "Avis"], ["contact", "Contact"],
  ["footer", "Pied de page"], ["nav", "Menu"], ["cta", "Boutons"], ["cookies", "Confidentialité"],
];

const names: Record<string, string> = {
  title: "Titre", titleI: "Titre, fin en italique", sub: "Sous-titre", text: "Texte", kicker: "Surtitre", badge: "Badge", slogan: "Slogan", line: "Ligne du bas",
  t: "Titre", d: "Description", g: "Mention", t1: "Titre, début", t2: "Titre, fin", vision: "Vision", chemin: "Étiquette de la carte",
  s1l: "Chiffre 1, libellé", s1v: "Chiffre 1, valeur", s1s: "Chiffre 1, précision", s2l: "Chiffre 2, libellé", s2v: "Chiffre 2, valeur", s2s: "Chiffre 2, précision",
  tagTop: "Étiquette du haut", tagBottom: "Étiquette du bas", cardLabel: "Carte noire, libellé", cardValue: "Carte noire, valeur", cardText: "Carte noire, texte",
  portrait: "Texte sans photo", items: "Service", areas: "Domaine", areasTitle: "Titre des domaines", rel: "Étape", relTitle: "Titre des étapes",
  ctaTitle: "Appel, début", ctaAccent: "Appel, fin en italique", tagline: "Phrase sous le logo",
};

function label(path: string) {
  const parts = path.split(".").slice(1);
  if (parts[0] === "h") return `Grand titre, partie ${Number(parts[1]) + 1}`;
  return parts.map((k) => (/^\d+$/.test(k) ? `n° ${Number(k) + 1}` : names[k] ?? k)).join(" · ") || "Texte";
}

export function TextsPanel({ texts, save, saving, onDirty }: {
  texts: TextOverrides; save: (next: TextOverrides) => Promise<TextOverrides | null>; saving: boolean; onDirty: (d: boolean) => void;
}) {
  const [draft, setDraft] = useState(texts);
  const [lang, setLang] = useState<Lang>("fr");
  const [section, setSection] = useState("hero");
  const dirty = JSON.stringify(draft) !== JSON.stringify(texts);
  useEffect(() => { onDirty(dirty); }, [dirty, onDirty]);

  const paths = Object.keys(base[lang]).filter((p) => p === section || p.startsWith(`${section}.`));
  const set = (path: string, value: string | undefined) => setDraft((d) => {
    const next = { ...d[lang] };
    if (value === undefined) delete next[path];
    else next[path] = value;
    return { ...d, [lang]: next };
  });

  return (
    <div>
      <Pills label="Langue" value={lang} onChange={setLang} options={[["fr", "Français"], ["en", "English"]]} />
      <select aria-label="Partie du site" className={`${input} mt-3 !bg-card font-semibold`} value={section} onChange={(e) => setSection(e.target.value)}>
        {sections.map(([k, name]) => <option key={k} value={k}>{name}</option>)}
      </select>

      <div className="card mt-4 space-y-5 p-5">
        {paths.map((path) => {
          const original = base[lang][path];
          const value = draft[lang][path] ?? original;
          const changed = draft[lang][path] !== undefined && draft[lang][path] !== original;
          return (
            <div key={`${lang}.${path}`}>
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <label htmlFor={`tx-${path}`} className="text-[12px] font-semibold">{label(path)}</label>
                {changed && <button type="button" onClick={() => set(path, undefined)} className="text-[11px] font-semibold text-accent underline underline-offset-4">Rétablir</button>}
              </div>
              <textarea id={`tx-${path}`} className={`${input} resize-y`} rows={Math.min(8, Math.max(1, Math.ceil(original.length / 34)))} maxLength={2000} value={value} onChange={(e) => set(path, e.target.value)} />
            </div>
          );
        })}
        <p className="text-[11px] leading-[16px] text-muted">Un champ laissé vide reprend le texte d'origine.</p>
      </div>

      <SaveBar show={dirty} saving={saving} onCancel={() => setDraft(texts)} onSave={async () => { const saved = await save(draft); if (saved) setDraft(saved); }} />
    </div>
  );
}
