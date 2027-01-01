# Latiforge — Site vitrine + assistant IA

> **Forging digital products.** Latiforge conçoit des applications web sur
> mesure pour les PME : facturation, gestion, tableaux de bord.

Site vitrine officiel de la marque Latiforge, avec assistant conversationnel
IA (LATIFORGE AI), devis en ligne, blog et outils. Une stack moderne, un
fournisseur LLM interchangeable par variables d'environnement.

## Stack

- **Next.js 16** (App Router) + **TypeScript** + React 19
- **Tailwind CSS 4** + **shadcn/ui** · icônes **lucide-react**
- Assistant IA multi-fournisseur (GLM / Gemini) via API compatible OpenAI
- Déploiement : **Vercel** (auto-déploiement à chaque push)

## Démarrage développeur

Prérequis : **Node.js 20+** (LTS) et npm. Le lockfile `bun.lock` est fourni ;
avec bun installé, `bun install` / `bun run dev` fonctionnent aussi.

```bash
git clone https://github.com/funsoftwareafrica/latiforge.git
cd latiforge
npm install
cp .env.example .env.local    # puis renseignez LLM_API_KEY
npm run dev                   # → http://localhost:3000
```

Scripts : `npm run dev` · `npm run build` · `npm run start` · `npm run lint`

## Variables d'environnement

Copiez `.env.example` en `.env.local` (jamais commité) et renseignez :

| Variable        | Rôle                          | Preset actuel                                     |
| --------------- | ----------------------------- | ------------------------------------------------- |
| `LLM_API_KEY`   | Clé du fournisseur LLM        | clé Zhipu (console bigmodel.cn ou z.ai)           |
| `LLM_BASE_URL`  | Endpoint compatible OpenAI    | `https://open.bigmodel.cn/api/paas/v4` (z.ai : `https://api.z.ai/api/paas/v4`) |
| `LLM_MODEL`     | Modèle principal              | `glm-4.5-flash` (palier gratuit)                  |

Sans `.env.local`, l'assistant fonctionne quand même en **mode script**
(qualification projet OK, sans conversation IA). Sur Vercel, ces 3 variables
se créent dans Settings → Environment Variables.

