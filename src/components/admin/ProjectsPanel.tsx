"use client";
import { useEffect, useState } from "react";
import { AppWindow, ArrowDown, ArrowUp, Copy, Eye, EyeOff, ExternalLink, MoreVertical, Pencil, Plus, Trash2 } from "lucide-react";
import { statusOf, type Project } from "@/data/projects";
import { slugify } from "@/lib/content-schema";
import { ProjectEditor } from "./ProjectEditor";
import { Empty, plain, SearchInput, Segmented, Sheet, Thumb, useConfirm, type Notify } from "./ui";
import { go } from "./types";

const statusLabel = { available: "Disponible", dev: "En développement", tbd: "À préciser" };
const dot = { available: "bg-emerald-500", dev: "bg-amber-500", tbd: "bg-zinc-400" };

const blank = (): Project => ({ slug: "", name: "", category: { fr: "", en: "" }, status: "tbd", description: { fr: "", en: "" }, hue: 250 });

type Editing = { slug: string | null; original: string; draft: Project };
type Filter = "all" | "available" | "dev" | "hidden";

export function ProjectsPanel({ projects, sub, save, saving, notify, onDirty }: {
  projects: Project[]; sub: string; save: (next: Project[], message: string) => Promise<Project[] | null>; saving: boolean; notify: Notify; onDirty: (d: boolean) => void;
}) {
  const [editing, setEditing] = useState<Editing | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState<string | null>(null);
  const confirm = useConfirm();
  const dirty = !!editing && JSON.stringify(editing.draft) !== editing.original;
  useEffect(() => { onDirty(dirty); }, [dirty, onDirty]);

  // L'adresse (#applications/…) décide de l'écran : le bouton « retour » du téléphone fonctionne.
  useEffect(() => {
    if (!sub) return;
    const slug = sub === "nouvelle" ? null : sub;
    if (editing && editing.slug === slug && dirty) return;
    const found = slug === null ? null : projects.find((p) => p.slug === slug);
    if (found === undefined) return go("applications");
    const start = async () => {
      if (dirty && !(await confirm({ title: "Abandonner les modifications ?", text: `Les changements non enregistrés sur « ${editing!.draft.name || "la nouvelle application"} » seront perdus.`, action: "Abandonner", danger: true }))) {
        return go(`applications/${editing!.slug ?? "nouvelle"}`);
      }
      const draft = found ? structuredClone(found) : blank();
      setEditing({ slug, original: JSON.stringify(draft), draft });
      window.scrollTo(0, 0);
    };
    start();
  }, [sub]); // eslint-disable-line react-hooks/exhaustive-deps

  const discard = () => { setEditing(null); go("applications"); };

  if (sub && editing) {
    const isNew = editing.slug === null;
    const submit = async () => {
      const d = editing.draft;
      if (isNew && projects.some((p) => p.slug === d.slug)) return notify("Cette adresse de page existe déjà.", true);
      // « nouvelle » désigne déjà l'écran d'ajout du tableau de bord.
      if (isNew && d.slug === "nouvelle") return notify("Choisissez une autre adresse de page que « nouvelle ».", true);
      const next = isNew ? [...projects, d] : projects.map((p) => (p.slug === editing.slug ? d : p));
      if (await save(next, isNew ? "Application ajoutée" : "Application enregistrée")) discard();
    };
    const remove = async () => {
      if (!(await confirm({ title: "Supprimer l'application ?", text: `« ${editing.draft.name} » sera retirée du portfolio. Vous pourrez la retrouver dans l'historique.`, action: "Supprimer", danger: true }))) return;
      if (await save(projects.filter((p) => p.slug !== editing.slug), "Application supprimée")) discard();
    };
    return (
      <ProjectEditor key={editing.slug ?? "new"} draft={editing.draft} isNew={isNew} dirty={dirty} saving={saving} notify={notify}
        setDraft={(fn) => setEditing((e) => e && { ...e, draft: fn(e.draft) })} onSave={submit} onClose={() => go("applications")} onDiscard={discard} onDelete={remove} />
    );
  }

  const q = plain(query);
  const matches = (p: Project, f: Filter) => f === "all" || (f === "hidden" ? !!p.hidden : !p.hidden && statusOf(p) === f);
  const list = projects.filter((p) => matches(p, filter) && (!q || plain(`${p.name} ${p.category.fr}`).includes(q)));
  const count = (f: Filter) => projects.filter((p) => matches(p, f)).length;

  const i = projects.findIndex((p) => p.slug === menu);
  const selected = projects[i];
  const move = (dir: 1 | -1) => {
    const next = [...projects];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    save(next, `${selected.name} : position ${i + dir + 1}`);
  };
  // Un brouillon ouvert sur une application modifiée depuis la liste serait périmé : on le ferme.
  const forget = () => setEditing((e) => (e?.slug === selected.slug ? null : e));
  const toggle = async () => {
    setMenu(null);
    forget();
    await save(projects.map((p) => (p === selected ? { ...p, hidden: p.hidden ? undefined : true } : p)), selected.hidden ? "Application affichée" : "Application masquée");
  };
  const duplicate = async () => {
    setMenu(null);
    const name = `${selected.name} (copie)`.slice(0, 60);
    let slug = slugify(name);
    for (let n = 2; projects.some((p) => p.slug === slug); n++) slug = `${slugify(name).slice(0, 56)}-${n}`;
    // La copie est créée masquée : vous la complétez avant de l'afficher.
    if (await save([...projects, { ...structuredClone(selected), name, slug, hidden: true }], "Copie créée, masquée")) go(`applications/${slug}`);
  };
  const remove = async () => {
    setMenu(null);
    if (!(await confirm({ title: "Supprimer l'application ?", text: `« ${selected.name} » sera retirée du portfolio. Vous pourrez la retrouver dans l'historique.`, action: "Supprimer", danger: true }))) return;
    forget();
    await save(projects.filter((p) => p !== selected), "Application supprimée");
  };

  return (
    <div className="mx-auto max-w-[720px] space-y-3">
      {dirty && editing && (
        <button type="button" onClick={() => go(`applications/${editing.slug ?? "nouvelle"}`)} className="a-card flex w-full items-center justify-between gap-3 !border-accent p-4 text-left text-[13px]">
          <span>Modifications non enregistrées : <b>{editing.draft.name || "nouvelle application"}</b></span><span className="font-bold text-accent">Reprendre</span>
        </button>
      )}
      <button type="button" onClick={() => go("applications/nouvelle")} className="a-btn a-primary w-full"><Plus size={17} />Ajouter une application</button>
      <SearchInput value={query} onChange={setQuery} placeholder="Chercher une application" />
      <Segmented label="Filtrer" value={filter} onChange={setFilter} options={[["all", "Toutes", count("all")], ["available", "En ligne", count("available")], ["dev", "En cours", count("dev")], ["hidden", "Masquées", count("hidden")]]} />

      {!list.length ? (
        <div className="a-card"><Empty icon={<AppWindow size={20} />} title="Aucune application ici" /></div>
      ) : (
        <ul className="a-card a-list overflow-hidden">
          {list.map((p) => (
            <li key={p.slug} className="flex items-center pr-2">
              <button type="button" onClick={() => go(`applications/${p.slug}`)} className="a-row min-w-0 flex-1">
                <Thumb src={p.icon ?? p.screenshots?.[0]?.src} alt="" className={`h-12 w-12 rounded-[12px] ${p.hidden ? "opacity-40" : ""}`} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-bold">{p.name}</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[12px] text-muted">
                    <span className={`h-[7px] w-[7px] shrink-0 rounded-full ${p.hidden ? "border border-muted" : dot[statusOf(p)]}`} />
                    <span className="truncate">{p.hidden ? "Masquée" : statusLabel[statusOf(p)]}{p.version ? ` · ${p.version}` : ""}</span>
                  </span>
                </span>
              </button>
              <button type="button" aria-label={`Actions pour ${p.name}`} onClick={() => setMenu(p.slug)} className="a-icon text-muted"><MoreVertical size={18} /></button>
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <Sheet title={selected.name} onClose={() => setMenu(null)}>
          <div className="a-card a-list overflow-hidden">
            <button type="button" className="a-row" onClick={() => { setMenu(null); go(`applications/${selected.slug}`); }}><Pencil size={17} />Modifier</button>
            {!selected.hidden && <a className="a-row" href={`/projets/${selected.slug}`} target="_blank" rel="noopener"><ExternalLink size={17} />Voir la page sur le site</a>}
            <button type="button" className="a-row" disabled={saving} onClick={toggle}>{selected.hidden ? <Eye size={17} /> : <EyeOff size={17} />}{selected.hidden ? "Afficher sur le site" : "Masquer du site"}</button>
            <button type="button" className="a-row" disabled={saving} onClick={duplicate}><Copy size={17} />Dupliquer</button>
            <button type="button" className="a-row text-[var(--bad)]" disabled={saving} onClick={remove}><Trash2 size={17} />Supprimer</button>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="a-num whitespace-nowrap text-[13px] text-muted">Position {i + 1} sur {projects.length}</p>
            <div className="flex gap-2">
              <button type="button" disabled={i === 0 || saving} onClick={() => move(-1)} className="a-btn a-ghost"><ArrowUp size={16} />Monter</button>
              <button type="button" disabled={i === projects.length - 1 || saving} onClick={() => move(1)} className="a-btn a-ghost"><ArrowDown size={16} />Descendre</button>
            </div>
          </div>
        </Sheet>
      )}
    </div>
  );
}
