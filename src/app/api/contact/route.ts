import { NextResponse } from "next/server";
import { getStore } from "@netlify/blobs";
import { put, list, get } from "@vercel/blob";
import { z } from "zod";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, WHATSAPP_NUMBER } from "@/lib/site";
import { envoyerLeadParEmail, type Lead } from "@/lib/mail-lead";

/* Adaptateur de stockage des leads, selon l'hôte :
   - BLOB_READ_WRITE_TOKEN défini → Vercel Blob, accès privé
     (le store de l'équipe est configuré en privé : lecture via get())
   - sinon → Netlify Blobs (auth automatique dans les fonctions Netlify)
   En dernier recours, le lead est loggué (jamais d'échec côté client). */
function moteurStockage(): "vercel" | "netlify" {
  return process.env.BLOB_READ_WRITE_TOKEN ? "vercel" : "netlify";
}

async function ecrireLead(cle: string, lead: Lead): Promise<void> {
  if (moteurStockage() === "vercel") {
    await put(cle, JSON.stringify(lead), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: true,
    });
  } else {
    await getStore({ name: "latiforge", consistency: "strong" }).setJSON(cle, lead);
  }
}

/* ════════════════════════════════════════════════════════════
   API /api/contact — v1.4
   Réception des demandes de contact et des demandes de devis.
   - Validation zod, messages de champ en français (400 si erreur)
   - Persistance réelle : chaque lead est un JSON privé sur
     Netlify Blobs (latiforge/leads/<id>.json), consultable via
     GET /api/contact?key=<ADMIN_KEY>.
   - E-mail à chaque demande via Resend (voir src/lib/mail-lead.ts)
   - Réponse 200 { ok: true, whatsappUrl } si la demande est enregistrée
     ou envoyée, 503 sinon
   ════════════════════════════════════════════════════════════ */

const contactSchema = z.object({
  type: z.enum(["contact", "devis"], {
    message: "Type de demande inconnu.",
  }),
  nom: z
    .string({ message: "Le nom est requis." })
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères."),
  telephone: z
    .string({ message: "Le téléphone est requis." })
    .trim()
    .refine(
      (valeur) => (valeur.match(/\d/g) ?? []).length >= 8,
      "Le numéro de téléphone doit contenir au moins 8 chiffres."
    ),
  email: z
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  message: z
    .string({ message: "Le message est requis." })
    .trim()
    .min(10, "Le message doit contenir au moins 10 caractères."),
  details: z.unknown().optional(),
});

/** Persistance d'un lead : un fichier JSON privé par lead */
async function saveLead(lead: Lead): Promise<boolean> {
  try {
    await ecrireLead(`latiforge/leads/${lead.id}.json`, lead);
    return true;
  } catch (erreur) {
    console.warn("[api/contact] lead non persisté :", erreur);
    return false;
  }
}

/* Limite d'envois par IP (en mémoire, propre à chaque instance) : protège
   le quota d'e-mails contre les envois répétés. */
const LIMITE_ENVOIS = 5;
const FENETRE_MS = 10 * 60 * 1000;
const envois = new Map<string, number[]>();

function limiteDepassee(ip: string): boolean {
  const maintenant = Date.now();
  const recents = (envois.get(ip) ?? []).filter((t) => maintenant - t < FENETRE_MS);
  if (recents.length >= LIMITE_ENVOIS) return true;
  envois.set(ip, [...recents, maintenant]);
  if (envois.size > 1000) envois.clear();
  return false;
}

/* Consultation des leads : GET /api/contact?key=<ADMIN_KEY>
   Réservé au propriétaire — clé définie dans les variables
   d'environnement (ADMIN_KEY). Renvoie les 100 derniers leads. */
