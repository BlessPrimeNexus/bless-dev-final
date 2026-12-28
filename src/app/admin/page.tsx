import type { Metadata } from "next";
import { Dashboard } from "@/components/admin/Dashboard";
import { Login } from "@/components/admin/Login";
import { adminConfigured, isAdmin } from "@/lib/auth";
import "./admin.css";

export const dynamic = "force-dynamic";
// Le manifeste permet d'ajouter le tableau de bord à l'écran d'accueil du téléphone.
export const metadata: Metadata = { title: "Tableau de bord", manifest: "/admin.webmanifest", robots: { index: false, follow: false } };

export default async function AdminPage() {
  return (await isAdmin()) ? <Dashboard /> : <Login configured={adminConfigured()} />;
}
