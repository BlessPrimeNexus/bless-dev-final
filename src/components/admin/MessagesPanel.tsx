"use client";
import { useState } from "react";
import { Archive, ArchiveRestore, Inbox, Mail, MailOpen, MessageCircle, Trash2 } from "lucide-react";
import { call } from "./api";
import { Empty, Loading, plain, SearchInput, Segmented, Sheet, useConfirm, when, type Notify } from "./ui";
import type { Message } from "./types";

export function MessagesPanel({ items, error, reload, patch, notify }: {
  items: Message[] | null; error: string; reload: () => Promise<void>; patch: (fn: (list: Message[]) => Message[]) => void; notify: Notify;
}) {
  const [box, setBox] = useState<"inbox" | "archived">("inbox");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<number | null>(null);
  const confirm = useConfirm();
  if (!items) return <Loading error={error} retry={reload} />;

  const q = plain(query);
  const list = items.filter((m) => m.archived === (box === "archived") && (!q || plain(`${m.name} ${m.contact} ${m.message}`).includes(q)));
  const open = items.find((m) => m.id === openId);
  const unread = items.filter((m) => !m.read && !m.archived).length;

  const update = async (m: Message, change: Partial<Pick<Message, "read" | "archived">>, message?: string) => {
    patch((l) => l.map((x) => (x.id === m.id ? { ...x, ...change } : x)));
    try {
      await call("/api/admin/messages", "PATCH", { id: m.id, ...change });
      if (message) notify(message);
    } catch (e) {
      notify((e as Error).message, true);
      reload();
    }
  };
  const remove = async (m: Message) => {
    if (!(await confirm({ title: "Supprimer le message ?", text: `Le message de ${m.name} sera effacé définitivement.`, action: "Supprimer", danger: true }))) return;
    try {
      await call("/api/admin/messages", "DELETE", { id: m.id });
      patch((l) => l.filter((x) => x.id !== m.id));
      setOpenId(null);
      notify("Message supprimé");
    } catch (e) {
      notify((e as Error).message, true);
    }
  };

  const isMail = open?.contact.includes("@");

  return (
    <div className="mx-auto max-w-[720px] space-y-3">
      <Segmented label="Boîte" value={box} onChange={setBox} options={[["inbox", "Reçus", unread], ["archived", "Archivés"]]} />
      {items.length > 5 && <SearchInput value={query} onChange={setQuery} placeholder="Chercher un message" />}
      {!list.length ? (
        <div className="a-card"><Empty icon={<Inbox size={20} />} title={query ? "Aucun message trouvé" : box === "inbox" ? "Aucun message" : "Aucun message archivé"}>{!query && box === "inbox" && "Les messages envoyés depuis le formulaire de contact de votre site arrivent ici."}</Empty></div>
      ) : (
        <ul className="a-card a-list overflow-hidden">
          {list.map((m) => (
            <li key={m.id}>
              <button type="button" className="a-row !items-start" onClick={() => { setOpenId(m.id); if (!m.read) update(m, { read: true }); }}>
                <span className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${m.read ? "" : "bg-accent"}`} aria-label={m.read ? undefined : "Non lu"} />
                <span className="min-w-0 flex-1">
                  <span className="flex justify-between gap-3"><span className={`truncate text-[14px] ${m.read ? "" : "font-bold"}`}>{m.name}</span><span className="shrink-0 text-[12px] text-muted">{when(m.created_at)}</span></span>
                  <span className="mt-0.5 line-clamp-2 text-[13px] leading-[19px] text-muted">{m.message}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && (
        <Sheet title={open.name} onClose={() => setOpenId(null)}>
          <p className="text-[13px] text-muted [overflow-wrap:anywhere]">{open.contact} · {new Date(open.created_at).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" })}</p>
          <p className="a-card mt-3 whitespace-pre-wrap p-4 text-[15px] leading-[23px] [overflow-wrap:anywhere]">{open.message}</p>
          <a className="a-btn a-primary mt-4 w-full" target="_blank" rel="noopener noreferrer"
            href={isMail ? `mailto:${encodeURIComponent(open.contact).replace("%40", "@")}` : `https://wa.me/${open.contact.replace(/\D/g, "").replace(/^00/, "")}`}>
            {isMail ? <Mail size={17} /> : <MessageCircle size={17} />}{isMail ? "Répondre par e-mail" : "Répondre sur WhatsApp"}
          </a>
          <div className="mt-3 flex gap-2">
            <button type="button" className="a-btn a-ghost flex-1 !px-2" onClick={() => { update(open, { read: false }); setOpenId(null); }}><MailOpen size={16} />Non lu</button>
            <button type="button" className="a-btn a-ghost flex-1 !px-2" onClick={() => { update(open, { archived: !open.archived }, open.archived ? "Message restauré" : "Message archivé"); setOpenId(null); }}>
              {open.archived ? <ArchiveRestore size={16} /> : <Archive size={16} />}{open.archived ? "Restaurer" : "Archiver"}
            </button>
            <button type="button" className="a-btn a-danger !px-3.5" aria-label="Supprimer" onClick={() => remove(open)}><Trash2 size={17} /></button>
          </div>
        </Sheet>
      )}
    </div>
  );
}
