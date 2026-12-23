/**
 * Constantes partagées du site Latiforge (v1.4).
 * Un seul endroit pour modifier email, téléphone, WhatsApp, URLs.
 */

export const SITE_URL = "https://latiforge-pi.vercel.app";
export const CONTACT_EMAIL = "latiforgedev@gmail.com";
/* Coordonnées réelles de l'agence (source : fondateur). Peuvent être
   surchargées dans les variables d'environnement
   (NEXT_PUBLIC_PHONE_DISPLAY, NEXT_PUBLIC_WHATSAPP_NUMBER). */
export const CONTACT_PHONE_DISPLAY =
  process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "+227 91 59 91 00";
/** WhatsApp de l'agence — canal n°1 au Niger */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "22791599100";
export const FAKTI_URL = "https://fakti-eight.vercel.app";
export const ANTELOPEPAY_URL = "https://antelope-pro.vercel.app/";
/* L'app AntelopePay elle-même est la démo publique (pas de route /demo).
   UTM pour suivre le trafic envoyé par le site Latiforge. */
export const ANTELOPEPAY_DEMO_URL =
  "https://antelope-pro.vercel.app/?utm_source=latiforge&utm_medium=site&utm_campaign=demo";
export const GITHUB_URL = "https://github.com/funsoftwareafrica";
/** Profil LinkedIn public du fondateur (section « Le fondateur », footer). */
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/hamadou-ali-abdoul-latif/";

export const MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Demande de contact — projet logiciel"
)}`;

/** Lien WhatsApp avec message pré-rempli (utilisé par les CTA statiques) */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Lien vers la démo Fakti avec suivi du tunnel (UTM) et pays pré-réglé */
export function faktiDemoUrl(paysCode?: string): string {
  const params = new URLSearchParams({
    utm_source: "latiforge",
    utm_medium: "calculateur-tva",
    utm_campaign: "tunnel",
  });
  if (paysCode) params.set("pays", paysCode);
  return `${FAKTI_URL}/demo?${params.toString()}`;
}

export const WHATSAPP_DEFAULT_URL = whatsappUrl(
  "Bonjour Latiforge, je souhaite discuter d'un projet logiciel."
);

/** Lien WhatsApp pré-rempli pour AntelopePay (produit fintech) */
export const ANTELOPEPAY_WHATSAPP_URL = whatsappUrl(
  "Bonjour Latiforge, je souhaite découvrir AntelopePay et discuter de mon cas d'usage."
);

/**
 * Liens de navigation partagés home / sous-pages (version française).
 * Sur la home `homeHref` sert d'ancre ; sur les sous-pages on préfixe
 * par "/fr". La version anglaise a son propre dictionnaire dans la nav.
 */
export const NAV_LINKS = [
  { label: "Services", homeHref: "#services", siteHref: "/fr#services" },
  { label: "Produits", homeHref: "#produits", siteHref: "/fr#produits" },
  { label: "Démos", homeHref: "#labo", siteHref: "/fr#labo" },
  { label: "Configurateur", homeHref: "#configurateur", siteHref: "/fr#configurateur" },
  { label: "FAQ", homeHref: "#faq", siteHref: "/fr#faq" },
  { label: "Contact", homeHref: "#contact", siteHref: "/fr#contact" },
] as const;
