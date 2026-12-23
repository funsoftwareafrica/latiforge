import { redirect } from "next/navigation";

/**
 * Racine du site — jamais rendue : le middleware redirige "/" vers /fr
 * ou /en selon le cookie NEXT_LOCALE / Accept-Language. Cette page ne
 * sert que de filet de sécurité si le middleware est contourné.
 */
export default function RootPage() {
  redirect("/fr");
}
