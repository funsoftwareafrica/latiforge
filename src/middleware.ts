import { NextRequest, NextResponse } from "next/server";

/**
 * Détection de langue à la racine du site.
 *
 * / → 307 vers /fr ou /en selon :
 *   1. le cookie NEXT_LOCALE (choix explicite de l'utilisateur, conservé 1 an),
 *   2. l'en-tête Accept-Language du navigateur,
 *   3. le français par défaut.
 *
 * Le choix est mémorisé dans le cookie dès la première visite pour éviter
 * toute redirection ultérieure. Les URLs réelles (/fr, /en, /devis, /blog,
 * /outils/tva) ne passent jamais par ici — matcher limité à "/".
 *
 * hreflang : /fr et /en se référencent mutuellement, x-default → /.
 */
export function middleware(request: NextRequest) {
  const cookie = request.cookies.get("NEXT_LOCALE")?.value;

  let locale: "fr" | "en" | undefined =
    cookie === "fr" || cookie === "en" ? cookie : undefined;

  if (!locale) {
    const accept = (request.headers.get("accept-language") ?? "")
      .toLowerCase()
      .split(",")
      .map((tag) => tag.trim().split(";")[0]);
    locale = accept.some((tag) => tag === "en" || tag.startsWith("en-"))
      ? "en"
      : "fr";
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  const response = NextResponse.redirect(url, 307);

  if (!cookie) {
    response.cookies.set("NEXT_LOCALE", locale, {
      path: "/",
      maxAge: 31536000,
      sameSite: "lax",
    });
  }
  return response;
}

export const config = {
  matcher: ["/"],
};
