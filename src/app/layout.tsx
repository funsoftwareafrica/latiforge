import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@vercel/analytics/react";
import { LocaleLangSync } from "@/components/locale-lang-sync";
import { GITHUB_URL, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Métadonnées par défaut (sous-pages) — source unique : src/lib/site.ts.
   Les homes /fr et /en définissent leurs propres métadonnées SEO. */
const SITE_TITLE = "Latiforge — Logiciels métier et comptables, Niger & Belgique";
const SITE_DESCRIPTION =
  "Latiforge crée des logiciels métier et comptables sur mesure pour les entreprises du Niger et de Belgique, puis du monde entier.";

/* Données structurées pour Google (SEO) — anonymat respecté : email + URL uniquement */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Latiforge",
  url: SITE_URL,
  email: "latiforgedev@gmail.com",
  description: SITE_DESCRIPTION,
  sameAs: [GITHUB_URL],
};

/* Couleur d'interface mobile (barre navigateur) = fond du site.
   Elle est mise à jour dynamiquement par ThemeToggle au basculement. */
export const viewport: Viewport = {
  themeColor: "#130c08",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Latiforge",
    "studio logiciel",
    "développement logiciel sur mesure",
    "plateforme fintech",
    "SaaS de gestion",
    "logiciel métier",
    "application web sur mesure",
    "AntelopePay",
    "logiciel comptable",
    "Niger",
    "Belgique",
    "Next.js",
  ],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Latiforge",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Latiforge — logiciels métier et comptables",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} antialiased bg-background text-foreground`}
      >
        {/* Anti-flash : applique le thème (localStorage ou système) avant
            la première peinture. Le thème sombre est celui par défaut. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('latiforge-theme');var d=t!=='light';document.documentElement.classList.toggle('dark',d);var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute('content',d?'#130c08':'#faf7f1');}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Toaster />
        {/* lang de <html> synchronisé avec la langue effective (/fr, /en) */}
        <LocaleLangSync />
        {/* Statistiques d'audience sans cookie (Vercel Analytics) */}
        <Analytics />
      </body>
    </html>
  );
}
