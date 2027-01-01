import type { MetadataRoute } from "next";

/* Manifeste PWA : Latiforge installable sur mobile (icône, thème navy).
   Icônes : /icon.png 512 est aussi le favicon ; le fond correspond au
   --background du site (oklch(0.14 0.008 270) ≈ #121317). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Latiforge — Logiciels métier et comptables",
    short_name: "Latiforge",
    description:
      "Logiciels métier et comptables sur mesure pour le Niger, la Belgique et le monde.",
    start_url: "/",
    display: "standalone",
    background_color: "#121317",
    theme_color: "#121317",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
