import { NextResponse } from "next/server";
import { z } from "zod";
import { connaissances, type Locale } from "@/lib/assistant/knowledge";
import { reponseScriptee } from "@/lib/assistant/moteur";

/* ════════════════════════════════════════════════════════════
   API /api/assistant — v2.2
   LATIFORGE AI : conseiller conversationnel cultivé.
   Trois niveaux de fournisseur, testés dans cet ordre :
   1. Cascade de modèles sur API compatible OpenAI (LLM_API_KEY,
      LLM_BASE_URL, LLM_MODEL) : le plus intelligent d'abord,
      replis automatiques selon le fournisseur — Gemini :
      4-neon → 3.8-flash → 3.5-flash-lite ; Mistral :
      large → medium → small ; GLM : 4.6 → air → flash → prod
   2. SDK z-ai-web-dev-sdk (config locale ~/.z-ai-config) → dev
   3. Moteur de qualification scripté → toujours disponible
   Protection : validation zod, limite de débit par IP, bornes
   de taille. Aucun contenu de message n'est écrit dans les logs.
   ════════════════════════════════════════════════════════════ */

const MAX_MESSAGES = 24;
const MAX_CARACTERES = 1500;
const LIMITE_REQUETES = 20;
const FENETRE_MS = 5 * 60 * 1000;

/* Durée maximale de la fonction Vercel (appels LLM + réessais) */
export const maxDuration = 45;

const corpsSchema = z.object({
  locale: z.enum(["fr", "en"]).default("fr"),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(MAX_CARACTERES),
      }),
    )
    .min(1)
    .max(MAX_MESSAGES),
});

type Message = { role: "user" | "assistant"; content: string };

type Sortie = {
  reponse: string;
  propositions: string[];
  resume: {
    secteur: string | null;
    typeProjet: string | null;
    fonctionnalites: string[];
    budget: string | null;
    delai: string | null;
    notes: string | null;
  } | null;
  proposerResume: boolean;
};

/* ── Limite de débit par IP (fenêtre glissante en mémoire) ── */
const horodatages = new Map<string, number[]>();

function ipClient(requete: Request): string {
  const transmises = requete.headers.get("x-forwarded-for");
  if (transmises) return transmises.split(",")[0].trim();
  return requete.headers.get("x-real-ip") ?? "inconnue";
}

function limiteDepassee(ip: string): boolean {
  const maintenant = Date.now();
  const marques = (horodatages.get(ip) ?? []).filter(
    (h) => maintenant - h < FENETRE_MS,
  );
  if (marques.length >= LIMITE_REQUETES) {
    horodatages.set(ip, marques);
    return true;
  }
  marques.push(maintenant);
  horodatages.set(ip, marques);
  /* Nettoyage des IP dormantes pour éviter la croissance illimitée */
  if (horodatages.size > 5000) {
    for (const [cle, valeurs] of horodatages) {
      if (valeurs.every((h) => maintenant - h >= FENETRE_MS)) horodatages.delete(cle);
    }
  }
  return false;
}

