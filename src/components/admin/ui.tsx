"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ImagePlus, Loader2, Search, X } from "lucide-react";
import { uploadImage } from "./api";

export type Notify = (message: string, error?: boolean) => void;

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[12px] leading-[17px] text-muted">{hint}</span>}
    </label>
  );
}

export function SearchInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div className="relative">
      <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
      <input type="search" aria-label={placeholder} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className="a-input !pl-10" />
    </div>
  );
}

/** Choix unique sur une ligne (filtres, période, langue). */
export function Segmented<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: [T, string, number?][]; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex rounded-[12px] bg-[var(--soft)] p-1">
      {options.map(([v, text, count]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}
          className={`flex min-h-[36px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-[9px] px-2 text-[13px] font-semibold transition-colors ${v === value ? "bg-card text-fg shadow-sm" : "text-muted hover:text-fg"}`}>
          {text}
          {count !== undefined && count > 0 && <span className="a-num text-[11px] font-medium text-muted">{count}</span>}
        </button>
      ))}
    </div>
  );
}

export function Empty({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--soft)] text-muted">{icon}</span>
      <p className="mt-3 text-[14px] font-semibold">{title}</p>
      {children && <div className="mt-1 max-w-[320px] text-[13px] leading-[19px] text-muted">{children}</div>}
    </div>
  );
}

export function Loading({ error, retry }: { error?: string; retry?: () => void }) {
  if (error) {
    return (
      <div className="a-card p-5">
        <p className="text-[14px]">{error}</p>
        {retry && <button type="button" onClick={retry} className="a-btn a-ghost mt-4">Réessayer</button>}
      </div>
    );
  }
  return (
    <div aria-label="Chargement" className="space-y-3">
      <div className="a-skeleton h-28" /><div className="a-skeleton h-16" /><div className="a-skeleton h-16" />
    </div>
  );
}

/** Panneau qui monte du bas (téléphone) ou s'ouvre au centre (ordinateur). */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && close.current();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", key); };
  }, []);
  return createPortal(
    <div className="adm !fixed inset-0 z-50 flex !min-h-0 items-end justify-center !bg-black/50 sm:items-center sm:p-6" onClick={() => close.current()}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}
        className="a-sheet flex max-h-[88dvh] w-full max-w-[520px] flex-col rounded-t-[24px] bg-bg text-fg sm:rounded-[24px]">
        <div className="flex items-center justify-between gap-3 py-3 pl-5 pr-3">
          <h2 className="a-title text-[22px] [overflow-wrap:anywhere]">{title}</h2>
          <button type="button" onClick={() => close.current()} aria-label="Fermer" className="a-icon"><X size={18} /></button>
        </div>
        <div className="overflow-y-auto px-5 pb-[max(20px,env(safe-area-inset-bottom))]">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

type Question = { title: string; text?: string; action: string; danger?: boolean };
const ConfirmContext = createContext<(q: Question) => Promise<boolean>>(async () => false);
export const useConfirm = () => useContext(ConfirmContext);

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState<(Question & { done: (ok: boolean) => void }) | null>(null);
  const ask = useCallback((q: Question) => new Promise<boolean>((done) => setPending({ ...q, done })), []);
  const answer = (ok: boolean) => { pending?.done(ok); setPending(null); };
  return (
    <ConfirmContext.Provider value={ask}>
      {children}
      {pending && (
        <Sheet title={pending.title} onClose={() => answer(false)}>
          {pending.text && <p className="text-[14px] leading-[21px] text-body">{pending.text}</p>}
          <div className="mt-5 flex gap-3">
            <button type="button" onClick={() => answer(false)} className="a-btn a-ghost flex-1">Annuler</button>
            <button type="button" onClick={() => answer(true)} className={`a-btn flex-[2] ${pending.danger ? "a-danger" : "a-primary"}`}>{pending.action}</button>
          </div>
        </Sheet>
      )}
    </ConfirmContext.Provider>
  );
}

/** Barre d'enregistrement : visible seulement quand il y a quelque chose à enregistrer. */
export function SaveBar({ show, saving, onSave, onCancel }: { show: boolean; saving: boolean; onSave: () => void; onCancel: () => void }) {
  if (!show) return null;
  return (
    <div className="a-sheet sticky bottom-[calc(76px+env(safe-area-inset-bottom))] z-20 mt-5 flex gap-3 rounded-[16px] border border-line bg-card p-2.5 shadow-[0_16px_40px_-16px_rgba(0,0,0,.4)] lg:bottom-5">
      <button type="button" onClick={onCancel} disabled={saving} className="a-btn a-ghost flex-1">Annuler</button>
      <button type="button" onClick={onSave} disabled={saving} className="a-btn a-primary flex-[2]">
        {saving && <Loader2 size={16} className="animate-spin" />}{saving ? "Enregistrement…" : "Enregistrer"}
      </button>
    </div>
  );
}

export function Toast({ toast }: { toast: { message: string; error?: boolean; id: number } | null }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!toast) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), toast.error ? 6000 : 2600);
    return () => clearTimeout(t);
  }, [toast]);
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[calc(78px+env(safe-area-inset-bottom))] z-[60] lg:bottom-6 flex justify-center px-4">
      {visible && toast && (
        <p className={`a-sheet rounded-[12px] px-4 py-3 text-[13px] font-semibold text-white shadow-[0_12px_30px_-14px_rgba(0,0,0,.6)] ${toast.error ? "bg-[#a82f24]" : "bg-[#161e48]"}`}>{toast.message}</p>
      )}
    </div>
  );
}

/** Bouton « choisir une image » : envoie le fichier et rend son adresse. */
export function ImagePicker({ label, max, multiple, onDone, notify }: { label: string; max: number; multiple?: boolean; onDone: (src: string) => void; notify: Notify }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const pick = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    try {
      for (const f of Array.from(files)) onDone(await uploadImage(f, max));
    } catch (e) {
      notify((e as Error).message, true);
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = "";
    }
  };
  return (
    <>
      <input ref={ref} type="file" accept="image/png,image/jpeg,image/webp" multiple={multiple} className="hidden" onChange={(e) => pick(e.target.files)} />
      <button type="button" disabled={busy} onClick={() => ref.current?.click()} className="a-btn a-ghost">
        {busy ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />}{busy ? "Envoi…" : label}
      </button>
    </>
  );
}

export function Thumb({ src, alt, className }: { src?: string; alt: string; className: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden bg-[var(--soft)] ${className}`}>
      {src && <Image src={src} alt={alt} fill sizes="240px" className="object-cover object-top" />}
    </span>
  );
}

export const when = (iso: string) => {
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return "à l'instant";
  if (diff < 3600) return `il y a ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `il y a ${Math.floor(diff / 3600)} h`;
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: diff > 300 * 86400 ? "numeric" : undefined });
};

/** Comparaison sans accents ni majuscules, pour les recherches. */
export const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
