"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./ui";
import { useApp } from "./Providers";

export function Loader() {
  const { t } = useApp();
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("bd-loaded") === "1"; } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) { setShow(false); return; }
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + 4 + Math.random() * 8);
      setPct(Math.round(p));
      if (p >= 100) {
        clearInterval(id);
        try { sessionStorage.setItem("bd-loaded", "1"); } catch {}
        setTimeout(() => setShow(false), 250);
      }
    }, 60);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center gap-3"><Logo size={48} /><span className="text-3xl font-semibold tracking-tight">Bless Dev</span></div>
          <p className="kicker mt-3">{t.loader.tagline}</p>
          <div className="mt-8 h-[2px] w-44 overflow-hidden bg-line"><div className="h-full bg-accent transition-[width] duration-100" style={{ width: `${pct}%` }} /></div>
          <p className="serif-i mt-3 text-muted">{pct}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
