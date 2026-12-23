import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* v1.3 : config propre pour déploiement Vercel standard.
     Pas d'output standalone (Vercel gère), type-check actif. */
  reactStrictMode: true,
};

export default nextConfig;
