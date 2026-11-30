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
    <section id="contact" className="relative mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <Sparkle className="absolute left-6 top-16" size={18} />
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="kicker mb-4">{c.kicker}</p>
          <h2 className="serif text-[36px] leading-[1.1] md:text-6xl">{c.title} <span className="serif-i">{c.titleI}</span></h2>
          <p className="mt-6 max-w-md text-[15.5px] leading-[1.8] text-muted">{c.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ink"><MessageCircle size={15} />{c.waBtn}</a>
            <a href={`mailto:${site.email}`} className="btn btn-line"><Mail size={15} />{c.mailBtn}</a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card divide-y divide-line">
            <div className="p-6"><p className="kicker">{c.email}</p><a href={`mailto:${site.email}`} className="mt-2 block break-all text-[17px] font-medium hover:text-accent">{site.email}</a></div>
            <div className="p-6"><p className="kicker">{c.wa}</p><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-2 block text-[17px] font-medium hover:text-accent">+243 822 993 775</a></div>
            <div className="p-6">
              <p className="kicker">{c.channel}</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <code className="break-all text-sm text-muted">{site.whatsappChannelId}</code>
                <button onClick={copy} className="btn btn-line !px-3 !py-2 !text-[10px]">{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? c.copied : c.copy}</button>
              </div>
            </div>
            <div className="p-6">
              <p className="kicker mb-3">{c.social}</p>
              <ul className="flex flex-wrap gap-2">
                {socials.map(({ name, href, Icon }) => (
                  <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="btn btn-line !px-4 !py-3"><Icon size={15} />{name}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
