"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ImagePlus, Loader2 } from "lucide-react";
import { uploadImage } from "./api";

export const input = "w-full rounded-md border border-line bg-bg px-3.5 py-3 text-[15px] outline-none transition-colors focus:border-fg";
export const iconButton = "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-fg transition-colors hover:border-fg disabled:opacity-25 disabled:hover:border-line";
export const btn = "btn !justify-center !text-[11px]";

export type Notify = (message: string, error?: boolean) => void;

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[11px] leading-[16px] text-muted">{hint}</span>}
    </label>
  );
}

export function Pills<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: [T, string][]; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="no-scrollbar flex gap-2 overflow-x-auto">
      {options.map(([v, text]) => (
        <button key={v} type="button" role="tab" aria-selected={v === value} onClick={() => onChange(v)}
          className={`h-9 shrink-0 rounded-full border px-4 text-[12px] font-semibold transition-colors ${v === value ? "border-fg bg-fg text-bg" : "border-line text-muted hover:text-fg"}`}>
          {text}
        </button>
      ))}
    </div>
  );
}

/** Barre d'enregistrement : visible seulement quand il y a quelque chose à enregistrer. */
export function SaveBar({ show, saving, onSave, onCancel }: { show: boolean; saving: boolean; onSave: () => void; onCancel: () => void }) {
  if (!show) return null;
  return (
    <div className="sticky bottom-3 z-20 mt-6 flex gap-3 rounded-[14px] border border-line bg-card p-3 shadow-[0_24px_50px_-20px_rgba(0,0,0,.45)]">
      <button type="button" onClick={onCancel} disabled={saving} className={`${btn} btn-outline flex-1`}>Annuler</button>
      <button type="button" onClick={onSave} disabled={saving} className={`${btn} btn-dark flex-[2] disabled:opacity-60`}>
        {saving && <Loader2 size={14} className="animate-spin" />}{saving ? "Enregistrement…" : "Enregistrer"}
      </button>
    </div>
  );
}

export function Toast({ toast }: { toast: { message: string; error?: boolean; id: number } | null }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!toast) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), toast.error ? 6000 : 3000);
    return () => clearTimeout(t);
  }, [toast]);
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-[124px] z-50 flex justify-center px-4">
      {visible && toast && (
        <p className={`rounded-full px-4 py-2.5 text-[12px] font-semibold shadow-[0_18px_40px_-18px_rgba(0,0,0,.6)] ${toast.error ? "bg-[#c0392b] text-white" : "bg-[#131313] text-white"}`}>{toast.message}</p>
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
      <button type="button" disabled={busy} onClick={() => ref.current?.click()} className={`${btn} btn-outline !h-10 disabled:opacity-60`}>
        {busy ? <Loader2 size={14} className="animate-spin" /> : <ImagePlus size={14} />}{busy ? "Envoi…" : label}
      </button>
    </>
  );
}

export function Thumb({ src, alt, className }: { src?: string; alt: string; className: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden border border-line bg-chip ${className}`}>
      {src && <Image src={src} alt={alt} fill sizes="240px" className="object-cover object-top" />}
    </span>
  );
}
