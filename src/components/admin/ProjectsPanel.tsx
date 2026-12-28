"use client";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus } from "lucide-react";
import { statusOf, type Project } from "@/data/projects";
import { ProjectEditor } from "./ProjectEditor";
import { btn, iconButton, Thumb, type Notify } from "./ui";

const statusLabel = { available: "Disponible", dev: "En développement", tbd: "À préciser" };
const dot = { available: "bg-emerald-500", dev: "bg-amber-500", tbd: "bg-zinc-400" };

const blank = (): Project => ({ slug: "", name: "", category: { fr: "", en: "" }, status: "tbd", description: { fr: "", en: "" }, hue: 250 });

type Editing = { slug: string | null; original: string; draft: Project };

export function ProjectsPanel({ projects, save, saving, notify, onDirty }: {
  projects: Project[]; save: (next: Project[], message: string) => Promise<Project[] | null>; saving: boolean; notify: Notify; onDirty: (d: boolean) => void;
}) {
  const [editing, setEditing] = useState<Editing | null>(null);
  const dirty = !!editing && JSON.stringify(editing.draft) !== editing.original;
  useEffect(() => { onDirty(dirty); }, [dirty, onDirty]);

  const open = (p: Project | null) => {
    const draft = p ? structuredClone(p) : blank();
    setEditing({ slug: p?.slug ?? null, original: JSON.stringify(draft), draft });
    window.scrollTo(0, 0);
  };
  const close = () => {
    if (dirty && !window.confirm("Abandonner les modifications non enregistrées ?")) return;
    setEditing(null);
  };

  if (editing) {
    const isNew = editing.slug === null;
    const submit = async () => {
      const d = editing.draft;
      if (isNew && projects.some((p) => p.slug === d.slug)) return notify("Cette adresse de page existe déjà.", true);
      const next = isNew ? [...projects, d] : projects.map((p) => (p.slug === editing.slug ? d : p));
      if (await save(next, isNew ? "Application ajoutée" : "Application enregistrée")) setEditing(null);
    };
    const remove = async () => {
      if (!window.confirm(`Supprimer « ${editing.draft.name} » du portfolio ?`)) return;
      if (await save(projects.filter((p) => p.slug !== editing.slug), "Application supprimée")) setEditing(null);
    };
    return (
      <ProjectEditor key={editing.slug ?? "new"} draft={editing.draft} isNew={isNew} dirty={dirty} saving={saving} notify={notify}
        setDraft={(fn) => setEditing((e) => e && { ...e, draft: fn(e.draft) })} onSave={submit} onClose={close} onDelete={remove} />
    );
  }

  const reorder = (i: number, dir: 1 | -1) => {
    const next = [...projects];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    save(next, "Ordre enregistré");
  };

  return (
    <div>
      <button type="button" onClick={() => open(null)} className={`${btn} btn-dark w-full`}><Plus size={14} />Ajouter une application</button>
      <ul className="mt-5 space-y-3">
        {projects.map((p, i) => (
          <li key={p.slug} className="card flex items-center gap-2 p-3">
            <button type="button" onClick={() => open(p)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
              <Thumb src={p.icon ?? p.screenshots?.[0]?.src} alt="" className="h-14 w-14 rounded-[14px]" />
              <span className="min-w-0 flex-1">
                <span className="serif block truncate text-[21px] leading-[1.15]">{p.name}</span>
                <span className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[11px] text-muted">
                  <span className={`h-[6px] w-[6px] rounded-full ${dot[statusOf(p)]}`} />{statusLabel[statusOf(p)]}
                  {p.hidden && <span className="rounded bg-chip px-1.5 font-semibold text-fg">Masquée</span>}
                </span>
              </span>
            </button>
            <div className="flex shrink-0 flex-col gap-1.5">
              <button type="button" aria-label={`Monter ${p.name}`} disabled={i === 0 || saving} onClick={() => reorder(i, -1)} className={`${iconButton} !h-8 !w-8`}><ArrowUp size={13} /></button>
              <button type="button" aria-label={`Descendre ${p.name}`} disabled={i === projects.length - 1 || saving} onClick={() => reorder(i, 1)} className={`${iconButton} !h-8 !w-8`}><ArrowDown size={13} /></button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
