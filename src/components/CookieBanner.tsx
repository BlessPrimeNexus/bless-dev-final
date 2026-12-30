"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "./Providers";

// Nouvelle clé : la mesure d'audience demande un accord, même à ceux qui avaient déjà fermé l'ancienne bannière.
export const CONSENT_KEY = "bd-consent-v2";
export const CONSENT_EVENT = "bd-consent";

export function resetConsent() {
  try { localStorage.removeItem(CONSENT_KEY); } catch {}
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function CookieBanner() {
  const { t } = useApp();
  const c = t.cookies;
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => {
      try {
        setShow(!localStorage.getItem(CONSENT_KEY));
      } catch {
        setShow(false);
      }
    };
    check();
    window.addEventListener(CONSENT_EVENT, check);
    return () => window.removeEventListener(CONSENT_EVENT, check);
  }, []);

  const answer = (value: "accepted" | "refused") => {
    try { localStorage.setItem(CONSENT_KEY, value); } catch {}
    setShow(false);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  if (!show) return null;

  return (
    <div role="dialog" aria-live="polite" aria-label={c.learn}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-[560px] rounded-[18px] border border-line bg-card p-5 shadow-[0_24px_50px_-20px_rgba(0,0,0,.35)] md:inset-x-auto md:bottom-6 md:left-6 md:mx-0">
      <p className="text-[12px] leading-[18px] text-body">{c.text}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button onClick={() => answer("accepted")} className="btn btn-dark !h-9 !px-4 !text-[10px]">{c.accept}</button>
        <button onClick={() => answer("refused")} className="btn btn-outline !h-9 !px-4 !text-[10px]">{c.refuse}</button>
        <Link href="/confidentialite" className="ml-auto text-[11px] font-semibold underline underline-offset-4 hover:text-fg">{c.learn}<span className="sr-only"> : {c.pageTitle}</span></Link>
      </div>
    </div>
  );
}
