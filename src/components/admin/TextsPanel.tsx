"use client";
import { useEffect, useState } from "react";
import { SearchX } from "lucide-react";
import { dict } from "@/data/i18n";
import { flatten, type TextOverrides } from "@/lib/content-schema";
import { Empty, plain, SaveBar, SearchInput, Segmented } from "./ui";

type Lang = "fr" | "en";
const base = { fr: flatten(dict.fr), en: flatten(dict.en) };

const sections: [string, string][] = [
  ["hero", "Haut de page"], ["about", "À propos"], ["tech", "Technologies"], ["values", "Mes valeurs"], ["teaser", "Bloc Mayelia"],
  ["projects", "Projets"], ["mayelia", "Entreprise Mayelia"], ["services", "Services"], ["products", "Produits"], ["reviews", "Avis"], ["contact", "Contact et formulaire"],
  ["footer", "Pied de page"], ["nav", "Menu"], ["cta", "Boutons"], ["cookies", "Confidentialité"],
];

const names: Record<string, string> = {
  title: "Titre", titleI: "Titre, fin en italique", sub: "Sous-titre", text: "Texte", kicker: "Surtitre", badge: "Badge", slogan: "Slogan",
  t: "Titre", d: "Description", g: "Mention", t1: "Titre, début", t2: "Titre, fin", vision: "Vision", chemin: "Étiquette de la carte",
  s1l: "Chiffre 1, libellé", s1v: "Chiffre 1, valeur", s1s: "Chiffre 1, précision", s2l: "Chiffre 2, libellé", s2v: "Chiffre 2, valeur", s2s: "Chiffre 2, précision",
  tagTop: "Étiquette du haut", tagBottom: "Étiquette du bas", cardLabel: "Carte noire, libellé", cardValue: "Carte noire, valeur", cardText: "Carte noire, texte",
  portrait: "Texte sans photo", items: "Service", areas: "Domaine", areasTitle: "Titre des domaines", appsTitle: "Titre des applications", path: "Étape du cheminement", flow: "Étape d’un projet", rel: "Étape", relTitle: "Titre des étapes",
  soonTitle: "Annonce, titre", soonText: "Annonce, texte", notify: "Annonce, bouton", get: "Bouton avec lien d’achat", order: "Bouton sans lien", message: "Message WhatsApp préparé", products: "Produits",
  ctaTitle: "Appel, début", ctaAccent: "Appel, fin en italique", tagline: "Phrase sous le logo", light: "Bouton thème clair", dark: "Bouton thème sombre",
  formTitle: "Formulaire, titre", formName: "Formulaire, nom", formContact: "Formulaire, e-mail ou numéro", formMessage: "Formulaire, message", formSend: "Formulaire, bouton",
  formSending: "Formulaire, envoi en cours", formThanks: "Formulaire, merci", formLimit: "Formulaire, trop d'envois", formError: "Formulaire, échec", formInvalid: "Formulaire, champs à corriger", formNote: "Formulaire, mention sous le bouton",
};

function label(path: string) {
  const parts = path.split(".").slice(1);
  if (parts[0] === "h") return `Grand titre, partie ${Number(parts[1]) + 1}`;
  return parts.map((k) => (/^\d+$/.test(k) ? `n° ${Number(k) + 1}` : names[k] ?? k)).join(" · ") || "Texte";
}
const sectionName = (path: string) => sections.find(([k]) => k === path.split(".")[0])?.[1] ?? "";

export function TextsPanel({ texts, find, save, saving, onDirty }: {
  texts: TextOverrides; find: { query: string }; save: (next: TextOverrides) => Promise<TextOverrides | null>; saving: boolean; onDirty: (d: boolean) => void;
}) {
  const [draft, setDraft] = useState(texts);
  const [lang, setLang] = useState<Lang>("fr");
  const [section, setSection] = useState("hero");
  const [query, setQuery] = useState("");
  const dirty = JSON.stringify(draft) !== JSON.stringify(texts);
  useEffect(() => { onDirty(dirty); }, [dirty, onDirty]);
  useEffect(() => { if (find.query) setQuery(find.query); }, [find]);
  // Après une restauration, le brouillon reprend la version restaurée.
  useEffect(() => { setDraft(texts); }, [texts]);

  const q = plain(query);
  const value = (path: string) => draft[lang][path] ?? base[lang][path];
  const all = Object.keys(base[lang]).filter((p) => sectionName(p));
  const paths = q ? all.filter((p) => plain(`${value(p)} ${label(p)}`).includes(q)).slice(0, 40) : all.filter((p) => p === section || p.startsWith(`${section}.`));
  const set = (path: string, next: string | undefined) => setDraft((d) => {
    const copy = { ...d[lang] };
    if (next === undefined) delete copy[path];
    else copy[path] = next;
    return { ...d, [lang]: copy };
  });

  return (
    <div className="mx-auto max-w-[720px] space-y-3">
      <SearchInput value={query} onChange={setQuery} placeholder="Chercher dans tous les textes" />
      <Segmented label="Langue" value={lang} onChange={setLang} options={[["fr", "Français"], ["en", "English"]]} />
      {!q && (
        <select aria-label="Partie du site" className="a-input font-semibold" value={section} onChange={(e) => setSection(e.target.value)}>
          {sections.map(([k, name]) => <option key={k} value={k}>{name}</option>)}
        </select>
      )}

      {!paths.length ? (
        <div className="a-card"><Empty icon={<SearchX size={20} />} title="Aucun texte trouvé" /></div>
      ) : (
        <div className="a-card space-y-5 p-4">
          {paths.map((path) => {
            const changed = draft[lang][path] !== undefined && draft[lang][path] !== base[lang][path];
            return (
              <div key={`${lang}.${path}`}>
                <div className="mb-1.5 flex items-end justify-between gap-3">
                  <label htmlFor={`tx-${path}`} className="text-[13px] font-semibold">{q && <span className="block text-[11px] font-medium text-muted">{sectionName(path)}</span>}{label(path)}</label>
                  {changed && <button type="button" onClick={() => set(path, undefined)} className="text-[12px] font-semibold text-accent underline underline-offset-4">Texte d'origine</button>}
                </div>
                <textarea id={`tx-${path}`} className="a-input resize-y" rows={Math.min(8, Math.max(1, Math.ceil(base[lang][path].length / 36)))} maxLength={2000} value={value(path)} onChange={(e) => set(path, e.target.value)} />
              </div>
            );
          })}
          <p className="text-[12px] leading-[17px] text-muted">Un champ laissé vide reprend le texte d'origine.</p>
        </div>
      )}

      <SaveBar show={dirty} saving={saving} onCancel={() => setDraft(texts)} onSave={async () => { await save(draft); }} />
    </div>
  );
}
