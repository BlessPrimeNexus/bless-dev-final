"use client";
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { useApp } from "./Providers";

const field = "w-full rounded-md border border-line bg-bg px-4 py-3 text-[14px] outline-none transition-colors focus:border-fg";

export function ContactForm() {
  const { t } = useApp();
  const c = t.contact;
  const [form, setForm] = useState({ name: "", contact: "", message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error" | "invalid" | "limit">("idle");
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (res.status === 429) return setStatus("limit");
      if (res.status === 400) return setStatus("invalid");
      if (!res.ok) throw new Error("server");
      setStatus("ok");
      setForm({ name: "", contact: "", message: "", website: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit} className="card mt-10 space-y-5 p-6 md:p-8">
      <h3 className="serif text-[22px] leading-none">{c.formTitle}</h3>
      <label className="block">
        <span className="label mb-2 block">{c.formName}</span>
        <input value={form.name} onChange={set("name")} maxLength={60} autoComplete="name" required className={field} />
      </label>
      <label className="block">
        <span className="label mb-2 block">{c.formContact}</span>
        <input value={form.contact} onChange={set("contact")} maxLength={120} required className={field} />
      </label>
      <label className="block">
        <span className="label mb-2 block">{c.formMessage}</span>
        <textarea value={form.message} onChange={set("message")} maxLength={2000} rows={5} required className={`${field} resize-none`} />
      </label>
      {/* Champ piège : invisible pour les visiteurs. */}
      <input type="text" name="website" value={form.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <button type="submit" disabled={status === "sending"} className="btn btn-dark w-full !justify-center disabled:opacity-60"><Send size={13} />{status === "sending" ? c.formSending : c.formSend}</button>
      <p role="status" className={`text-[12px] leading-[18px] ${status === "error" || status === "limit" || status === "invalid" ? "text-[#c0392b]" : "text-muted"}`}>
        {status === "ok" ? c.formThanks : status === "error" ? c.formError : status === "limit" ? c.formLimit : status === "invalid" ? c.formInvalid : c.formNote}
      </p>
    </form>
  );
}
