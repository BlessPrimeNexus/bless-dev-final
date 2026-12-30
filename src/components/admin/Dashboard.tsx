"use client";
import { useCallback, useEffect, useState } from "react";
import { AppWindow, History, Home, Inbox, LayoutGrid, MessageSquareText, Search, Settings, ShoppingBag, Type, UserRound, ExternalLink, Users } from "lucide-react";
import type { ContentKey } from "@/lib/content-schema";
import { Logo } from "@/components/ui";
import { call } from "./api";
import { Overview } from "./Overview";
import { VisitorsPanel } from "./VisitorsPanel";
import { MessagesPanel } from "./MessagesPanel";
import { ReviewsPanel } from "./ReviewsPanel";
import { ProjectsPanel } from "./ProjectsPanel";
import { ProductsPanel } from "./ProductsPanel";
import { TextsPanel } from "./TextsPanel";
import { ContactsPanel } from "./ContactsPanel";
import { HistoryPanel } from "./HistoryPanel";
import { SettingsPanel } from "./SettingsPanel";
import { SearchSheet } from "./SearchSheet";
import { ConfirmProvider, Loading, Sheet, Toast, useConfirm } from "./ui";
import { go, reviewState, type Data, type Message, type Review, type Version, type View } from "./types";

const views: Record<View, { title: string; icon: typeof Home }> = {
  accueil: { title: "Accueil", icon: Home },
  visiteurs: { title: "Visiteurs", icon: Users },
  messages: { title: "Messages", icon: Inbox },
  avis: { title: "Avis", icon: MessageSquareText },
  applications: { title: "Applications", icon: AppWindow },
  produits: { title: "Produits", icon: ShoppingBag },
  textes: { title: "Textes du site", icon: Type },
  profil: { title: "Contacts et photo", icon: UserRound },
  historique: { title: "Historique", icon: History },
  reglages: { title: "Réglages", icon: Settings },
};
const tabs: View[] = ["accueil", "messages", "avis", "applications"];
const more: View[] = ["produits", "visiteurs", "textes", "profil", "historique", "reglages"];

function useHash() {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const read = () => setHash(window.location.hash.slice(1));
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const [name, sub = ""] = hash.split("/");
  return { view: (Object.hasOwn(views, name) ? name : "accueil") as View, sub };
}

