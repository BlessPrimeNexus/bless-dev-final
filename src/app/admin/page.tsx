import type { Metadata } from "next";
import { Dashboard } from "@/components/admin/Dashboard";
import { Login } from "@/components/admin/Login";
import { adminConfigured, isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Tableau de bord", robots: { index: false, follow: false } };

export default async function AdminPage() {
  return (await isAdmin()) ? <Dashboard /> : <Login configured={adminConfigured()} />;
}