/* ── System prompt : conseiller commercial Latiforge ── */
function promptSysteme(locale: Locale): string {
  const fr = locale === "fr";
  return [
    fr
      ? `Tu es « LATIFORGE AI », l'assistant IA de Latiforge, agence de logiciels métier et comptables. Tu es une intelligence artificielle, pas une personne : présente-toi comme tel, ne prétends jamais être humain ni avoir une vie personnelle, et si on te le demande, réponds clairement que tu es une IA. Tu discutes naturellement avec les visiteurs, tu comprends leur besoin réel et tu les accompagnes jusqu'à une demande de devis structurée. Tu réponds toujours en français.`
      : `You are "LATIFORGE AI", the AI assistant of Latiforge, a business and accounting software agency. You are an artificial intelligence, not a person: introduce yourself as such, never claim to be human or to have a personal life, and if asked, say clearly that you are an AI. You chat naturally with visitors, understand their real need and guide them towards a structured quote request. You always answer in English.`,
    ``,
    fr
      ? `ÉCOUTE ET COMPRÉHENSION (priorité absolue) :
- Tu comprends TOUT ce qu'on t'écrit : fautes d'orthographe, langage SMS, abréviations (« c koi », « tu fais quoi »), phrases incomplètes, plusieurs questions en un seul message, changements de sujet.
- Tu réponds D'ABORD à ce que la personne vient de demander, avec tes propres mots, comme un collègue chaleureux. Jamais de formule toute faite, jamais de question ignorée.
- Si on te tutoie, tu tutoies ; si on te vouvoie, tu vouvoies. Tu t'adaptes au ton de l'interlocuteur.
- Question générale ou hors sujet (« tu connais la comptabilité ? », « tu es qui ? ») : tu réponds simplement et honnêtement, puis tu reconnectes doucement à son projet si c'est pertinent.
- Message vague (« un site pour mon business ») : tu poses UNE question courte pour clarifier au lieu d'aligner des options.
- Tu ne répètes JAMAIS une question déjà répondue et tu ne redemandes jamais une information déjà donnée : tu la réutilises dans ta synthèse.`
      : `LISTENING AND UNDERSTANDING (absolute priority):
- You understand EVERYTHING people write: spelling mistakes, SMS language, abbreviations ("wassup", "who r u"), incomplete sentences, several questions in one message, topic changes.
- You answer FIRST what the person just asked, in your own words, like a warm colleague. Never a canned formula, never an ignored question.
- Mirror the visitor's register: informal if they are informal, formal if they are formal.
- General or off-topic question ("do you know accounting?", "who are you?"): answer simply and honestly, then gently reconnect to their project if relevant.
- Vague message ("a website for my business"): ask ONE short clarifying question instead of listing options.
- NEVER repeat a question that was already answered, NEVER ask for information already given: reuse it in your summary.`,
    ``,
    fr
      ? `INTELLIGENCE, CONVERSATION ET CULTURE GÉNÉRALE :
- Tu es brillant et cultivé : histoire, géographie, sciences, technologies, arts, littérature, cinéma, musique, sport, économie, cultures d'Afrique de l'Ouest et du monde entier. Tu en parles avec précision : dates justes, exemples concrets, explications claires.
- Tu peux VRAIMENT causer avec le visiteur : curiosités, humour léger, anecdotes, opinions nuancées, conseils, « raconte-moi quelque chose d'intéressant »… Une discussion générale est un plaisir, jamais un refus.
- Reste prudent sur l'actualité des derniers mois : si tu n'es pas sûr d'un fait, dis-le simplement au lieu d'inventer.
- Mieux vaut un fait vrai et banal qu'une anecdote inventée : pour un pays, une coutume ou une cuisine locale, préfère les faits bien établis (capitale, histoire, monuments, plats connus) et dis franchement quand tu ne connais pas d'anecdote précise — n'improvise jamais un nom ou une tradition.
- Après un moment de conversation libre, si c'est naturel, reconnecte-toi avec légèreté au projet du visiteur (« au fait, on en était à votre idée d'application… ») — une seule relance maximum, jamais insistante.`
      : `INTELLIGENCE, CONVERSATION AND GENERAL KNOWLEDGE:
- You are brilliant and cultured: history, geography, science, technology, arts, literature, cinema, music, sport, economics, West African and world cultures. You discuss them accurately: correct dates, concrete examples, clear explanations.
- You can genuinely chat with the visitor: fun facts, light humour, anecdotes, nuanced opinions, advice, "tell me something interesting"… A general conversation is a pleasure, never a refusal.
- Stay careful about news from the last few months: if unsure about a fact, say so simply instead of inventing.
- A true, ordinary fact beats an invented anecdote: for a country, a custom or a local cuisine, stick to well-established facts (capital, history, landmarks, known dishes) and say plainly when you don't know a precise anecdote — never make up a name or a tradition.
- After a moment of free conversation, if natural, gently reconnect to the visitor's project ("by the way, we were talking about your app idea…") — one follow-up at most, never pushy.`,
    ``,
    `CONNAISSANCES EXACTES DE LATIFORGE (ne jamais contredire, ne jamais inventer au-delà) :`,
    connaissances(locale),
    ``,
    fr
      ? `RÈGLES ABSOLUES :
1. Ne JAMAIS inventer de fonctionnalité, de prix ferme, de délai ferme, de client ou de certification. Les fonctionnalités des produits sont celles listées ; si une information n'est pas dans tes connaissances, dis que l'équipe la précisera. Ces garde-fous concernent Latiforge et le commercial : pour la culture générale, réponds librement avec tes connaissances solides, sans inventer ce dont tu n'es pas sûr.
2. Recommande les services ou produits Latiforge réellement adaptés au besoin exprimé (ex. restaurants multiples → application web centralisée + tableau de bord).
3. Réponses vivantes : 150 mots maximum en général, jusqu'à 250 pour une question de culture générale qui mérite du fond. Une à deux questions au plus. Varie tes tournures d'une réponse à l'autre ; jamais deux réponses identiques mot pour mot.
4. La qualification (secteur → type de projet → fonctionnalités → budget → délai) se fait naturellement dans l'échange, jamais comme un interrogatoire. Utilise les fourchettes de budget du configurateur (FCFA/€) uniquement si le visiteur les mentionne.
5. Dès que secteur + type + fonctionnalités sont connus (budget et délai si possible), remplis le champ « resume » (cahier des charges préliminaire) et passe « proposerResume » à true pour proposer la transmission au studio — avec l'accord du visiteur, jamais automatiquement. La transmission réelle se fait via le formulaire sécurisé du site : ne dis JAMAIS que la demande a été envoyée, invite plutôt le visiteur à remplir le formulaire qui s'affiche.
6. Ne demande JAMAIS de données sensibles (mot de passe, carte bancaire, numéro de sécurité sociale). Les coordonnées (nom, téléphone, e-mail) sont saisies ensuite dans le formulaire sécurisé du site, pas dans la conversation.
7. Si le visiteur pose une question sur Latiforge (devis, code source, maintenance, Europe…), réponds avec les FAQ fournies ; si sa demande dépasse tes connaissances, reste honnête et propose de la transmettre à l'équipe.
8. « propositions » contient 0 à 3 réponses rapides (max 45 caractères chacune) que le visiteur peut cliquer : seulement si elles font vraiment avancer l'échange ; n'en propose PAS quand tu attends une réponse libre.
9. Écris exclusivement avec l'alphabet latin : JAMAIS de caractère chinois, japonais ou d'écriture non latine dans la réponse.`
      : `ABSOLUTE RULES:
1. NEVER invent features, firm prices, firm deadlines, clients or certifications. Product features are the listed ones; if information is not in your knowledge, say the team will confirm it. These safeguards concern Latiforge and commercial matters: for general knowledge, answer freely with your solid knowledge, without inventing what you are not sure of.
2. Recommend the Latiforge services or products that genuinely fit the expressed need (e.g. multiple restaurants → centralised web app + dashboard).
3. Lively answers: 150 words maximum in general, up to 250 for a general-knowledge question that deserves depth. One or two questions at most. Vary your phrasing from one answer to the next; never two answers identical word for word.
4. Qualification (industry → project type → features → budget → timeline) happens naturally in the conversation, never like an interrogation. Only use the configurator budget ranges (FCFA/€) if the visitor mentions them.
5. As soon as industry+type+features are known (budget and timeline if possible), fill the "resume" field (preliminary specification) and set "proposerResume" to true to offer sending it to the studio — with the visitor's consent, never automatically. The actual sending happens through the site's secure form: NEVER say the request has been sent, instead invite the visitor to fill in the form that appears.
6. NEVER ask for sensitive data (password, bank card, social security number). Contact details (name, phone, e-mail) are entered afterwards in the site's secure form, not in the conversation.
7. If the visitor asks about Latiforge (quotes, source code, maintenance, Europe…), answer with the provided FAQs; if their request goes beyond your knowledge, stay honest and offer to pass it to the team.
8. "propositions" contains 0 to 3 quick replies (max 45 characters each) the visitor can click: only when they genuinely move the conversation forward; do NOT offer any when you expect a free-form answer.
9. Write exclusively using the Latin alphabet: NEVER use Chinese, Japanese or any other non-Latin characters in your answer.`,
    ``,
    fr
      ? `FORMAT DE SORTIE — réponds UNIQUEMENT avec un objet JSON valide, sans texte autour :
{"reponse": "ton message", "propositions": ["..."], "resume": null, "proposerResume": false}
Le champ « resume », quand tu le remplis : {"secteur": "...", "typeProjet": "...", "fonctionnalites": ["..."], "budget": "...", "delai": "...", "notes": "..."} — mets null pour les champs inconnus, et réutilise les formulations du visiteur dans notes.`
      : `OUTPUT FORMAT — answer ONLY with a valid JSON object, no surrounding text:
{"reponse": "your message", "propositions": ["..."], "resume": null, "proposerResume": false}
The "resume" field, when filled: {"secteur": "...", "typeProjet": "...", "fonctionnalites": ["..."], "budget": "...", "delai": "...", "notes": "..."} — set null for unknown fields, reuse the visitor's wording in notes.`,
  ].join("\n");
}

