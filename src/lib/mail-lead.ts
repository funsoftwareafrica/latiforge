import { CONTACT_EMAIL } from "@/lib/site";

/* Envoi d'une demande par e-mail via Resend (https://resend.com).
   RESEND_API_KEY : obligatoire, sinon aucun e-mail n'est envoyé.
   LEADS_EMAIL    : destinataire (CONTACT_EMAIL par défaut).
   LEADS_FROM     : expéditeur. Sans domaine vérifié, Resend n'accepte que
   son adresse d'essai, et uniquement vers l'e-mail du compte Resend. */

export type Lead = {
  id: string;
  receivedAt: string;
  type: "contact" | "devis";
  nom: string;
  telephone: string;
  email?: string;
  message: string;
  details?: unknown;
};

export async function envoyerLeadParEmail(lead: Lead): Promise<boolean> {
  const cle = process.env.RESEND_API_KEY;
  if (!cle) {
    console.warn("[api/contact] RESEND_API_KEY absente : e-mail non envoyé.");
    return false;
  }

  /* Texte brut uniquement : rien de ce que saisit le visiteur n'est
     interprété comme du HTML. */
  const texte = [
    `Nom : ${lead.nom}`,
    `Téléphone : ${lead.telephone}`,
    `E-mail : ${lead.email ?? "non renseigné"}`,
    `Reçu le : ${lead.receivedAt}`,
    "",
    lead.message,
    ...(lead.details !== undefined
      ? ["", "Détails :", JSON.stringify(lead.details, null, 2).slice(0, 20000)]
      : []),
  ].join("\n");

  const objet = lead.type === "devis" ? "Demande de devis" : "Message de contact";

  try {
    const reponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cle}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.LEADS_FROM || "Latiforge <onboarding@resend.dev>",
        to: [process.env.LEADS_EMAIL || CONTACT_EMAIL],
        subject: `${objet} : ${lead.nom.replace(/\s+/g, " ")}`,
        text: texte,
        ...(lead.email ? { reply_to: lead.email } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!reponse.ok) {
      console.warn("[api/contact] e-mail refusé par Resend :", reponse.status);
    }
    return reponse.ok;
  } catch (erreur) {
    console.warn("[api/contact] e-mail non envoyé :", erreur);
    return false;
  }
}
