"use client";
import { useState } from "react";
import { Check, Copy, Facebook, Instagram, Mail, MessageCircle, Send, Youtube } from "lucide-react";
import { useApp } from "./Providers";
import { Reveal, Sparkle } from "./ui";
import { site } from "@/data/site";

export const socials = [
  { name: "Instagram", href: site.social.instagram, Icon: Instagram },
  { name: "Facebook", href: site.social.facebook, Icon: Facebook },
  { name: "Telegram", href: site.social.telegram, Icon: Send },
  { name: "YouTube", href: site.social.youtube, Icon: Youtube },
];

export function Contact() {
  const { t } = useApp();
  const c = t.contact;
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.whatsappChannelId); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
      <Sparkle className="absolute left-4 top-12" size={14} />
      <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-16">
        <Reveal>
          <p className="label">{c.kicker}</p>
          <h2 className="mt-5 text-[34px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[56px]">
            {c.title} <span className="serif-i font-normal tracking-normal">{c.titleI}</span>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-muted">{c.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><MessageCircle size={15} />{t.cta.whatsapp}</a>
            <a href={`mailto:${site.email}`} className="btn btn-outline"><Mail size={15} />{t.cta.email}</a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 space-y-4 lg:mt-0">
            <a href={`mailto:${site.email}`} className="card flex items-center gap-4 p-5 transition-colors hover:border-fg">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-bg"><Mail size={17} /></span>
              <span className="min-w-0"><span className="label block">{c.email}</span><span className="mt-1 block break-all text-[15px] font-medium">{site.email}</span></span>
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-4 p-5 transition-colors hover:border-fg">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-bg"><MessageCircle size={17} /></span>
              <span className="min-w-0"><span className="label block">{c.wa}</span><span className="mt-1 block text-[15px] font-medium">+243 822 993 775</span></span>
            </a>
            <div className="card p-5">
              <p className="label">{c.channel}</p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <code className="break-all text-[12.5px] text-muted">{site.whatsappChannelId}</code>
                <button onClick={copy} className="btn btn-outline !h-9 !px-3 !text-[10px]">{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? c.copied : c.copy}</button>
              </div>
            </div>
            <div className="card p-5">
              <p className="label mb-4">{c.social}</p>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {socials.map(({ name, href, Icon }) => (
                  <li key={name}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="flex h-11 items-center justify-center gap-2 rounded-md border border-line text-[12px] font-medium hover:border-fg">
                      <Icon size={15} />{name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