export async function GET(requete: Request) {
  const cle = new URL(requete.url).searchParams.get("key") ?? "";
  const attendue = process.env.ADMIN_KEY ?? "";
  if (!attendue || cle !== attendue) {
    return NextResponse.json({ ok: false, message: "Accès refusé." }, { status: 401 });
  }
  try {
    let leads: unknown[] = [];
    if (moteurStockage() === "vercel") {
      /* Vercel Blob : listes par préfixe, lecture authentifiée (accès
         privé). Tri par pathname décroissant : l'id commence par
         Date.now(), donc l'ordre inverse = plus récents d'abord. */
      const listed = await list({ prefix: "latiforge/leads/" });
      const tries = [...listed.blobs].sort((a, b) =>
        b.pathname.localeCompare(a.pathname)
      );
      for (const blob of tries.slice(0, 100)) {
        // Store privé : lecture authentifiée via get()
        const resultat = await get(blob.pathname, { access: "private" });
        if (resultat && resultat.statusCode === 200) {
          const texte = await new Response(resultat.stream).text();
          leads.push(JSON.parse(texte) as unknown);
        }
      }
    } else {
      const magasin = getStore({ name: "latiforge", consistency: "strong" });
      const listed = await magasin.list({ prefix: "latiforge/leads/" });
      /* Tri par clé décroissante : l'id commence par Date.now(),
         donc l'ordre lexicographique inverse = plus récents d'abord. */
      const tries = [...listed.blobs].sort((a, b) => b.key.localeCompare(a.key));
      for (const blob of tries.slice(0, 100)) {
        // Store privé : lecture authentifiée via get()
        const texte = await magasin.get(blob.key);
        if (texte) leads.push(JSON.parse(texte) as unknown);
      }
    }
    return NextResponse.json({
      ok: true,
      count: leads.length,
      leads,
    });
  } catch (erreur) {
    console.error("[api/contact] lecture leads impossible :", erreur);
    return NextResponse.json(
      {
        ok: false,
        message: "Lecture des leads indisponible.",
        debug: erreur instanceof Error ? erreur.message.slice(0, 300) : String(erreur).slice(0, 300),
      },
      { status: 500 }
    );
  }
}

export async function POST(requete: Request) {
  let corps: unknown;
  try {
    corps = await requete.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête invalide : JSON attendu." },
      { status: 400 }
    );
  }

  const resultat = contactSchema.safeParse(corps);
  if (!resultat.success) {
    const erreurs: Record<string, string> = {};
    for (const probleme of resultat.error.issues) {
      const champ = probleme.path[0]?.toString() ?? "formulaire";
      if (!erreurs[champ]) erreurs[champ] = probleme.message;
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Certains champs doivent être corrigés.",
        errors: erreurs,
      },
      { status: 400 }
    );
  }

  const ip = requete.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "inconnue";
  if (limiteDepassee(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message: `Trop d'envois rapprochés. Réessayez dans quelques minutes ou écrivez-nous sur WhatsApp au ${CONTACT_PHONE_DISPLAY}.`,
      },
      { status: 429 }
    );
  }

  const { type, nom, telephone, email, message, details } = resultat.data;

  const lead: Lead = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    receivedAt: new Date().toISOString(),
    type,
    nom,
    telephone,
    ...(email ? { email } : {}),
    message,
    ...(details !== undefined ? { details } : {}),
  };

  /* WhatsApp = canal n°1 au Niger : on renvoie un lien pré-rempli */
  const texte =
    type === "devis"
      ? `Bonjour Latiforge, je suis ${nom}. Je viens de demander un devis depuis votre site.`
      : `Bonjour Latiforge, je suis ${nom}. Je viens de vous laisser un message depuis votre site.`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    texte
  )}`;

  const [enregistre, envoye] = await Promise.all([
    saveLead(lead),
    envoyerLeadParEmail(lead),
  ]);
  if (!enregistre && !envoye) {
    // Dernier recours : la demande reste lisible dans les logs de la fonction.
    console.log("[api/contact] lead reçu (ni enregistré ni envoyé) :", JSON.stringify(lead));
    return NextResponse.json(
      {
        ok: false,
        message: `Votre demande n'a pas pu être transmise. Écrivez-nous sur WhatsApp au ${CONTACT_PHONE_DISPLAY} ou à ${CONTACT_EMAIL}.`,
      },
      { status: 503 }
    );
  }
  return NextResponse.json({ ok: true, whatsappUrl });
}