/** Une liste chargée depuis le serveur, avec son erreur et son rechargement. */
function useList<T>(url: string) {
  const [items, setItems] = useState<T[] | null>(null);
  const [error, setError] = useState("");
  const reload = useCallback(async () => {
    try {
      setItems((await call<{ items: T[] }>(url)).items);
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }, [url]);
  useEffect(() => { reload(); }, [reload]);
  return { items, setItems, error, reload };
}

function Shell() {
  const { view, sub } = useHash();
  const confirm = useConfirm();
  const [data, setData] = useState<Data | null>(null);
  const [dataError, setDataError] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; error?: boolean; id: number } | null>(null);
  const [dirty, setDirty] = useState({ projects: false, texts: false, contacts: false, products: false });
  const [sheet, setSheet] = useState<"more" | "search" | null>(null);
  // Un objet : rechercher deux fois le même mot doit le remettre dans le champ.
  const [find, setFind] = useState({ query: "" });
  const [visited, setVisited] = useState<Set<View>>(new Set(["accueil"]));
  const reviews = useList<Review>("/api/admin/comments");
  const messages = useList<Message>("/api/admin/messages");
  const history = useList<Version>("/api/admin/history");

  const notify = useCallback((message: string, isError?: boolean) => setToast({ message, error: isError, id: Date.now() }), []);
  const dirtyProjects = useCallback((d: boolean) => setDirty((s) => ({ ...s, projects: d })), []);
  const dirtyTexts = useCallback((d: boolean) => setDirty((s) => ({ ...s, texts: d })), []);
  const dirtyContacts = useCallback((d: boolean) => setDirty((s) => ({ ...s, contacts: d })), []);

  const dirtyProducts = useCallback((d: boolean) => setDirty((s) => ({ ...s, products: d })), []);

  const load = useCallback(async () => {
    try {
      setData(await call<Data>("/api/admin/content"));
      setDataError("");
    } catch (e) {
      setDataError((e as Error).message);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    setVisited((v) => (v.has(view) ? v : new Set(v).add(view)));
    window.scrollTo(0, 0);
  }, [view]);

  // Nouveaux messages et avis : relus quand vous revenez sur l'application.
  const { reload: reloadReviews } = reviews;
  const { reload: reloadMessages } = messages;
  useEffect(() => {
    const back = () => { if (document.visibilityState === "visible") { reloadReviews(); reloadMessages(); } };
    document.addEventListener("visibilitychange", back);
    return () => document.removeEventListener("visibilitychange", back);
  }, [reloadReviews, reloadMessages]);

  const unsaved = Object.values(dirty).some(Boolean);
  useEffect(() => {
    if (!unsaved) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  const save = async <T,>(key: ContentKey, field: "projects" | "site" | "texts" | "shop", value: T, message: string): Promise<T | null> => {
    setSaving(true);
    try {
      const res = await call<{ value: T; version: string }>("/api/admin/content", "PUT", { key, value, version: data?.versions[key] ?? null });
      setData((d) => d && { ...d, [field]: res.value, versions: { ...d.versions, [key]: res.version } });
      notify(message);
      history.reload();
      return res.value;
    } catch (e) {
      notify((e as Error).message, true);
      return null;
    } finally {
      setSaving(false);
    }
  };
  const restore = async (key: ContentKey, value: unknown) => {
    const field = key === "products" ? "shop" : key;
    return (await save(key, field, value, "Version restaurée")) !== null;
  };

  const logout = async () => {
    if (unsaved && !(await confirm({ title: "Se déconnecter ?", text: "Des modifications ne sont pas enregistrées.", action: "Se déconnecter", danger: true }))) return;
    try {
      await call("/api/admin/logout", "POST");
      setDirty({ projects: false, texts: false, contacts: false, products: false });
      window.location.reload();
    } catch (e) {
      notify((e as Error).message, true);
    }
  };

  const badge: Partial<Record<View, number>> = {
    messages: messages.items?.filter((m) => !m.read && !m.archived).length,
    avis: reviews.items?.filter((r) => reviewState(r) === "pending").length,
  };
  const loading = <Loading error={dataError} retry={load} />;
  const panel = (name: View, content: React.ReactNode) => visited.has(name) && <div hidden={view !== name}>{content}</div>;

  return (
    <div className="lg:flex">
      {/* Ordinateur : menu à gauche */}
      <aside className="sticky top-0 hidden h-screen w-[240px] shrink-0 flex-col border-r border-line bg-card p-3 lg:flex">
        <div className="flex items-center gap-2 px-3 py-3"><Logo size={22} /><span className="a-title text-[20px]">Bless Dev</span></div>
        <nav className="mt-2 space-y-1" aria-label="Sections">
          {(Object.keys(views) as View[]).map((v) => {
            const Icon = views[v].icon;
            return (
              <button key={v} type="button" onClick={() => go(v)} aria-current={view === v ? "page" : undefined}
                className={`flex min-h-[42px] w-full items-center gap-3 rounded-[12px] px-3 text-[14px] font-semibold ${view === v ? "bg-[var(--panel)] text-[var(--panel-ink)]" : "text-muted hover:bg-[var(--soft)] hover:text-fg"}`}>
                <Icon size={17} /><span className="flex-1 text-left">{views[v].title}</span>
                {!!badge[v] && <span className="a-num rounded-full bg-accent px-1.5 text-[11px] text-white">{badge[v]}</span>}
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
          <div className="mx-auto flex h-[60px] max-w-[1040px] items-center gap-2 px-4 lg:px-8">
            <button type="button" onClick={() => go("accueil")} aria-label="Accueil" className="lg:hidden"><Logo size={22} /></button>
            <h1 className="a-title min-w-0 flex-1 truncate pl-1 text-[24px]">{views[view].title}</h1>
            <button type="button" onClick={() => setSheet("search")} aria-label="Rechercher" className="a-icon"><Search size={19} /></button>
            <a href="/" target="_blank" rel="noopener" aria-label="Voir le site" className="a-icon"><ExternalLink size={19} /></a>
          </div>
        </header>

        <main className="mx-auto max-w-[1040px] px-4 pb-[calc(96px+env(safe-area-inset-bottom))] pt-4 lg:px-8 lg:pb-12">
          {panel("accueil", <Overview data={data} reviews={reviews.items} messages={messages.items} versions={history.items} active={view === "accueil"} />)}
          {panel("visiteurs", <VisitorsPanel notify={notify} active={view === "visiteurs"} />)}
          {panel("messages", <MessagesPanel items={messages.items} error={messages.error} reload={messages.reload} patch={(fn) => messages.setItems((l) => l && fn(l))} notify={notify} />)}
          {panel("avis", <ReviewsPanel items={reviews.items} error={reviews.error} reload={reviews.reload} notify={notify} />)}
          {panel("applications", data ? <ProjectsPanel projects={data.projects} sub={view === "applications" ? sub : ""} saving={saving} notify={notify} onDirty={dirtyProjects} save={(next, message) => save("projects", "projects", next, message)} /> : loading)}
          {panel("produits", data ? <ProductsPanel shop={data.shop} sub={view === "produits" ? sub : ""} saving={saving} notify={notify} onDirty={dirtyProducts} save={(next, message) => save("products", "shop", next, message)} /> : loading)}
          {panel("textes", data ? <TextsPanel texts={data.texts} find={find} saving={saving} onDirty={dirtyTexts} save={(next) => save("texts", "texts", next, "Textes enregistrés")} /> : loading)}
          {panel("profil", data ? <ContactsPanel info={data.site} saving={saving} notify={notify} onDirty={dirtyContacts} save={(next) => save("site", "site", next, "Contacts enregistrés")} /> : loading)}
          {panel("historique", <HistoryPanel items={history.items} error={history.error} reload={history.reload} restore={restore} saving={saving} notify={notify} />)}
          {panel("reglages", <SettingsPanel onLogout={logout} />)}
        </main>
      </div>

      {/* Téléphone : menu en bas, à portée du pouce */}
      <nav aria-label="Sections" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] lg:hidden">
        {[...tabs, "plus" as const].map((v) => {
          const Icon = v === "plus" ? LayoutGrid : views[v].icon;
          const on = v === "plus" ? more.includes(view) : view === v;
          return (
            <button key={v} type="button" onClick={() => (v === "plus" ? setSheet("more") : go(v))} aria-current={on ? "page" : undefined}
              className={`relative flex h-[62px] flex-col items-center justify-center gap-1 text-[11px] font-semibold ${on ? "text-fg" : "text-muted"}`}>
              <span className={`grid h-7 w-12 place-items-center rounded-full transition-colors ${on ? "bg-accent/15 text-accent" : ""}`}><Icon size={19} /></span>
              {v === "plus" ? "Plus" : v === "applications" ? "Apps" : views[v].title}
              {v !== "plus" && !!badge[v] && <span className="a-num absolute left-1/2 top-1.5 ml-2 min-w-[17px] rounded-full bg-accent px-1 text-[10px] leading-[17px] text-white">{badge[v]}</span>}
            </button>
          );
        })}
      </nav>

      {sheet === "more" && (
        <Sheet title="Plus" onClose={() => setSheet(null)}>
          <div className="a-card a-list overflow-hidden">
            {more.map((v) => {
              const Icon = views[v].icon;
              return <button key={v} type="button" className="a-row" onClick={() => { go(v); setSheet(null); }}><Icon size={18} /><span className="text-[14px] font-semibold">{views[v].title}</span></button>;
            })}
          </div>
        </Sheet>
      )}
      {sheet === "search" && <SearchSheet data={data} reviews={reviews.items} messages={messages.items} onText={(query) => setFind({ query })} onClose={() => setSheet(null)} />}
      <Toast toast={toast} />
    </div>
  );
}

export function Dashboard() {
  return <div className="adm"><ConfirmProvider><Shell /></ConfirmProvider></div>;
}
