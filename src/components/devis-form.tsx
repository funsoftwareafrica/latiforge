"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Loader2,
  Package,
  ShoppingCart,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

/* ── Données de l'étape 1 ───────────────────────────────── */
const TYPES_PROJET = [
  { valeur: "site-vitrine", label: "Site vitrine", icone: Sparkles },
  { valeur: "e-commerce", label: "E-commerce", icone: ShoppingCart },
  { valeur: "application-metier", label: "Application métier", icone: Code2 },
  { valeur: "autre", label: "Autre projet", icone: Package },
] as const;

const BUDGETS = [
  "Moins de 250 000 FCFA",
  "250 000 à 500 000 FCFA",
  "500 000 à 1 000 000 FCFA",
  "Plus de 1 000 000 FCFA",
] as const;

const ETAPES = ["Projet", "Coordonnées", "Récapitulatif"] as const;

const CHAMPS_CONTACT_VIDE = { nom: "", telephone: "", email: "", message: "" };

type Erreurs = Record<string, string>;

/**
 * Formulaire de devis v1.4 — 3 étapes avec indicateur de progression.
 * Étape 1 : type de projet + budget · Étape 2 : coordonnées + besoin ·
 * Étape 3 : récapitulatif puis POST /api/contact (type "devis").
 */
export function DevisForm() {
  const [etape, setEtape] = useState(0);
  const [typeProjet, setTypeProjet] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [contact, setContact] = useState(CHAMPS_CONTACT_VIDE);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [envoi, setEnvoi] = useState(false);
  const [succes, setSucces] = useState<{ whatsappUrl: string } | null>(null);
  const [erreurEnvoi, setErreurEnvoi] = useState<string | null>(null);

  /* Tunnel réel Fakti → devis : ?org=<entreprise>&source=fakti pré-remplit
     la demande et trace l'origine du lead (aucune donnée inventée). */
  const [origine, setOrigine] = useState<{
    entreprise?: string;
    source?: string;
  }>({});
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const org = (p.get("org") ?? "").trim().slice(0, 80);
      const source = (p.get("source") ?? "").trim().slice(0, 30);
      if (!org && !source) return;
      setOrigine({
        ...(org ? { entreprise: org } : {}),
        ...(source ? { source } : {}),
      });
      if (org) {
        const nomPropre = org.replace(/[<>&"]+/g, "");
        setContact((c) =>
          c.message.trim().length === 0
            ? {
                ...c,
                message: `Bonjour Latiforge, nous sommes ${nomPropre}. Nous utilisons Fakti pour notre facturation et souhaitons un outil métier sur mesure.`,
              }
            : c
        );
      }
    } catch {
      /* ignore */
    }
  }, []);

  function modifierContact(champ: keyof typeof CHAMPS_CONTACT_VIDE, valeur: string) {
    setContact((anciens) => ({ ...anciens, [champ]: valeur }));
    setErreurs((anciennes) => {
      if (!anciennes[champ]) return anciennes;
      const { [champ]: _, ...reste } = anciennes;
      return reste;
    });
  }

  /* ── Validation locale, étape par étape ───────────────── */
  function validerEtape(): boolean {
    const nouvelles: Erreurs = {};
    if (etape === 0) {
      if (!typeProjet) nouvelles.typeProjet = "Choisissez un type de projet.";
      if (!budget) nouvelles.budget = "Choisissez une fourchette de budget.";
    }
    if (etape === 1) {
      if (contact.nom.trim().length < 2)
        nouvelles.nom = "Le nom doit contenir au moins 2 caractères.";
      if ((contact.telephone.match(/\d/g) ?? []).length < 8)
        nouvelles.telephone =
          "Le numéro de téléphone doit contenir au moins 8 chiffres.";
      if (contact.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email))
        nouvelles.email = "Adresse e-mail invalide.";
      if (contact.message.trim().length < 10)
        nouvelles.message =
          "Décrivez votre besoin en quelques lignes (10 caractères minimum).";
    }
    setErreurs(nouvelles);
    return Object.keys(nouvelles).length === 0;
  }

  function suivant() {
    if (!validerEtape()) return;
    setEtape((e) => Math.min(e + 1, ETAPES.length - 1));
  }

  function precedent() {
    setErreurEnvoi(null);
    setEtape((e) => Math.max(e - 1, 0));
  }

  /* ── Envoi final ──────────────────────────────────────── */
  async function envoyer(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();
    if (!validerEtape()) return;
    setEnvoi(true);
    setErreurEnvoi(null);
    try {
      const reponse = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "devis",
          nom: contact.nom,
          telephone: contact.telephone,
          email: contact.email,
          message: contact.message,
          details: {
            typeProjet,
            budget,
            ...(origine.entreprise ? { entreprise: origine.entreprise } : {}),
            ...(origine.source ? { source: origine.source } : {}),
          },
        }),
      });
      const donnees = (await reponse.json()) as {
        ok: boolean;
        whatsappUrl?: string;
        errors?: Erreurs;
        message?: string;
      };
      if (reponse.ok && donnees.ok && donnees.whatsappUrl) {
        setSucces({ whatsappUrl: donnees.whatsappUrl });
        return;
      }
      setErreurs(donnees.errors ?? {});
      setErreurEnvoi(
        donnees.message ?? "Une erreur est survenue. Réessayez."
      );
      if (donnees.errors && Object.keys(donnees.errors).some((c) => c in contact)) {
        setEtape(1);
      }
    } catch {
      setErreurEnvoi(
        "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez."
      );
    } finally {
      setEnvoi(false);
    }
  }

  const typeChoisi = TYPES_PROJET.find((t) => t.valeur === typeProjet);

  /* ── Écran de succès ──────────────────────────────────── */
  if (succes) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center rounded-2xl border border-primary/40 bg-card p-8 text-center sm:p-10"
      >
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-7" aria-hidden />
        </div>
        <h2 className="mt-5 text-xl font-bold">Demande de devis bien reçue</h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          Merci, votre demande est bien arrivée. Nous vous répondons
          sous 48 h ouvrées avec une première proposition : périmètre, délai,
          tarif.
        </p>
        <Button asChild className="btn-shine mt-7">
          <a href={succes.whatsappUrl} target="_blank" rel="noopener noreferrer">
            Discuter sur WhatsApp
            <ArrowRight className="size-4" aria-hidden />
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} noValidate>
      {/* Indicateur de progression */}
      <ol className="mb-10 flex items-center" aria-label="Progression du formulaire">
        {ETAPES.map((label, index) => (
          <li key={label} className={cn("flex items-center", index < ETAPES.length - 1 && "flex-1")}>
            <div className="flex flex-col items-center gap-1.5">
              <span
                aria-current={etape === index ? "step" : undefined}
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border text-sm font-semibold transition-colors",
                  index < etape && "border-primary bg-primary text-primary-foreground",
                  index === etape && "border-primary bg-primary/15 text-primary",
                  index > etape && "border-border bg-card text-muted-foreground"
                )}
              >
                {index < etape ? <Check className="size-4" aria-hidden /> : index + 1}
              </span>
              <span
                className={cn(
                  "text-xs",
                  index === etape
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {label}
              </span>
            </div>
            {index < ETAPES.length - 1 ? (
              <div
                aria-hidden
                className={cn(
                  "mx-3 mb-5 h-px flex-1 sm:mx-4",
                  index < etape ? "bg-primary" : "bg-border"
                )}
              />
            ) : null}
          </li>
        ))}
      </ol>

      {/* ── Étape 1 : projet ─────────────────────────────── */}
      {etape === 0 ? (
        <div>
          <h2 className="text-lg font-bold">Quel type de projet ?</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {TYPES_PROJET.map((type) => (
              <button
                key={type.valeur}
                type="button"
                onClick={() => {
                  setTypeProjet(type.valeur);
                  setErreurs((e) => ({ ...e, typeProjet: "" }));
                }}
                aria-pressed={typeProjet === type.valeur}
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-4 text-left transition-all",
                  typeProjet === type.valeur
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border/70 bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-lg",
                    typeProjet === type.valeur
                      ? "bg-primary/20 text-primary"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  <type.icone className="size-5" aria-hidden />
                </span>
                <span className="font-medium">{type.label}</span>
                <Check
                  className={cn(
                    "ml-auto size-4 shrink-0 text-primary transition-opacity",
                    typeProjet === type.valeur ? "opacity-100" : "opacity-0"
                  )}
                  aria-hidden
                />
              </button>
            ))}
          </div>
          {erreurs.typeProjet ? (
            <p role="alert" className="mt-3 text-xs text-destructive">
              {erreurs.typeProjet}
            </p>
          ) : null}

          <div className="mt-6 space-y-2">
            <Label htmlFor="devis-budget">Budget estimé</Label>
            <Select
              value={budget ?? ""}
              onValueChange={(valeur) => {
                setBudget(valeur);
                setErreurs((e) => ({ ...e, budget: "" }));
              }}
            >
              <SelectTrigger id="devis-budget" className="h-11 w-full">
                <SelectValue placeholder="Sélectionnez une fourchette" />
              </SelectTrigger>
              <SelectContent>
                {BUDGETS.map((b) => (
                  <SelectItem key={b} value={b}>
                    {b}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {erreurs.budget ? (
              <p role="alert" className="text-xs text-destructive">
                {erreurs.budget}
              </p>
            ) : null}
            <p className="text-xs text-muted-foreground">
              Une estimation suffit — le devis final est gratuit et détaillé.
            </p>
          </div>
        </div>
      ) : null}

      {/* ── Étape 2 : coordonnées ────────────────────────── */}
      {etape === 1 ? (
        <div>
          <h2 className="text-lg font-bold">Vos coordonnées et votre besoin</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="devis-nom">Nom complet *</Label>
              <Input
                id="devis-nom"
                autoComplete="name"
                placeholder="Votre nom"
                value={contact.nom}
                onChange={(e) => modifierContact("nom", e.target.value)}
                aria-invalid={Boolean(erreurs.nom)}
                required
              />
              {erreurs.nom ? (
                <p role="alert" className="text-xs text-destructive">
                  {erreurs.nom}
                </p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="devis-telephone">Téléphone (WhatsApp) *</Label>
              <Input
                id="devis-telephone"
                type="tel"
                autoComplete="tel"
                placeholder="+227 90 00 00 00"
                value={contact.telephone}
                onChange={(e) => modifierContact("telephone", e.target.value)}
                aria-invalid={Boolean(erreurs.telephone)}
                required
              />
              {erreurs.telephone ? (
                <p role="alert" className="text-xs text-destructive">
                  {erreurs.telephone}
                </p>
              ) : null}
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <Label htmlFor="devis-email">E-mail (facultatif)</Label>
            <Input
              id="devis-email"
              type="email"
              autoComplete="email"
              placeholder="vous@entreprise.ne"
              value={contact.email}
              onChange={(e) => modifierContact("email", e.target.value)}
              aria-invalid={Boolean(erreurs.email)}
            />
            {erreurs.email ? (
              <p role="alert" className="text-xs text-destructive">
                {erreurs.email}
              </p>
            ) : null}
          </div>
          <div className="mt-4 space-y-2">
            <Label htmlFor="devis-message">Décrivez votre besoin *</Label>
            <Textarea
              id="devis-message"
              rows={5}
              placeholder="Votre activité, ce que vous voulez mettre en ligne ou automatiser, le délai souhaité…"
              value={contact.message}
              onChange={(e) => modifierContact("message", e.target.value)}
              aria-invalid={Boolean(erreurs.message)}
              required
            />
            {erreurs.message ? (
              <p role="alert" className="text-xs text-destructive">
                {erreurs.message}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* ── Étape 3 : récapitulatif ──────────────────────── */}
      {etape === 2 ? (
        <div>
          <h2 className="text-lg font-bold">Vérifiez votre demande</h2>
          <dl className="mt-4 space-y-4 rounded-xl border border-border/70 bg-card p-5 text-sm">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="text-muted-foreground">Type de projet</dt>
              <dd className="font-medium">{typeChoisi?.label}</dd>
            </div>
            <div className="flex flex-col gap-1 border-t border-border/50 pt-4 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="text-muted-foreground">Budget estimé</dt>
              <dd className="font-medium">{budget}</dd>
            </div>
            <div className="flex flex-col gap-1 border-t border-border/50 pt-4 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="text-muted-foreground">Nom</dt>
              <dd className="font-medium">{contact.nom}</dd>
            </div>
            <div className="flex flex-col gap-1 border-t border-border/50 pt-4 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="text-muted-foreground">Téléphone</dt>
              <dd className="font-medium tabular-nums">{contact.telephone}</dd>
            </div>
            {contact.email ? (
              <div className="flex flex-col gap-1 border-t border-border/50 pt-4 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">E-mail</dt>
                <dd className="font-medium">{contact.email}</dd>
              </div>
            ) : null}
            <div className="border-t border-border/50 pt-4">
              <dt className="text-muted-foreground">Besoin</dt>
              <dd className="mt-1.5 leading-relaxed">{contact.message}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-muted-foreground">
            En envoyant ce formulaire, vous acceptez d&apos;être recontacté
            par Latiforge au sujet de votre demande.
          </p>
        </div>
      ) : null}

      {erreurEnvoi ? (
        <p role="alert" className="mt-5 text-sm text-destructive">
          {erreurEnvoi}
        </p>
      ) : null}

      {/* ── Navigation entre étapes ──────────────────────── */}
      <div className="mt-8 flex items-center justify-between gap-4">
        {etape > 0 ? (
          <Button
            key="btn-retour"
            type="button"
            variant="outline"
            onClick={precedent}
            disabled={envoi}
          >
            <ArrowLeft className="size-4" aria-hidden />
            Retour
          </Button>
        ) : (
          <span aria-hidden />
        )}
        {etape < ETAPES.length - 1 ? (
          <Button
            key="btn-continuer"
            type="button"
            onClick={suivant}
            className="btn-shine"
          >
            Continuer
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        ) : (
          <Button
            key="btn-envoyer"
            type="submit"
            className="btn-shine"
            disabled={envoi}
          >
            {envoi ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Envoi en cours…
              </>
            ) : (
              <>
                Envoyer la demande
                <ArrowRight className="size-4" aria-hidden />
              </>
            )}
          </Button>
        )}
      </div>
    </form>
  );
}