**Passer à Gemini** (palier gratuit de Google AI Studio — clé gratuite sur
[aistudio.google.com/apikey](https://aistudio.google.com/apikey)) : changer
uniquement ces 3 variables —
`LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai`,
votre clé Gemini, `LLM_MODEL=gemini-3.6-flash` (ou laissez vide pour que la
cascade démarre au plus brillant disponible : `gemini-4-neon →
3.8-flash → 3.5-flash-lite`). Sans changement de code.

## Demandes de contact et de devis

`POST /api/contact` enregistre chaque demande (Vercel Blob si
`BLOB_READ_WRITE_TOKEN` est défini) et l'envoie par e-mail via
[Resend](https://resend.com). Si les deux échouent, le visiteur est invité à
écrire sur WhatsApp ou par e-mail.

| Variable         | Rôle |
| ---------------- | ---- |
| `RESEND_API_KEY` | Clé Resend, nécessaire pour recevoir les e-mails |
| `LEADS_EMAIL`    | Destinataire (par défaut `CONTACT_EMAIL`). Sans domaine vérifié, ce doit être l'adresse du compte Resend |
| `LEADS_FROM`     | Expéditeur, une fois un domaine vérifié |

## Assistant LATIFORGE AI

`POST /api/assistant` — conseiller conversationnel (projets, devis, discussion
libre, culture générale) qui répond en JSON strict :
`{ mode, modele, reponse, qualification }`.

Trois niveaux testés en cascade :

1. **API compatible OpenAI** (production) — cascade de modèles avec replis
   automatiques selon le fournisseur déduit de `LLM_BASE_URL` :
   GLM `glm-4.6 → air → flash` · Gemini `4-neon → 3.8-flash →
   3.5-flash-lite` · Mistral `large → medium → small` (mode JSON garanti
   sur Mistral). Timeout 12 s, réessai unique, repli sur échec 429/402.
2. **SDK local** (`z-ai-web-dev-sdk`, développement sans variables d'env).
3. **Mode script** — qualification sans IA, toujours disponible.

Limite de débit par IP (dans la route `/api/assistant`) ; les logs Vercel
(`[assistant] modele …`) montrent statut HTTP et modèle sans jamais
afficher de contenu ni de secret.

## VS Code

Ouvrez le dossier du dépôt : les extensions recommandées sont proposées
automatiquement (`.vscode/extensions.json` — ESLint, Tailwind CSS
IntelliSense). ESLint corrige à la sauvegarde et VS Code utilise le
TypeScript du workspace (`.vscode/settings.json`).

## Déployer sur Vercel

1. vercel.com → **Add New → Project** → importer `funsoftwareafrica/latiforge`
2. Ajouter les 3 variables `LLM_*` (valeurs du preset actuel, voir ci-dessus)
3. **Deploy** — chaque push sur `main` redéploie automatiquement

## Personnaliser

| Quoi                 | Où                                                            |
| -------------------- | ------------------------------------------------------------- |
| Textes des sections  | `src/app/page.tsx` (constantes en haut de chaque section)     |
| Email de contact     | `CONTACT_EMAIL` dans `src/app/page.tsx`                       |
| URL du site (SEO)    | `SITE_URL` dans `src/app/layout.tsx` et `src/app/sitemap.ts`  |
| Palette de couleurs  | `src/app/globals.css` (thème « Braise »)                      |
| Logo complet (hero)  | `public/lockup.png`                                           |
| Emblème (navbar/ico) | `public/emblem.png`                                           |
| Carte de partage     | `public/og-image.png` (1200×630, WhatsApp/LinkedIn/X)         |

## Structure

```
src/app/
├── layout.tsx       → SEO global, JSON-LD, carte de partage, Analytics
├── page.tsx         → Home (sections Navbar → Footer)
├── fr/ · en/        → Pages par langue (language-switcher)
├── devis/           → Devis en ligne (formulaire multi-étapes)
├── outils/tva/      → Calculatrice TVA UEMOA (8 pays, FCFA)
├── blog/            → Articles markdown SSG (+ [slug], 404 propre)
├── api/assistant/   → Assistant IA (cascade multi-fournisseur)
├── api/contact/     → Contact (validation zod, WhatsApp pré-rempli)
├── api/             → Santé (numéro de version)
├── sitemap.ts       → Sitemap (SEO)
├── not-found.tsx    → 404 brandée
└── globals.css      → Thème « Braise » (étincelles, spotlight, shimmer)

src/components/       → latiforge-ai (assistant), project-configurator,
                        devis-form, contact-form, blog/, site-nav,
                        site-footer, interactive-lab, theme-toggle,
                        mobile-menu, ui/ (shadcn/ui)
src/lib/              → site.ts (constantes), blog.ts, assistant/
src/proxy.ts         → Redirection de / vers /fr ou /en
data/                 → leads.json (stockage best-effort)
public/               → lockup.png, emblem.png, og-image.png, icônes
```

## Analytics

`@vercel/analytics` est intégré (gratuit, sans cookie, anonyme). Le tableau
de bord s'active automatiquement sur Vercel → onglet **Analytics** après le
déploiement. Aucune donnée personnelle n'est collectée.

---

© 2026 Latiforge — Forged in silence

## Changelog

### v4.9 — support Gemini
- Preset Gemini (Google AI Studio, palier gratuit) dans `.env.example`,
  cascade `gemini-4-neon → 3.8-flash → 3.5-flash-lite`
- Endpoint compatible OpenAI officiel de Google, robuste aux slashes
  finaux ; pas de `response_format` pour Gemini (non documenté sans
  schéma — l'extraction JSON locale fait le travail)
- README mis à jour (bascule Gemini en 3 variables, gratuit)

### v4.8 — prêt pour VS Code
- README développeur complet : variables d'environnement, assistant,
  structure à jour, déploiement Vercel
- `.env.example` (presets Zhipu gratuit / Mistral) + exception `.gitignore`
- `.vscode/` : extensions recommandées, ESLint à la sauvegarde, TypeScript
  du workspace

### v4.7 — assistant multi-fournisseur
- Cascade selon l'endpoint : GLM `4.6 → air → flash` ; Mistral
  `large → medium → small` avec `response_format: json_object`
- Modèle par défaut déduit de `LLM_BASE_URL`, bascule par variables d'env
  uniquement
- `bun.lock` resynchronisé (`remark-gfm`, blobs installés)

### v4.6 — LATIFORGE AI cultivé
- Cascade GLM + champ `modele` dans la réponse, prompt culture générale
  (histoire, sciences, arts, cultures africaines et mondiales, humour),
  250 mots pour le fond culturel, température 0.7, accueil qui invite à
  discuter
- Garde anti-hallucination culturelle (v4.6c), réessai unique sur timeout
  et repli sur échec 429/402 (v4.6d), diagnostics de logs sans contenu ni
  secret (v4.6b)

### v1.4 (14/11/2026) — contact, devis, outils, blog
- API `POST /api/contact` : validation zod (messages en français), stockage
  best-effort dans `data/leads.json` (FS Vercel en lecture seule → try/catch),
  réponse `{ ok: true, whatsappUrl }` avec lien WhatsApp pré-rempli
  (canal n°1 au Niger, +227 90 00 00 00)
- Formulaire de contact fonctionnel sur la home (états loading / succès /
  erreur, confirmation + bouton « Discuter sur WhatsApp »)
- Page **Devis en ligne** `/devis` : formulaire multi-étapes (type de projet →
  coordonnées → récapitulatif) avec indicateur de progression, validation par
  étape, réponse annoncée sous 48 h ouvrées
- Outil **Calculatrice TVA UEMOA** `/outils/tva` : HT ↔ TTC, taux exacts des
  8 pays (Niger 19 % … Guinée-Bissau 17 %), montants en FCFA entiers,
  encadré pédagogique, CTA Fakti + devis
- **Blog** `/blog` + `/blog/[slug]` : 3 articles complets en markdown
  (mentions obligatoires des factures UEMOA, taux de TVA par pays,
  relances d'impayés WhatsApp), rendu react-markdown stylé, SSG +
  `generateMetadata` + 404 propre
- Section **Réalisations** : 2 études de cas réelles (Fakti « Produit »,
  Latiforge « Interne ») avec points techniques
- **FAQ** : accordéon de 6 questions fréquentes (délais, déroulement, tarifs,
  zone UEMOA, Fakti, évolutions)
- Navbar/footer réutilisables (`SiteNav` / `SiteFooter`) : liens Blog et
  Outil TVA ajoutés, CTA « Demander un devis » partout, footer avec lien EN
- Page anglaise légère `/en` (hero + services + Fakti + CTA, lien « Français »)
- Sitemap enrichi (/, /blog, /outils/tva, /devis, /en), API santé en 1.4.0

### v1.3 (20/10/2026) — mise en ligne latiforge.vercel.app
- Menu hamburger mobile (panneau braise animé, Échap + redimensionnement)
- Carte Fakti : badge « Démo en ligne » (point pulsant), lien vers fakti.vercel.app, progression 30 %
- Animation « Ignition » du logo au chargement (hero + emblème navbar)
- Marquee infini de la stack (pause au survol, repli statique sans motion)
- Micro-flamme navbar au survol de la marque
- Config de déploiement propre (next.config, scripts npm, type-check actif)
- URLs de production : latiforge.vercel.app · produit : fakti.vercel.app
- GitHub pointé vers github.com/funsoftwareafrica

### v0.4.0 — couche partage (og-image, 404, sitemap, JSON-LD)
### v0.1 → v0.3 — site vitrine mono-page thème « Braise »
