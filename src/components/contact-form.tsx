"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from "@/lib/site";

type Statut = "repos" | "envoi" | "succes";

const CHAMP_VIDE = { nom: "", telephone: "", email: "", message: "" };

/**
 * Formulaire de contact v1.4 — POST /api/contact.
 * États loading / succès / erreur, messages de champ en français,
 * bouton WhatsApp alimenté par le whatsappUrl renvoyé par l'API.
 */
export function ContactForm() {
  const [champs, setChamps] = useState(CHAMP_VIDE);
  const [statut, setStatut] = useState<Statut>("repos");
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [messageErreur, setMessageErreur] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  function modifier(champ: keyof typeof CHAMP_VIDE, valeur: string) {
    setChamps((anciens) => ({ ...anciens, [champ]: valeur }));
    // Efface l'erreur du champ dès que l'utilisateur retape
    setErreurs((anciennes) => {
      if (!anciennes[champ]) return anciennes;
      const { [champ]: _, ...reste } = anciennes;
      return reste;
    });
  }

  async function envoyer(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();
    setStatut("envoi");
    setMessageErreur(null);
    try {
      const reponse = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "contact", ...champs }),
      });
      const donnees = (await reponse.json()) as {
        ok: boolean;
        whatsappUrl?: string;
        errors?: Record<string, string>;
        message?: string;
      };

      if (reponse.ok && donnees.ok) {
        setWhatsappUrl(donnees.whatsappUrl ?? null);
        setStatut("succes");
        return;
      }

      setErreurs(donnees.errors ?? {});
      setMessageErreur(
        donnees.message ?? "Une erreur est survenue. Réessayez."
      );
      setStatut("repos");
    } catch {
      setMessageErreur(
        "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez."
      );
      setStatut("repos");
    }
  }

  /* ── Écran de confirmation ─────────────────────────────── */
  if (statut === "succes") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center rounded-2xl border border-primary/40 bg-card p-8 text-center sm:p-10"
      >
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-7" aria-hidden />
        </div>
        <h3 className="mt-5 text-xl font-bold">Message bien reçu</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          Merci, votre message est bien arrivé. Nous revenons vers
          vous sous 24 h ouvrées avec une première réponse.
        </p>
        {whatsappUrl ? (
          <Button asChild className="btn-shine mt-7">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Discuter sur WhatsApp
              <ArrowRight className="size-4" aria-hidden />
            </a>
          </Button>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setChamps(CHAMP_VIDE);
            setStatut("repos");
            setWhatsappUrl(null);
          }}
          className="mt-4 text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  /* ── Formulaire ────────────────────────────────────────── */
  return (
    <form
      onSubmit={envoyer}
      noValidate
      className="rounded-2xl border border-border/70 bg-card p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-nom">Nom complet *</Label>
          <Input
            id="contact-nom"
            name="nom"
            autoComplete="name"
            placeholder="Votre nom"
            value={champs.nom}
            onChange={(e) => modifier("nom", e.target.value)}
            aria-invalid={Boolean(erreurs.nom)}
            aria-describedby={erreurs.nom ? "erreur-contact-nom" : undefined}
            required
          />
          {erreurs.nom ? (
            <p id="erreur-contact-nom" className="text-xs text-destructive">
              {erreurs.nom}
            </p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-telephone">Téléphone (WhatsApp) *</Label>
          <Input
            id="contact-telephone"
            name="telephone"
            type="tel"
            autoComplete="tel"
            placeholder="+227 90 00 00 00"
            value={champs.telephone}
            onChange={(e) => modifier("telephone", e.target.value)}
            aria-invalid={Boolean(erreurs.telephone)}
            aria-describedby={
              erreurs.telephone ? "erreur-contact-telephone" : undefined
            }
            required
          />
          {erreurs.telephone ? (
            <p id="erreur-contact-telephone" className="text-xs text-destructive">
              {erreurs.telephone}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5 space-y-2">
        <Label htmlFor="contact-email">E-mail (facultatif)</Label>
        <Input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="vous@entreprise.ne"
          value={champs.email}
          onChange={(e) => modifier("email", e.target.value)}
          aria-invalid={Boolean(erreurs.email)}
          aria-describedby={erreurs.email ? "erreur-contact-email" : undefined}
        />
        {erreurs.email ? (
          <p id="erreur-contact-email" className="text-xs text-destructive">
            {erreurs.email}
          </p>
        ) : null}
      </div>

      <div className="mt-5 space-y-2">
        <Label htmlFor="contact-message">Votre projet *</Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Décrivez votre besoin en quelques lignes : activité, objectif, délai souhaité…"
          value={champs.message}
          onChange={(e) => modifier("message", e.target.value)}
          aria-invalid={Boolean(erreurs.message)}
          aria-describedby={
            erreurs.message ? "erreur-contact-message" : undefined
          }
          required
        />
        {erreurs.message ? (
          <p id="erreur-contact-message" className="text-xs text-destructive">
            {erreurs.message}
          </p>
        ) : null}
      </div>

      {messageErreur ? (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {messageErreur}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          className="btn-shine w-full sm:w-auto"
          disabled={statut === "envoi"}
        >
          {statut === "envoi" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Envoi en cours…
            </>
          ) : (
            <>
              Envoyer le message
              <ArrowRight className="size-4" aria-hidden />
            </>
          )}
        </Button>
        <p className="flex flex-col gap-1 text-xs text-muted-foreground sm:items-end">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex items-center gap-1.5 transition-colors hover:text-primary"
          >
            <Mail className="size-3.5" aria-hidden />
            {CONTACT_EMAIL}
          </a>
          <span>{CONTACT_PHONE_DISPLAY} · WhatsApp</span>
        </p>
      </div>
    </form>
  );
}
