"use client";
import { ArrowUp } from "lucide-react";
import { useApp } from "./Providers";
import { socials } from "./Contact";
import { site } from "@/data/site";
import { Logo } from "./ui";

const links = ["about", "skills", "projects", "mayelia", "services", "contact"] as const;

export function Footer() {
  const { t } = useApp();
  return (
    <footer className="dark-section">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3"><Logo size={36} /><span className="text-2xl font-semibold">BLESS DEV</span></div>
            <p className="mt-4 text-[13px] font-semibold tracking-widest">BLESS PRIME NEXUS</p>
            <p className="mt-1 text-[13px] font-semibold tracking-widest">MAYELIA TECHNOLOGIES</p>
            <p className="kicker mt-6 !text-white/60">{site.slogan}</p>
            <p className="serif-i mt-3 text-lg">{site.signature}</p>
          </div>
          <nav aria-label="Footer"><p className="kicker mb-4 !text-white/50">{t.footer.nav}</p>
            <ul className="space-y-3 text-sm">{links.map((l) => <li key={l}><a href={`/#${l}`} className="text-white/80 hover:text-accent">{t.nav[l]}</a></li>)}</ul>
          </nav>
          <div><p className="kicker mb-4 !text-white/50">{t.footer.follow}</p>
            <ul className="space-y-3 text-sm">{socials.map(({ name, href }) => <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-accent">{name}</a></li>)}</ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.owner} · {site.company}. {t.footer.rights}</p>
          <a href="#top" className="inline-flex items-center gap-2 hover:text-white"><ArrowUp size={14} />{t.footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
