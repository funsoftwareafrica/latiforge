import { Button } from "@/components/ui/button";
import { Flame } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center text-foreground">
      <Flame className="size-10 text-primary" aria-hidden />
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-primary">
        Erreur 404
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        Cette page n&apos;existe pas.
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
        Le lien est peut-être incorrect, ou la page a été déplacée.
        Retournez à l&apos;accueil :
      </p>
      <Button asChild className="mt-8">
        <a href="/">Retour à l&apos;accueil</a>
      </Button>
    </div>
  );
}