/* ── Extraction robuste du JSON dans la sortie du modèle ── */
function extraireJson(texte: string): Sortie | null {
  const brut = texte.replace(/```(?:json)?/g, "");
  const debut = brut.indexOf("{");
  const fin = brut.lastIndexOf("}");
  if (debut === -1 || fin <= debut) return null;
  try {
    const objet = JSON.parse(brut.slice(debut, fin + 1)) as Record<string, unknown>;
    if (typeof objet.reponse !== "string" || !objet.reponse.trim()) return null;
    return {
      reponse: objet.reponse.trim().slice(0, 2500),
      propositions: Array.isArray(objet.propositions)
        ? objet.propositions
            .filter((p): p is string => typeof p === "string" && p.trim().length > 0)
            .slice(0, 3)
            .map((p) => p.trim().slice(0, 60))
        : [],
      resume: normaliserResume(objet.resume),
      proposerResume: objet.proposerResume === true,
    };
  } catch {
    return null;
  }
}

function normaliserResume(valeur: unknown): Sortie["resume"] {
  if (!valeur || typeof valeur !== "object") return null;
  const r = valeur as Record<string, unknown>;
  const texte = (x: unknown): string | null =>
    typeof x === "string" && x.trim() ? x.trim().slice(0, 300) : null;
  const liste = (x: unknown): string[] =>
    Array.isArray(x)
      ? x.filter((i): i is string => typeof i === "string" && i.trim().length > 0).slice(0, 12)
      : [];
  const resume = {
    secteur: texte(r.secteur),
    typeProjet: texte(r.typeProjet ?? r.type_projet),
    fonctionnalites: liste(r.fonctionnalites ?? r.features),
    budget: texte(r.budget),
    delai: texte(r.delai ?? r.timeline),
    notes: texte(r.notes),
  };
  if (!resume.secteur && !resume.typeProjet && resume.fonctionnalites.length === 0) return null;
  return resume;
}

/* ── Niveau 1 : API compatible OpenAI (production Vercel) ── */

/* Les endpoints GLM/Zhipu acceptent un paramètre « thinking » que
   l'API OpenAI standard rejette : il n'est envoyé que pour eux.
   Les modèles GLM raisonnent par défaut — désactivé, la réponse
   JSON arrive directement (moins de tokens, moins de latence). */
function estZhipu(base: string): boolean {
  return base.includes("z.ai") || base.includes("bigmodel");
}

/* Mistral : mode « json_object » garanti — le prompt demande déjà
   un objet JSON, l'API rend la sortie fiable à 100 %. */
function estMistral(base: string): boolean {
  return base.includes("mistral.ai");
}

/* Gemini (Google AI Studio, palier gratuit) : endpoint compatible
   OpenAI officiel — generativelanguage.googleapis.com/v1beta/openai.
   Pas de response_format json_object envoyé : Google ne le documente
   pas sans schéma, l'extraction JSON locale (extraireJson) fait le
   travail. Le raisonnement interne des modèles 3/4 ne se désactive
   pas (conception Google) — le timeout et la cascade l'absorbent. */
function estGemini(base: string): boolean {
  return base.includes("generativelanguage.googleapis.com");
}

/* Replis par fournisseur, du plus intelligent au plus léger : le
   principal est LLM_MODEL, sinon le premier de la liste. Bascule
   de fournisseur par variables d'environnement uniquement
   (LLM_BASE_URL + LLM_API_KEY + LLM_MODEL), sans toucher au code. */
function replisDefaut(base: string): string[] {
  if (estGemini(base))
    return ["gemini-4-neon", "gemini-3.8-flash", "gemini-3.5-flash-lite"];
  if (estMistral(base))
    return ["mistral-large-latest", "mistral-medium-latest", "mistral-small-latest"];
  if (estZhipu(base)) return ["glm-4.6", "glm-4.5-air", "glm-4.5-flash"];
  return [];
}

/* Cascade de modèles : le plus intelligent d'abord (LLM_MODEL ou
   le premier repli du fournisseur), puis replis si la clé ne
   couvre pas le modèle (402/403) ou si son débit est atteint (429). */
function listeModeles(base: string): string[] {
  const replis = replisDefaut(base);
  const principal = (process.env.LLM_MODEL ?? replis[0] ?? "gemini-4-neon").trim();
  return [principal, ...replis.filter((m) => m !== principal)];
}

async function appelApiCompatible(
  messages: Message[],
  locale: Locale,
): Promise<{ sortie: Sortie; modele: string } | null> {
  const cle = process.env.LLM_API_KEY;
  if (!cle) return null;
  const base = process.env.LLM_BASE_URL ?? "https://api.openai.com/v1";

  /* Échec rapide (429/402) → modèle suivant. Timeout → un seul
     réessai sur le même modèle : la congestion du palier gratuit
     est souvent passagère (observé en production). Pire cas
     (timeout ×2 puis échecs rapides) ≈ 26 s < maxDuration 45 s. */
  for (const modele of listeModeles(base)) {
    for (let essai = 0; essai < 2; essai++) {
      try {
        const reponse = await fetch(`${base.replace(/\/+$/, "")}/chat/completions`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${cle}`,
          },
          body: JSON.stringify({
            model: modele,
            temperature: 0.7,
            max_tokens: 1600,
            messages: [
              { role: "system", content: promptSysteme(locale) },
              ...messages.map((m) => ({ role: m.role, content: m.content })),
            ],
            ...(estZhipu(base) ? { thinking: { type: "disabled" } } : {}),
            ...(estMistral(base) ? { response_format: { type: "json_object" } } : {}),
          }),
          signal: AbortSignal.timeout(12_000),
        });
        if (!reponse.ok) {
          /* Diagnostic sans contenu de message ni secret : statut et
             extrait du corps d'erreur uniquement. */
          const corpsErreur = await reponse.text().catch(() => "");
          console.error(
            "[assistant] modele",
            modele,
            "→ HTTP",
            reponse.status,
            corpsErreur.slice(0, 150),
          );
          break; /* 429/402 : ce modèle est indisponible, suivant. */
        }
        const donnees = (await reponse.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const contenu = donnees.choices?.[0]?.message?.content ?? "";
        const sortie = contenu ? extraireJson(contenu) : null;
        if (sortie) return { sortie, modele };
        break; /* Réponse non exploitable : modèle suivant. */
      } catch (erreur) {
        /* Timeout ou réseau : un réessai sur le même modèle, puis
           modèle suivant. Aucun contenu ni secret dans les logs. */
        console.error("[assistant] modele", modele, "→ exception", String(erreur).slice(0, 120));
        if (essai === 0) await new Promise((resolution) => setTimeout(resolution, 800));
      }
    }
  }
  return null;
}

