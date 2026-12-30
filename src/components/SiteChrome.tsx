"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";
import { CookieBanner } from "./CookieBanner";
import { Tracker } from "./Tracker";
import { Pause } from "./Pause";

// En-tête, pied de page et bouton WhatsApp du site public : absents du tableau de bord.
export function SiteChrome({ children }: { children: ReactNode }) {
  if (usePathname()?.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      <Header />
      {children}
      <Footer />
      <WhatsAppFab />
      <CookieBanner />
      <Tracker />
      <Pause />
    </>
  );
}
