/**
 * Blog Latiforge v1.4 — articles stockés en dur (markdown).
 * Pas de CMS : simple, versionné, rapide. Ajouter un article =
 * ajouter un objet au tableau ci-dessous.
 */

export type Article = {
  slug: string;
  titre: string;
  description: string;
  /** Date ISO (AAAA-MM-JJ) */
  date: string;
  tempsLecture: string;
  /** Contenu markdown */
  contenu: string;
};

export const articles: Article[] = [
  {
    slug: "mentions-obligatoires-facture-uemoa",
    titre:
      "Les 7 mentions obligatoires d'une facture conforme en zone UEMOA",
    description:
      "Identification, numérotation, TVA, conditions de paiement : la liste complète et vérifiable des mentions qu'une facture doit porter dans les 8 pays de l'UEMOA — avec les erreurs qui coûtent le plus cher.",
    date: "2026-01-12",
    tempsLecture: "6 min",
    contenu: `
Une facture n'est pas un simple bout de papier : c'est une pièce comptable et fiscale. Dans les 8 pays de l'UEMOA, une facture incomplète peut vous priver de la déduction de TVA, affaiblir votre position en cas de litige et compliquer un contrôle fiscal. Voici les 7 mentions qui doivent figurer sur chaque facture, avec pour chacune le conseil pratique qui évite les ennuis.

## 1. L'identification complète du vendeur

Votre facture doit clairement identifier votre entreprise : dénomination sociale, forme juridique, adresse du siège, numéro d'immatriculation au registre du commerce (RCCM) et numéro d'identification fiscale (NIF).

**Conseil pratique :** regroupez ces informations dans un bloc d'en-tête unique, réutilisé sur les devis, les factures et les reçus. Un client qui cherche votre NIF pour un remboursement de TVA doit le trouver en dix secondes.

## 2. L'identification de l'acheteur

Même exigence côté client : nom ou raison sociale, adresse, et — pour un client entreprise — son NIF et son RCCM. Cette mention est déterminante : sans elle, votre client ne pourra pas comptabiliser ni déduire la facture.

**Conseil pratique :** tenez un petit fichier clients à jour (nom, NIF, RCCM, adresse, contact). Vous ne le remplirez qu'une fois par client, mais chaque facture suivante sera prête en une minute.

## 3. Un numéro de facture séquentiel

Chaque facture porte un numéro unique, attribué dans l'ordre chronologique, sans trou ni doublon. Une numérotation avec des sauts interroge immédiatement lors d'un contrôle : où sont passées les factures manquantes ?

**Conseil pratique :** adoptez un format lisible du type FAC-2026-0001 et ne réutilisez jamais un numéro, même après une annulation. Une facture annulée se mentionne comme « annulée » ou fait l'objet d'un avoir, mais son numéro reste réservé.

## 4. La date d'émission

La date d'émission situe l'opération dans le bon exercice comptable et dans la bonne période de déclaration de TVA. Elle fait courir les délais de paiement quand la facture n'en fixe pas d'autres.

**Conseil pratique :** ne confondez pas date d'émission et date de livraison. Si les deux diffèrent, indiquez les deux : c'est plus précis et cela protège les deux parties.

## 5. La désignation détaillée des biens ou services

Chaque ligne doit décrire précisément ce qui est vendu : nature, quantité, prix unitaire. Une mention vague du type « prestations diverses » est la première cause de blocage chez les clients comptables — et la porte ouverte aux litiges.

**Conseil pratique :** une ligne par prestation, avec une unité claire (heure, jour, pièce, forfait). Si vous livrez des quantités importantes, précisez aussi les unités (kg, litres, cartons).

## 6. Les montants HT, TVA et TTC avec le taux appliqué

La facture distingue le total hors taxes, la TVA avec son taux, et le total toutes taxes comprises. Si vous vendez à des clients dans plusieurs pays de l'union, attention : les taux diffèrent, de 17 % à 19 % selon le pays (Niger 19 %, Bénin 18 %, Burkina Faso 18 %, Côte d'Ivoire 18 %, Guinée-Bissau 17 %, Mali 18 %, Sénégal 18 %, Togo 18 %).

**Conseil pratique :** si une facture mélange des produits soumis à des taux différents, ventilez la TVA par taux sur des lignes séparées. Un logiciel de facturation paramétré pour la zone fait ce calcul automatiquement — c'est exactement le cas d'usage de Fakti.

## 7. Les conditions de paiement

Date d'échéance, moyens de paiement acceptés (virement, mobile money, espèces, chèque), et le cas échéant les pénalités de retard convenues. Une facture sans échéance est une facture que personne n'a intérêt à payer en premier.

**Conseil pratique :** annoncez toujours une échéance précise (par exemple « paiement à 15 jours ») et un canal de paiement simple. Au Niger comme ailleurs dans la zone, proposer le mobile money dans les conditions de paiement accélère nettement les règlements.

## La synthèse qui fait gagner du temps

| Mention | Point de vigilance |
| --- | --- |
| Vendeur | NIF et RCCM visibles dans l'en-tête |
| Acheteur | NIF du client entreprise obligatoire |
| Numéro | Séquentiel, sans trou, sans réutilisation |
| Date | Bon exercice, bonne période de TVA |
| Désignation | Une ligne détaillée par prestation |
| Montants | HT, TVA par taux, TTC en FCFA |
| Conditions | Échéance claire + canal de paiement |

Imprimez cette liste et contrôlez vos trois dernières factures : vous saurez immédiatement ce qui manque.

## Pour aller plus loin

Une facture conforme, c'est un règlement plus rapide, un client qui peut déduire sa TVA et un contrôle fiscal sans stress. Si vous voulez appliquer tout cela automatiquement — numérotation séquentielle, TVA des 8 pays, conditions de paiement standardisées — la démo de Fakti est en ligne et gratuite : [fakti-app.netlify.app](https://fakti-app.netlify.app). Et si votre besoin dépasse la facturation, l'agence Latiforge forge des outils métier sur mesure : [demandez un devis](/devis).
`,
  },
  {
    slug: "tva-uemoa-taux-par-pays",
    titre: "TVA dans l'UEMOA : les taux par pays (2026)",
    description:
      "Niger 19 %, Guinée-Bissau 17 %, 18 % ailleurs ? Le tableau des taux de TVA de l'UEMOA, les règles de base à connaître et les réglages à prévoir dans votre logiciel de facturation.",
    date: "2026-02-03",
    tempsLecture: "5 min",
    contenu: `
Vous vendez au Niger et facturez un client au Sénégal : quel taux appliquer ? C'est l'une des questions les plus fréquentes chez les PME de la zone. La réponse tient en une phrase : le cadre est commun (directive communautaire de l'UEMOA), mais chaque État fixe son taux standard dans les limites fixées par l'union. Résultat : 8 pays, des taux proches mais pas identiques.

## Les taux standard des 8 pays de l'UEMOA

Voici le tableau des taux de TVA standard en vigueur :

| Pays | Taux standard |
| --- | --- |
| Niger | 19 % |
| Bénin | 18 % |
| Burkina Faso | 18 % |
| Côte d'Ivoire | 18 % |
| Guinée-Bissau | 17 % |
| Mali | 18 % |
| Sénégal | 18 % |
| Togo | 18 % |

Deux observations : le Niger, à 19 %, est le pays au taux le plus élevé de l'union, et la Guinée-Bissau, à 17 %, le plus bas. Tous les autres pays appliquent 18 %. Si vous facturez dans plusieurs pays, ce sont ces différences qui justifient un paramétrage sérieux de votre facturation.

## Les règles de base, en trois points

1. **Le TTC se calcule depuis le HT.** Montant TTC = montant HT + (montant HT × taux de TVA). Une TVA de 19 % sur 100 000 FCFA donne 19 000 FCFA de taxe, donc 119 000 FCFA TTC.
2. **La TVA facturée n'est pas votre argent.** Chaque période, vous reversez au Trésor la différence entre la TVA collectée sur vos ventes et la TVA déductible sur vos achats. D'où l'importance de conserver toutes vos factures d'achat.
3. **Le taux se mentionne sur la facture.** Taux et montant de TVA doivent apparaître distinctement, ligne par ligne ou en total par taux. Une TVA invisible sur la facture est une TVA non déductible pour votre client.

## Les biens et services couramment exonérés

Chaque législation nationale prévoit des exonérations et des taux particuliers, mais on retrouve presque partout dans la zone :

- les produits alimentaires de première nécessité (riz, mil, huiles de base) ;
- les intrants et équipements agricoles ;
- les médicaments et certains services de santé ;
- les services d'éducation ;
- certains transports publics.

La liste exacte change d'un pays à l'autre et évolue avec les lois de finances : avant d'appliquer une exonération, vérifiez le texte en vigueur ou validez avec votre comptable. Et gardez en tête que la TVA n'est pas le seul prélude : certaines activités restent soumises à d'autres taxes locales.

## Le conseil de paramétrage logiciel

Si vous gérez votre facturation avec un tableur ou un outil générique, voici ce qui évite 90 % des erreurs :

- **un taux par défaut par pays**, appliqué automatiquement à la création d'une facture ;
- **la possibilité d'ajuster le taux ligne par ligne** pour les produits exonérés ou à taux réduit ;
- **des montants en FCFA entiers**, sans décimales — le franc CFA ne se subdivise pas en pratique ;
- **l'historique des taux** : si un pays change de taux, vos anciennes factures doivent garder le taux de l'époque ;
- **un total de TVA ventilé par taux** en bas de facture, prêt pour la déclaration.

Ces cinq réglages transforment une facturation approximative en facturation nette — et vos déclarations deviennent une formalité de quelques minutes.

## En résumé

Retenez le réflexe : pays de la vente d'abord, taux ensuite. Un client à Abidjan, un taux de 18 % ; un client à Niamey, 19 % ; un client à Bissau, 17 %. Pour ne plus y penser, testez la démo gratuite de Fakti : les 8 taux UEMOA sont déjà paramétrés, les montants s'affichent en FCFA entiers — [fakti-app.netlify.app](https://fakti-app.netlify.app). Pour un outil métier complet adapté à votre pays, [parlez-nous de votre projet](/devis).
`,
  },
  {
    slug: "relancer-client-impaye-whatsapp",
    titre: "Relancer un client impayé sans perdre la relation",
    description:
      "La méthode J+3 / J+7 / J+15 pour relancer une facture impayée par WhatsApp, deux messages prêts à copier, et le moment exact où passer au ton ferme.",
    date: "2026-02-24",
    tempsLecture: "7 min",
    contenu: `
Un client paye en retard, une fois sur deux sans mauvaise intention : la facture est perdue dans une boîte mail, le comptable est parti, la caisse était vide ce jour-là. La différence entre une PME qui trésorerie saine et une PME étouffée tient souvent à une seule chose : la qualité de ses relances. Voici une méthode simple, testée sur le terrain, avec deux messages WhatsApp prêts à copier.

## Pourquoi WhatsApp change tout

Dans la zone UEMOA, WhatsApp est le canal de travail par excellence : lu en quelques minutes, moins formel qu'un courrier, et surtout traçable — l'historique de la conversation vaut preuve de relance. Une relance par WhatsApp bien rédigée obtient plus de réponses qu'un e-mail au ton administratif.

Un principe avant de commencer : **relancez tôt, relancez doux, montez en intensité**. La plupart des impayés se règlent après la première relance, courtoise.

## La méthode J+3 / J+7 / J+15

### J+3 : la relance discrète

Trois jours après l'échéance, partez du principe que c'est un oubli. Un message court, sans reproche, qui rappelle la facture et propose votre aide. Objectif : une réponse, pas un paiement immédiat.

### J+7 : la relance structurée

Sept jours, on formalise : rappel du montant, de la date d'échéance, envoi de la facture en pièce jointe directement dans la conversation, et demande d'une date de règlement ferme. Vous passez du statut « rappel amical » à « dossier suivi ».

### J+15 : le passage au ferme

Quinze jours et deux relances sans effet : le ton change. Vous évoquez les conséquences prévues (pénalités de retard, suspension des livraisons ou services) et vous fixez un délai précis. Restez respectueux, mais ne laissez plus planer le doute : c'est maintenant que se décide le règlement.

Au-delà de J+30 sans aucune réponse, le dossier change de nature : lettre de mise en demeure, puis recouvrement. Mais dans la pratique, très peu de dossiers atteignent ce stade quand les trois relances sont faites.

## Modèle 1 — la relance J+3 (courtoise)

> Bonjour M. Diallo, j'espère que vous allez bien. La facture FAC-2026-0012 de 350 000 FCFA, échue le 5 février, ne nous est pas encore parvenue. Si elle est déjà réglée, ignorez ce message et merci. Sinon, pourriez-vous nous confirmer la date de règlement ? Belle journée à vous.

Remarquez les trois ingrédients : le nom du contact, le numéro et le montant de la facture, une porte de sortie élégante (« si elle est déjà réglée »). Aucun reproche, mais une question claire qui appelle une réponse.

## Modèle 2 — la relance J+15 (ferme)

> Bonjour M. Diallo. Malgré nos messages du 8 et du 12 février, la facture FAC-2026-0012 de 350 000 FCFA reste impayée à ce jour. Nous vous demandons un règlement sous 72 heures, ou une proposition d'échéancier écrite avant vendredi. À défaut, les pénalités de retard prévues sur la facture s'appliqueront et nous serons contraints de suspendre les livraisons en cours. Nous préférons régler cela simplement — restons en contact aujourd'hui.

Ce message ne menace pas : il annonce. Les faits (dates, montant), la demande (72 heures ou échéancier écrit), la conséquence (pénalités, suspension), et une main tendue à la fin. C'est ce mélange qui fait payer sans casser la relation.

## Cinq règles qui font la différence

1. **Appelez avant d'écrire, pour la première relance.** Un appel de deux minutes désamorce la moitié des impayés ; le message WhatsApp sert ensuite de trace écrite.
2. **Restez factuel : numéro, montant, date.** Jamais de jugement (« vous ne payez jamais ») — le client doit pouvoir payer sans perdre la face.
3. **Proposez toujours une porte de sortie** : échéancier, paiement partiel, paiement par mobile money immédiat. Un client qui peut payer en trois fois paye mieux qu'un client qu'on accule.
4. **Gardez toutes les relances dans la même conversation.** L'historique continu fait autorité ; trois conversations éparpillées ne prouvent rien.
5. **Soyez constant.** La méthode ne fonctionne que si chaque facture suit le même chemin J+3 / J+7 / J+15. Les clients le sentent : chez un fournisseur constant, on paye en premier.

## Automatisez pour ne plus y penser

La relance est un rituel, et un rituel se délègue à un outil. Fakti — notre produit de facturation pour les PME FCFA — suit vos factures, repère les échéances dépassées et prépare vos relances, avec les montants en FCFA et la TVA UEMOA déjà paramétrée. Essayez la démo gratuite : [fakti-app.netlify.app](https://fakti-app.netlify.app). Et si vous voulez un outil métier taillé pour votre organisation, [demandez un devis à Latiforge](/devis).
`,
  },
];

/** Retourne un article par son slug (ou undefined si inconnu) */
export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

/** Formate une date ISO en format long français (ex. 12 janvier 2026) */
export function formaterDate(dateIso: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateIso));
}
