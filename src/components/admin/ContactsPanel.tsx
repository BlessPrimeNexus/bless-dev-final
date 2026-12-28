"use client";
import { useEffect, useState } from "react";
import { defaultSite, type SiteInfo } from "@/lib/content-schema";
import { btn, Field, ImagePicker, input, SaveBar, Thumb, type Notify } from "./ui";

export function ContactsPanel({ info, save, saving, notify, onDirty }: {
  info: SiteInfo; save: (next: SiteInfo) => Promise<SiteInfo | null>; saving: boolean; notify: Notify; onDirty: (d: boolean) => void;
}) {
  const [draft, setDraft] = useState(info);
  const dirty = JSON.stringify(draft) !== JSON.stringify(info);
  useEffect(() => { onDirty(dirty); }, [dirty, onDirty]);

  const text = (key: "name" | "owner" | "entrepreneurial" | "company" | "signature" | "email" | "whatsappDisplay" | "whatsappChannelUrl", label: string, type = "text", hint?: string) => (
    <Field label={label} hint={hint}><input className={input} type={type} value={draft[key]} onChange={(e) => setDraft((d) => ({ ...d, [key]: e.target.value }))} /></Field>
  );
  const social = (key: keyof SiteInfo["social"], label: string) => (
    <Field label={label}><input className={input} type="url" value={draft.social[key]} onChange={(e) => setDraft((d) => ({ ...d, social: { ...d.social, [key]: e.target.value } }))} /></Field>
  );

  return (
    <div>
      <section className="card space-y-5 p-5">
        {text("email", "E-mail", "email")}
        {text("whatsappDisplay", "Numéro WhatsApp", "tel", "Avec l'indicatif du pays.")}
        {text("whatsappChannelUrl", "Chaîne WhatsApp", "url")}
        {social("instagram", "Instagram")}
        {social("facebook", "Facebook")}
        {social("telegram", "Telegram")}
        {social("youtube", "YouTube")}
      </section>
      <section className="card mt-4 space-y-5 p-5">
        <div className="flex items-start gap-4">
          <Thumb src={draft.portrait} alt="Portrait" className="h-[100px] w-[80px] rounded-[8px]" />
          <div className="flex flex-col gap-2">
            <ImagePicker label="Changer la photo" max={1400} notify={notify} onDone={(src) => setDraft((d) => ({ ...d, portrait: src }))} />
            {draft.portrait !== defaultSite.portrait && <button type="button" onClick={() => setDraft((d) => ({ ...d, portrait: defaultSite.portrait }))} className={`${btn} btn-outline !h-10`}>Photo d'origine</button>}
          </div>
        </div>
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
