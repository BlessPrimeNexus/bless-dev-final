import type { Metadata } from "next";
import { PrivacyPage } from "@/components/PrivacyPage";
import { pageShare } from "@/lib/share";
import { dict } from "@/data/i18n";

const description = dict.fr.cookies.text;

export const metadata: Metadata = {
  title: "Confidentialité et cookies",
  description,
  ...pageShare("Confidentialité et cookies | Bless Dev", description, "/confidentialite"),
  robots: { index: true, follow: true },
  alternates: { canonical: "/confidentialite" },
};

export default function Page() {
  return <PrivacyPage />;
}
