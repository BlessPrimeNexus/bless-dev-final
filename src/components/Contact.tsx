"use client";
import { useState } from "react";
import { ArrowUpRight, Check, Copy, Facebook, Instagram, Mail, MessageCircle, Megaphone, Send, Youtube } from "lucide-react";
import { useApp } from "./Providers";
import { Reveal, Sparkle } from "./ui";
import { ContactForm } from "./ContactForm";

function Row({ Icon, label, children, href }: { Icon: typeof Mail; label: string; children: React.ReactNode; href?: string }) {
  const inner = (
    <>
      <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[13px] bg-chip text-accent"><Icon size={17} strokeWidth={1.7} /></span>
      <span className="min-w-0"><span className="block text-[6.5px] font-semibold uppercase tracking-[0.12em] text-muted">{label}</span><span className="mt-1 block break-all text-[12px] font-medium">{children}</span></span>
    </>
  );
  const box = "d3-tile flex items-center gap-4 rounded-[18px] border border-line bg-card p-3.5 shadow-[0_14px_30px_-24px_rgba(0,0,0,.35)]";
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={`${box} group transition-colors hover:border-accent`}>
      {inner}
      <ArrowUpRight aria-hidden size={16} className="ml-auto shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  ) : (
    <div className={box}>{inner}</div>
  );
}

export function Contact() {
  const { t, site } = useApp();
  const c = t.contact;
  const socials = [
    { name: "Instagram", href: site.social.instagram, Icon: Instagram },
    { name: "Facebook", href: site.social.facebook, Icon: Facebook },
    { name: "Telegram", href: site.social.telegram, Icon: Send },
    { name: "YouTube", href: site.social.youtube, Icon: Youtube },
  ];
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.whatsappChannelUrl); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };
  return (
    <section id="contact" className="relative pb-[72px]">
      <Sparkle className="absolute left-5 top-10" size={14} />
      <div className="mx-auto w-full max-w-[640px] px-5">
        <Reveal>
          <p className="text-[8px] font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--navy)" }}>{c.kicker}</p>
          <h2 className="serif mt-5 text-[27px] leading-[32px]">{c.t1} <span className="serif-i">{c.t2}</span></h2>
          <p className="mt-6 text-[10.5px] leading-[17px] text-muted">{c.text}</p>
        </Reveal>

        <Reveal delay={0.08} soft>
          <div className="mt-10 space-y-6">
            <Row Icon={Mail} label={c.email} href={`mailto:${site.email}`}>{site.email}</Row>
            <Row Icon={MessageCircle} label={c.wa} href={site.whatsapp}>{site.whatsappDisplay}</Row>
            <div className="d3-tile flex items-center gap-4 rounded-[18px] border border-line bg-card p-3.5 shadow-[0_14px_30px_-24px_rgba(0,0,0,.35)]">
              <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[13px] bg-chip text-accent"><Megaphone size={17} strokeWidth={1.7} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-[6.5px] font-semibold uppercase tracking-[0.12em] text-muted">{c.channel}</span>
                <a href={site.whatsappChannelUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block break-all text-[11px] font-medium text-body hover:text-fg">{site.whatsappChannelUrl}</a>
              </span>
              <button onClick={copy} className="btn btn-outline !h-8 !px-3 !text-[9px]">{copied ? <Check size={12} /> : <Copy size={12} />}{copied ? c.copied : c.copy}</button>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-4">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><MessageCircle size={14} />{t.cta.whatsapp}</a>
            <a href={`mailto:${site.email}`} className="btn btn-outline"><Mail size={14} />{t.cta.email}</a>
          </div>
          <ContactForm />
          <p className="label mb-3 mt-10">{c.social}</p>
          <ul className="grid grid-cols-2 gap-3">
            {socials.map(({ name, href, Icon }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="flex h-[42px] items-center gap-2.5 border border-line bg-card px-3.5 text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors hover:border-fg"><Icon size={13} strokeWidth={1.7} />{name}</a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
