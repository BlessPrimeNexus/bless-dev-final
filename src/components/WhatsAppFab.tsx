"use client";
import { MessageCircle } from "lucide-react";
import { useApp } from "./Providers";
import { site } from "@/data/site";

export function WhatsAppFab() {
  const { t } = useApp();
  return (
    <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t.a11y.wa}
      className="wapulse fixed bottom-[25px] right-[25px] z-30 grid h-[54px] w-[54px] place-items-center rounded-full bg-[#25d366] text-white transition-transform hover:scale-105">
      <MessageCircle size={26} strokeWidth={2.2} />
    </a>
  );
}
