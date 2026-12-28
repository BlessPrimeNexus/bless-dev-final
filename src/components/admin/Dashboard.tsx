"use client";
import { useCallback, useEffect, useState } from "react";
import { ExternalLink, LogOut, Moon, Sun } from "lucide-react";
import type { Project } from "@/data/projects";
import type { ContentKey, SiteInfo, TextOverrides } from "@/lib/content-schema";
import { useApp } from "@/components/Providers";
import { Logo } from "@/components/ui";
import { call } from "./api";
import { ReviewsPanel } from "./ReviewsPanel";
import { ProjectsPanel } from "./ProjectsPanel";
import { TextsPanel } from "./TextsPanel";
import { ContactsPanel } from "./ContactsPanel";
import { btn, iconButton, Toast } from "./ui";

type Data = { projects: Project[]; site: SiteInfo; texts: TextOverrides; versions: Partial<Record<ContentKey, string>> };
type Tab = "reviews" | "projects" | "texts" | "contacts";
const tabs: [Tab, string][] = [["reviews", "Avis"], ["projects", "Applications"], ["texts", "Textes"], ["contacts", "Contacts"]];

export function Dashboard() {
  const { theme, toggleTheme } = useApp();
  const [tab, setTab] = useState<Tab>("reviews");
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [pending, setPending] = useState(0);
  const [toast, setToast] = useState<{ message: string; error?: boolean; id: number } | null>(null);
  const [dirty, setDirty] = useState({ projects: false, texts: false, contacts: false });

  const notify = useCallback((message: string, isError?: boolean) => setToast({ message, error: isError, id: Date.now() }), []);
  const dirtyProjects = useCallback((d: boolean) => setDirty((s) => ({ ...s, projects: d })), []);
  const dirtyTexts = useCallback((d: boolean) => setDirty((s) => ({ ...s, texts: d })), []);
  const dirtyContacts = useCallback((d: boolean) => setDirty((s) => ({ ...s, contacts: d })), []);

  const load = useCallback(async () => {
    try {
      setData(await call<Data>("/api/admin/content"));
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const unsaved = Object.values(dirty).some(Boolean);
  useEffect(() => {
    if (!unsaved) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  const save = async <T,>(key: ContentKey, field: "projects" | "site" | "texts", value: T, message: string): Promise<T | null> => {
    setSaving(true);
    try {
      const res = await call<{ value: T; version: string }>("/api/admin/content", "PUT", { key, value, version: data?.versions[key] ?? null });
      setData((d) => d && { ...d, [field]: res.value, versions: { ...d.versions, [key]: res.version } });
      notify(message);
      return res.value;
    } catch (e) {
      notify((e as Error).message, true);
      return null;
    } finally {
      setSaving(false);
    }
  };

  const logout = async () => {
    if (unsaved && !window.confirm("Des modifications ne sont pas enregistrées. Se déconnecter ?")) return;
    try {
      await call("/api/admin/logout", "POST");
      setDirty({ projects: false, texts: false, contacts: false });
      window.location.reload();
    } catch (e) {
      notify((e as Error).message, true);
    }
  };

  const loading = error ? (
    <div className="card p-6 text-[13px]"><p>{error}</p><button onClick={load} className={`${btn} btn-outline mt-4`}>Réessayer</button></div>
  ) : (
    <p className="py-10 text-center text-[13px] text-muted">Chargement…</p>
  );

  return (
    <div className="grid-bg min-h-screen">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto max-w-[640px] px-4">
          <div className="flex h-16 items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Logo size={24} />
              <h1 className="serif text-[21px] leading-none">Tableau <span className="serif-i">de bord</span></h1>
            </div>
            <div className="flex gap-1.5">
              <a href="/" target="_blank" rel="noopener" aria-label="Voir le site" className={iconButton}><ExternalLink size={15} /></a>
              <button onClick={toggleTheme} aria-label="Changer de thème" className={iconButton}>{theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}</button>
              <button onClick={logout} aria-label="Se déconnecter" className={iconButton}><LogOut size={15} /></button>
            </div>
          </div>
          <nav className="grid grid-cols-[1fr_1.4fr_1fr_1fr]" aria-label="Sections">
            {tabs.map(([key, name]) => (
              <button key={key} onClick={() => setTab(key)} aria-current={tab === key}
                className={`flex h-11 items-center justify-center gap-1.5 border-b-2 text-[12.5px] font-semibold transition-colors ${tab === key ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg"}`}>
                {name}
                {key === "reviews" && pending > 0 && <span className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10px] text-white">{pending}</span>}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <Toast toast={toast} />

      {/* Les sections restent ouvertes : changer d'onglet ne fait rien perdre. */}
      <main className="mx-auto max-w-[640px] px-4 pb-16 pt-5">
        <div hidden={tab !== "reviews"}><ReviewsPanel notify={notify} onPending={setPending} /></div>
        <div hidden={tab !== "projects"}>
          {data ? <ProjectsPanel projects={data.projects} saving={saving} notify={notify} onDirty={dirtyProjects} save={(next, message) => save("projects", "projects", next, message)} /> : loading}
        </div>
        <div hidden={tab !== "texts"}>
          {data ? <TextsPanel texts={data.texts} saving={saving} onDirty={dirtyTexts} save={(next) => save("texts", "texts", next, "Textes enregistrés")} /> : loading}
        </div>
        <div hidden={tab !== "contacts"}>
          {data ? <ContactsPanel info={data.site} saving={saving} notify={notify} onDirty={dirtyContacts} save={(next) => save("site", "site", next, "Contacts enregistrés")} /> : loading}
        </div>
      </main>
    </div>
  );
}
