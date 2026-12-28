"use client";
import { Download, ExternalLink, LogOut, Moon, Smartphone, Sun, KeyRound, BarChart3 } from "lucide-react";
import { useApp } from "@/components/Providers";

export function SettingsPanel({ onLogout }: { onLogout: () => void }) {
  const { theme, toggleTheme } = useApp();
  return (
    <div className="mx-auto max-w-[720px] space-y-4">
      <div className="a-card a-list overflow-hidden">
        <button type="button" className="a-row" onClick={toggleTheme}>
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          <span className="flex-1 text-[14px] font-semibold">Thème {theme === "dark" ? "clair" : "sombre"}</span>
        </button>
        <a className="a-row" href="/" target="_blank" rel="noopener"><ExternalLink size={18} /><span className="flex-1 text-[14px] font-semibold">Voir le site</span></a>
        <a className="a-row" href="/api/admin/export" download>
          <Download size={18} />
          <span className="flex-1"><span className="block text-[14px] font-semibold">Télécharger une sauvegarde</span><span className="block text-[12px] text-muted">Contenus, avis, messages et visites</span></span>
        </a>
      </div>
      <div className="a-card a-list overflow-hidden text-[13px] leading-[20px]">
        <p className="a-row !items-start"><Smartphone size={18} className="mt-0.5 shrink-0" /><span><b className="block text-[14px]">Installer sur votre téléphone</b>Dans Chrome, ouvrez le menu ⋮ puis « Ajouter à l'écran d'accueil ».</span></p>
        <p className="a-row !items-start"><KeyRound size={18} className="mt-0.5 shrink-0" /><span><b className="block text-[14px]">Changer le mot de passe</b>Dans Vercel, modifiez ADMIN_PASSWORD puis redéployez. Tous les appareils sont alors déconnectés.</span></p>
        <p className="a-row !items-start"><BarChart3 size={18} className="mt-0.5 shrink-0" /><span><b className="block text-[14px]">Ce que comptent les visites</b>Seulement les visiteurs qui acceptent la bannière, sans adresse IP ni identifiant. Vos visites, connecté, ne comptent pas.</span></p>
      </div>
      <button type="button" onClick={onLogout} className="a-btn a-danger w-full"><LogOut size={17} />Se déconnecter</button>
    </div>
  );
}
