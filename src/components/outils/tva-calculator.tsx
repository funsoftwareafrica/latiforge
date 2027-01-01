"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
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

/* Belgique (taux normal et réduits) et les 8 pays de l'UEMOA. */
const PAYS = [
  { nom: "Niger", taux: 19, devise: "FCFA" },
  { nom: "Belgique — taux normal", taux: 21, devise: "€" },
  { nom: "Belgique — taux intermédiaire", taux: 12, devise: "€" },
  { nom: "Belgique — taux réduit", taux: 6, devise: "€" },
  { nom: "Bénin", taux: 18, devise: "FCFA" },
  { nom: "Burkina Faso", taux: 18, devise: "FCFA" },
  { nom: "Côte d'Ivoire", taux: 18, devise: "FCFA" },
  { nom: "Guinée-Bissau", taux: 17, devise: "FCFA" },
  { nom: "Mali", taux: 18, devise: "FCFA" },
  { nom: "Sénégal", taux: 18, devise: "FCFA" },
  { nom: "Togo", taux: 18, devise: "FCFA" },
] as const;

type Mode = "ht-vers-ttc" | "ttc-vers-ht";

/* FCFA : montants entiers ; euros : au centime. */
function formater(montant: number, devise: "FCFA" | "€") {
  const decimales = devise === "€" ? 2 : 0;
  return `${new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(montant)} ${devise}`;
}

/**
 * Calculateur TVA — calcul en direct, HT ↔ TTC selon le pays choisi.
 */
export function TvaCalculator() {
  const [montantSaisi, setMontantSaisi] = useState("");
  const [pays, setPays] = useState<string>(PAYS[0].nom);
  const [mode, setMode] = useState<Mode>("ht-vers-ttc");

  const paysChoisi = PAYS.find((p) => p.nom === pays) ?? PAYS[0];
  const { taux, devise } = paysChoisi;

  const resultat = useMemo(() => {
    const montant = Number(montantSaisi.replace(",", "."));
    if (!Number.isFinite(montant) || montant <= 0) return null;

    const pas = devise === "€" ? 100 : 1;
    const arrondir = (n: number) => Math.round(n * pas) / pas;
    if (mode === "ht-vers-ttc") {
      const ht = arrondir(montant);
      const tva = arrondir((ht * taux) / 100);
      return { ht, tva, ttc: arrondir(ht + tva) };
    }
    const ttc = arrondir(montant);
    const ht = arrondir(ttc / (1 + taux / 100));
    return { ht, tva: arrondir(ttc - ht), ttc };
  }, [montantSaisi, taux, devise, mode]);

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
              Montant {mode === "ht-vers-ttc" ? "hors taxes" : "toutes taxes"} ({devise})
            </Label>
            <Input
              id="tva-montant"
              type="number"
              inputMode="numeric"
              min={0}
              step={devise === "€" ? 0.01 : 1}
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
                  {formater(resultat.ht, devise)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">
                  TVA ({taux} % · {paysChoisi.nom})
                </dt>
                <dd className="font-semibold tabular-nums text-primary">
                  {formater(resultat.tva, devise)}
                </dd>
              </div>
              <div
                aria-hidden
                className="h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"
              />
              <div className="flex items-center justify-between gap-4">
                <dt className="font-medium">Montant TTC</dt>
                <dd className="text-lg font-bold tabular-nums sm:text-xl">
                  {formater(resultat.ttc, devise)}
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
            Appliquez le taux du pays où la vente est imposable. Au Niger,
            le taux standard est de 19 % ; en Belgique, le taux normal est de
            21 %, avec des taux réduits de 12 % et 6 % pour certains biens et
            services. Ceci est une simulation indicative, pas un conseil
            fiscal.
          </p>
        </aside>

        {/* CTA */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="btn-shine flex-1">
            <a href="/devis">Demander un devis Latiforge</a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
