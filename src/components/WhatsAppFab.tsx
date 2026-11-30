"use client";
import { MessageCircle } from "lucide-react";
import { useApp } from "./Providers";
import { site } from "@/data/site";

export function WhatsAppFab() {
  const { t } = useApp();
  return (
    <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t.a11y.wa}
      className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition-transform hover:scale-105">
      <MessageCircle size={26} />
    </a>
  );
}
