import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CookieBanner } from "@/components/CookieBanner";
import { site } from "@/data/site";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

const description = "Bless Dev (Blessing Lusakumunu) — Software Engineer, Founder & Digital Creator. Applications mobiles, sites web et solutions numériques avec MAYELIA TECHNOLOGIES. Made in DR Congo. Built for the world.";

const shareDescription = "Bless Dev (Blessing Lusakumunu) — Software Engineer, Founder & Digital Creator. Applications mobiles, sites web et solutions numériques avec MAYELIA TECHNOLOGIES.";
const shareImage = { url: "/og.jpg", width: 1200, height: 630, alt: "Bless Dev — Software Engineer, Founder & Digital Creator" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Bless Dev — Software Engineer, Founder & Digital Creator", template: "%s | Bless Dev" },
  description,
  keywords: ["Bless Dev", "Blessing Lusakumunu", "MAYELIA TECHNOLOGIES", "Bless Prime Nexus", "software engineer", "développeur Android", "Next.js", "RD Congo"],
  authors: [{ name: site.owner, url: site.url }],
  creator: site.owner,
  publisher: site.company,
  other: { copyright: "© 2026 " + site.owner + " — Tous droits réservés. Œuvre originale.", rights: "All rights reserved" },
  alternates: { canonical: "/" },
  verification: { google: "E6ksjCyMbMg9iqmxc2iQyDtkyF-z9jcTP61vfNSwNJA" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Bless Dev — Software Engineer, Founder & Digital Creator",
    description: shareDescription,
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bless Dev — Software Engineer, Founder & Digital Creator",
    description: shareDescription,
    images: ["/og.jpg"],
  },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f7f6f3" }, { media: "(prefers-color-scheme: dark)", color: "#0f0f11" }], width: "device-width", initialScale: 1, viewportFit: "cover" };

const themeScript = `try{var t=localStorage.getItem('bd-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", name: site.owner, alternateName: "Bless Dev", jobTitle: "Founder, CEO & Chief Software Engineer", url: site.url, email: site.email, worksFor: { "@type": "Organization", name: site.company }, sameAs: Object.values(site.social) },
    { "@type": "Organization", name: site.company, founder: { "@type": "Person", name: site.owner }, email: site.email },
    { "@type": "WebSite", name: site.name, url: site.url },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body id="top">
        <Providers>
          <Header />
          {children}
          <Footer />
          <WhatsAppFab />
          <CookieBanner />
        </Providers>
      </body>
    </html>
  );
}
