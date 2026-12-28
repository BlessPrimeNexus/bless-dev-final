"use client";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Loader2, Moon, Sun } from "lucide-react";
import { useApp } from "@/components/Providers";
import { Logo } from "@/components/ui";
import { call } from "./api";

export function Login({ configured }: { configured: boolean }) {
  const { theme, toggleTheme } = useApp();
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await call("/api/admin/login", "POST", { password });
      window.location.reload();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  };

  return (
    <main className="adm flex flex-col lg:items-center lg:justify-center lg:p-10">
      <div className="flex flex-1 flex-col lg:w-full lg:max-w-[420px] lg:flex-none lg:overflow-hidden lg:rounded-[24px] lg:border lg:border-line">
        <div className="relative rounded-b-[28px] bg-[var(--panel)] px-6 pb-10 pt-14 text-[var(--panel-ink)] lg:rounded-none">
          <button type="button" onClick={toggleTheme} aria-label="Changer de thème" className="a-icon absolute right-4 top-4 !text-[var(--panel-ink)] hover:!bg-white/10">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Logo size={34} />
          <h1 className="a-title mt-8 text-[44px]">Tableau de bord</h1>
          <p className="mt-2 text-[14px] text-[var(--panel-muted)]">Espace privé de votre portfolio.</p>
        </div>
        <div className="px-6 py-8">
          {configured ? (
            <form onSubmit={submit} className="space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-semibold">Mot de passe</span>
                <span className="relative block">
                  <input type={visible ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="a-input !pr-12" required />
                  <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Cacher le mot de passe" : "Montrer le mot de passe"} className="a-icon absolute right-1 top-1/2 -translate-y-1/2 !h-10 !w-10 text-muted">
                    {visible ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </span>
              </label>
              <button type="submit" disabled={busy} className="a-btn a-primary w-full">{busy && <Loader2 size={16} className="animate-spin" />}Se connecter</button>
              {error && <p role="alert" className="text-[13px] text-[var(--bad)]">{error}</p>}
            </form>
          ) : (
            <div className="space-y-3 text-[14px] leading-[22px] text-body">
              <p>Il reste une étape pour l'activer :</p>
              <ol className="list-decimal space-y-2 pl-5">
                <li>Ouvrez votre projet sur Vercel, puis <b>Settings</b> et <b>Environment Variables</b>.</li>
                <li>Ajoutez <b className="[overflow-wrap:anywhere]">ADMIN_PASSWORD</b> avec un mot de passe d'au moins 10 caractères.</li>
                <li>Relancez le déploiement (<b>Redeploy</b>), puis revenez ici.</li>
              </ol>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
