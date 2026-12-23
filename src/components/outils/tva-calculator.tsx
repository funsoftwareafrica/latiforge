"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { faktiDemoUrl } from "@/lib/site";

/* Les 8 pays de l'UEMOA et leur taux de TVA standard.
   `code` = code UEMOA partagé avec Fakti (pré-réglage réel de la démo). */
const PAYS = [
  { nom: "Niger", code: "NE", taux: 19 },
  { nom: "Bénin", code: "BJ", taux: 18 },
  { nom: "Burkina Faso", code: "BF", taux: 18 },
  { nom: "Côte d'Ivoire", code: "CI", taux: 18 },
  { nom: "Guinée-Bissau", code: "GW", taux: 17 },
  { nom: "Mali", code: "ML", taux: 18 },
  { nom: "Sénégal", code: "SN", taux: 18 },
  { nom: "Togo", code: "TG", taux: 18 },
] as const;

type Mode = "ht-vers-ttc" | "ttc-vers-ht";

const formatFcfa = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 0,
});

/**
 * Calculateur TVA UEMOA v1.4 — calcul en direct, montants en FCFA
 * entiers (aucune décimale), HT ↔ TTC selon le pays choisi.
 */
export function TvaCalculator() {
  const [montantSaisi, setMontantSaisi] = useState("");
  const [pays, setPays] = useState<string>(PAYS[0].nom);
  const [mode, setMode] = useState<Mode>("ht-vers-ttc");

  const paysChoisi = PAYS.find((p) => p.nom === pays) ?? PAYS[0];
  const taux = paysChoisi.taux;

  const resultat = useMemo(() => {
    const montant = Number(montantSaisi.replace(",", "."));
    if (!Number.isFinite(montant) || montant <= 0) return null;

    if (mode === "ht-vers-ttc") {
      const ht = Math.round(montant);
      const tva = Math.round((ht * taux) / 100);
      return { ht, tva, ttc: ht + tva };
    }
    const ttc = Math.round(montant);
    const ht = Math.round(ttc / (1 + taux / 100));
    return { ht, tva: ttc - ht, ttc };
  }, [montantSaisi, taux, mode]);

  return (
    <Card className="rounded-2xl border border-border/70 bg-card">
      <CardContent className="p-6 sm:p-8">
        {/* Mode de calcul */}
        <Tabs
          value={mode}
          onValueChange={(valeur) => setMode(valeur as Mode)}
          className="w-full"
        >
          <TabsList className="grid h-11 w-full grid-cols-2">
            <TabsTrigger value="ht-vers-ttc">HT vers TTC</TabsTrigger>
            <TabsTrigger value="ttc-vers-ht">TTC vers HT</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="tva-montant">
              Montant {mode === "ht-vers-ttc" ? "hors taxes" : "toutes taxes"} (FCFA)
            </Label>
            <Input
              id="tva-montant"
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              placeholder="Ex. 250 000"
              value={montantSaisi}
              onChange={(e) => setMontantSaisi(e.target.value)}
              className="h-11 text-base"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tva-pays">Pays</Label>
            <Select value={pays} onValueChange={setPays}>
              <SelectTrigger id="tva-pays" className="h-11 w-full text-base">
                <SelectValue placeholder="Choisir un pays" />
              </SelectTrigger>
              <SelectContent>
                {PAYS.map((p) => (
                  <SelectItem key={p.nom} value={p.nom}>
                    {p.nom} — {p.taux} %
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Résultat en direct */}
        <div
          role="status"
          aria-live="polite"
          className="mt-8 rounded-xl border border-primary/30 bg-primary/5 p-5 sm:p-6"
        >
          {resultat ? (
            <dl className="space-y-3 text-sm sm:text-base">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Montant HT</dt>
                <dd className="font-semibold tabular-nums">
                  {formatFcfa.format(resultat.ht)} FCFA
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">
                  TVA ({taux} % · {paysChoisi.nom})
                </dt>
                <dd className="font-semibold tabular-nums text-primary">
                  {formatFcfa.format(resultat.tva)} FCFA
                </dd>
              </div>
              <div
                aria-hidden
                className="h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"
              />
              <div className="flex items-center justify-between gap-4">
                <dt className="font-medium">Montant TTC</dt>
                <dd className="text-lg font-bold tabular-nums sm:text-xl">
                  {formatFcfa.format(resultat.ttc)} FCFA
                </dd>
              </div>
            </dl>
          ) : (
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Calculator className="size-5 shrink-0 text-primary" aria-hidden />
              Saisissez un montant pour voir le calcul en direct.
            </div>
          )}
        </div>

        {/* Encadré pédagogique */}
        <aside className="mt-6 rounded-xl border border-border/70 bg-muted/40 p-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Bon à savoir
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            La TVA est un impôt sur la consommation appliqué dans les 8 pays de
            l&apos;UEMOA. Le taux standard varie d&apos;un pays à
            l&apos;autre — de 17 % (Guinée-Bissau) à 19 % (Niger) — il faut
            donc toujours appliquer le taux du pays où la vente a lieu.
            Certains biens et services (produits de première nécessité,
            équipements agricoles…) bénéficient de taux réduits ou
            d&apos;exonérations selon la législation nationale. Ceci est une
            simulation indicative, pas un conseil fiscal.
          </p>
        </aside>

        {/* CTA */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="btn-shine flex-1">
            <a
              href={faktiDemoUrl(paysChoisi.code)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facturez avec Fakti — TVA {paysChoisi.nom} déjà réglée
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <a href="/devis">Demander un devis Latiforge</a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
