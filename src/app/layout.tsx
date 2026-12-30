import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SiteChrome } from "@/components/SiteChrome";
import { getContent } from "@/lib/content";
import { shareImage } from "@/lib/share";
import { site } from "@/data/site";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

const description = "Bless Dev (Blessing Lusakumunu) — Software Engineer, Founder & Digital Creator. Applications mobiles, sites web et solutions numériques avec MAYELIA TECHNOLOGIES. Made in DR Congo. Built for the world.";

const shareDescription = "Bless Dev (Blessing Lusakumunu) — Software Engineer, Founder & Digital Creator. Applications mobiles, sites web et solutions numériques avec MAYELIA TECHNOLOGIES.";

// Le contenu modifié dans le tableau de bord est repris tout de suite (et au plus tard après 5 minutes).
export const revalidate = 300;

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
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f8f4e8" }, { media: "(prefers-color-scheme: dark)", color: "#0f0f11" }], width: "device-width", initialScale: 1, viewportFit: "cover" };

const themeScript = `try{var t=localStorage.getItem('bd-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  const info = content.site;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", name: info.owner, alternateName: info.name, jobTitle: "Founder, CEO & Chief Software Engineer", url: info.url, email: info.email, worksFor: { "@type": "Organization", name: info.company }, sameAs: Object.values(info.social) },
      { "@type": "Organization", name: info.company, founder: { "@type": "Person", name: info.owner }, email: info.email },
      { "@type": "WebSite", name: info.name, url: info.url },
    ],
  };
  return (
    <html lang="fr" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Sans JavaScript, les blocs animés restent visibles. */}
        <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important}"}</style></noscript>
        {/* « < » est échappé : un texte saisi ne peut pas fermer la balise script. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body id="top">
        <Providers content={content}>
          <SiteChrome>{children}</SiteChrome>
        </Providers>
      </body>
    </html>
  );
}
