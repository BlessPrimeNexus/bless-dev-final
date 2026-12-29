"use client";
import { useEffect, useState } from "react";
import { defaultSite, type SiteInfo } from "@/lib/content-schema";
import { Field, ImagePicker, SaveBar, Thumb, type Notify } from "./ui";

const input = "a-input";

export function ContactsPanel({ info, save, saving, notify, onDirty }: {
  info: SiteInfo; save: (next: SiteInfo) => Promise<SiteInfo | null>; saving: boolean; notify: Notify; onDirty: (d: boolean) => void;
}) {
  const [draft, setDraft] = useState(info);
  const dirty = JSON.stringify(draft) !== JSON.stringify(info);
  useEffect(() => { onDirty(dirty); }, [dirty, onDirty]);
  useEffect(() => { setDraft(info); }, [info]);

  const text = (key: "name" | "owner" | "entrepreneurial" | "company" | "signature" | "email" | "whatsappDisplay" | "whatsappChannelUrl", label: string, type = "text", hint?: string) => (
    <Field label={label} hint={hint}><input className={input} type={type} value={draft[key]} onChange={(e) => setDraft((d) => ({ ...d, [key]: e.target.value }))} /></Field>
  );
  const social = (key: keyof SiteInfo["social"], label: string) => (
    <Field label={label}><input className={input} type="url" value={draft.social[key]} onChange={(e) => setDraft((d) => ({ ...d, social: { ...d.social, [key]: e.target.value } }))} /></Field>
  );

  return (
    <div className="mx-auto max-w-[720px]">
      <h2 className="a-h2 mb-2 px-1">Contacts et réseaux</h2>
      <section className="a-card space-y-5 p-4">
        {text("email", "E-mail", "email")}
        {text("whatsappDisplay", "Numéro WhatsApp", "tel", "Avec l'indicatif du pays.")}
        {text("whatsappChannelUrl", "Chaîne WhatsApp", "url")}
        {social("instagram", "Instagram")}
        {social("facebook", "Facebook")}
        {social("telegram", "Telegram")}
        {social("youtube", "YouTube")}
      </section>
      <h2 className="a-h2 mb-2 mt-6 px-1">Photo et identité</h2>
      <section className="a-card space-y-5 p-4">
        {([["portrait", "Première photo"], ["portrait2", "Deuxième photo"]] as const).map(([key, title]) => (
          <div key={key} className="flex items-start gap-4">
            <Thumb src={draft[key]} alt={title} className="h-[100px] w-[80px] rounded-[12px]" />
            <div className="flex flex-col gap-2">
              <p className="text-[13px] font-semibold">{title}</p>
              <ImagePicker label="Changer la photo" max={1400} notify={notify} onDone={(src) => setDraft((d) => ({ ...d, [key]: src }))} />
              {draft[key] !== defaultSite[key] && <button type="button" onClick={() => setDraft((d) => ({ ...d, [key]: defaultSite[key] }))} className="a-btn a-ghost">Photo d'origine</button>}
            </div>
          </div>
        ))}
        {text("name", "Nom affiché")}
        {text("owner", "Nom complet")}
        {text("entrepreneurial", "Identité entrepreneuriale")}
        {text("company", "Entreprise")}
        {text("signature", "Signature en bas de page")}
      </section>
      <SaveBar show={dirty} saving={saving} onCancel={() => setDraft(info)} onSave={async () => { const saved = await save(draft); if (saved) setDraft(saved); }} />
    </div>
  );
}