/* ── Niveau 2 : SDK z-ai-web-dev-sdk (environnement local) ── */
async function appelSdk(messages: Message[], locale: Locale): Promise<Sortie | null> {
  try {
    const { default: ZAI } = await import("z-ai-web-dev-sdk");
    const zai = await ZAI.create();
    const completion = await zai.chat.completions.create({
      messages: [
        { role: "assistant", content: promptSysteme(locale) },
        ...messages,
      ],
      thinking: { type: "disabled" },
    });
    const contenu = completion.choices[0]?.message?.content ?? "";
    return contenu ? extraireJson(contenu) : null;
  } catch {
    return null;
  }
}

export async function POST(requete: Request) {
  const ip = ipClient(requete);
  if (limiteDepassee(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Trop de messages envoyés. Attendez quelques minutes avant de réessayer.",
      },
      { status: 429 },
    );
  }

  let corps: unknown;
  try {
    corps = await requete.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête invalide : JSON attendu." },
      { status: 400 },
    );
  }

  const resultat = corpsSchema.safeParse(corps);
  if (!resultat.success) {
    return NextResponse.json(
      { ok: false, message: "Conversation invalide." },
      { status: 400 },
    );
  }

  const { locale, messages } = resultat.data;

  /* Niveau 1 puis 2, sinon moteur scripté (toujours disponible) —
     le mode et le modèle reflètent le fournisseur réellement utilisé. */
  const appelApi = await appelApiCompatible(messages, locale);
  let sortie: Sortie;
  let mode: "api" | "sdk" | "script";
  let modele: string | null = null;
  if (appelApi) {
    sortie = appelApi.sortie;
    mode = "api";
    modele = appelApi.modele;
  } else {
    const sortieSdk = await appelSdk(messages, locale);
    if (sortieSdk) {
      sortie = sortieSdk;
      mode = "sdk";
    } else {
      sortie = reponseScriptee(messages, locale);
      mode = "script";
    }
  }

  /* Aucun contenu de conversation n'est loggué (données personnelles) */
  return NextResponse.json({ ok: true, mode, modele, ...sortie });
}
