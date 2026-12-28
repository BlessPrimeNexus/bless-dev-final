"use client";
import { useState, type FormEvent } from "react";
import { Loader2, Moon, Sun } from "lucide-react";
import { useApp } from "@/components/Providers";
import { Logo } from "@/components/ui";
import { call } from "./api";
import { btn, iconButton, input } from "./ui";

export function Login({ configured }: { configured: boolean }) {
  const { theme, toggleTheme } = useApp();
  const [password, setPassword] = useState("");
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
    <main className="grid-bg relative grid min-h-screen place-items-center px-5 py-16">
      <button onClick={toggleTheme} aria-label="Changer de thème" className={`${iconButton} absolute right-5 top-5 bg-card`}>
        {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
      </button>
      <div className="card w-full max-w-[380px] p-8">
        <Logo />
        <h1 className="serif mt-6 text-[32px] leading-[1.1]">Tableau <span className="serif-i">de bord</span></h1>
        {configured ? (
          <form onSubmit={submit} className="mt-7 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold">Mot de passe</span>
              <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} required />
            </label>
            <button type="submit" disabled={busy} className={`${btn} btn-dark w-full disabled:opacity-60`}>
              {busy && <Loader2 size={14} className="animate-spin" />}Se connecter
            </button>
            {error && <p role="alert" className="text-[13px] text-[#c0392b]">{error}</p>}
          </form>
        ) : (
          <div className="mt-6 space-y-3 text-[13px] leading-[21px] text-body">
            <p>Il reste une étape pour l'activer :</p>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Ouvrez votre projet sur Vercel, puis <b>Settings</b> et <b>Environment Variables</b>.</li>
              <li>Ajoutez <b className="[overflow-wrap:anywhere]">ADMIN_PASSWORD</b> avec un mot de passe d'au moins 10 caractères.</li>
              <li>Relancez le déploiement (<b>Redeploy</b>), puis revenez ici.</li>
            </ol>
          </div>
        )}
      </div>
    </main>
  );
}
