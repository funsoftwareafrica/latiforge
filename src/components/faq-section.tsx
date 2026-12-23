import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* FAQ française par défaut — 10 questions orientées clients
   internationaux (v3.1 : Belgique, France, marchés distants).
   Réponses honnêtes : aucune garantie juridique ou certification
   inventée. La page anglaise passe ses propres questions en props. */
const QUESTIONS_FR = [
  {
    question: "Travaillez-vous avec des clients européens ?",
    reponse:
      "Oui. Nous travaillons à distance et nous sommes disponibles pour des projets en Belgique, en France et ailleurs en Europe. Les échanges se font en français ou en anglais (visio, e-mail, WhatsApp), et le décalage horaire — une à deux heures — facilite les points réguliers.",
  },
  {
    question: "Comment se déroule un projet à distance ?",
    reponse:
      "De la même manière qu'à proximité : un premier échange pour comprendre votre besoin, une proposition écrite, puis un développement découpé en jalons. À chaque jalon, vous testez une version utilisable et validez avant que nous poursuivions. Vous suivez l'avancement en continu, sans surprise à la fin.",
  },
  {
    question: "Comment sont établis les devis ?",
    reponse:
      "Après un premier cadrage, nous envoyons un devis détaillé : périmètre exact, livrables, délai et prix. Le devis est gratuit et sans engagement. S'il évolue en cours de route, c'est avec votre accord — jamais après coup.",
  },
  {
    question: "Quels logiciels développez-vous ?",
    reponse:
      "Des applications web sur mesure, des plateformes SaaS, des logiciels de gestion (facturation, stocks, suivi d'activité), des outils d'automatisation, des tableaux de bord et des solutions de suivi financier. Nos produits Fakti et AntelopePay illustrent ces domaines.",
  },
  {
    question: "Comment fonctionnent les paiements ?",
    reponse:
      "Généralement un acompte au démarrage, puis des échéances alignées sur les jalons validés, par virement bancaire. Les modalités précises (échéancier, devise, facturation) sont écrites dans le devis et documentées à chaque paiement.",
  },
  {
    question: "À qui appartient le code source ?",
    reponse:
      "À vous. À la livraison, le code source complet et documenté vous appartient, dans un dépôt que vous contrôlez. Vos données sont exportables à tout moment : aucun enfermement.",
  },
  {
    question: "Proposez-vous la maintenance ?",
    reponse:
      "Oui. Corrections, mises à jour de sécurité, sauvegardes et évolutions progressives. Nous convenons ensemble du format (forfait ou interventions à la demande), et chaque ajout fait l'objet d'un devis avant réalisation.",
  },
  {
    question: "Comment protégez-vous les données ?",
    reponse:
      "Nous appliquons les bonnes pratiques du métier : communications chiffrées (HTTPS), accès protégés par comptes individuels, mots de passe stockés sous forme chiffrée, sauvegardes régulières et export de vos données. Nous ne revendiquons aucune certification ; si votre activité impose des exigences particulières (données de santé, RGPD), nous en discutons dès le cadrage.",
  },
  {
    question: "Peut-on tester vos produits ?",
    reponse:
      "Oui. Fakti et AntelopePay sont accessibles en ligne en démonstration gratuite, sans inscription. Pour un logiciel métier développé sur mesure, nous organisons une démonstration personnalisée sur demande.",
  },
  {
    question: "Comment démarrer un projet ?",
    reponse:
      "Décrivez-nous votre besoin en quelques lignes — via le formulaire de contact, par e-mail ou sur WhatsApp. Nous convenons d'un premier échange (visio ou appel), puis vous recevez une proposition claire : périmètre, délai, budget. Rien ne vous engage tant que le devis n'est pas validé.",
  },
];

export type FaqQuestion = { question: string; reponse: string };

/**
 * Section FAQ v2.0 — Accordion shadcn, props facultatives pour la
 * version anglaise. Importée par la home FR (avec les questions FR)
 * et par la page /en (questions EN passées en props).
 */
export function FaqSection({
  questions = QUESTIONS_FR,
  titre = "Questions fréquentes",
  sousTitre = "Tout ce que l'on nous demande avant de démarrer un projet. Une question manque ? Écrivez-nous.",
}: {
  questions?: FaqQuestion[];
  titre?: string;
  sousTitre?: string;
}) {
  return (
    <section
      id="faq"
      aria-label={titre}
      className="border-y border-border/60 bg-muted/30"
    >
      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {titre}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{sousTitre}</p>
        </div>

        <Accordion type="single" collapsible className="rounded-2xl border border-border/70 bg-card px-6">
          {questions.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`question-${index}`}
              className="border-border/60 last:border-b-0"
            >
              <AccordionTrigger className="py-5 text-left text-base font-medium hover:no-underline hover:text-primary">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 leading-relaxed text-muted-foreground">
                {item.reponse}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
