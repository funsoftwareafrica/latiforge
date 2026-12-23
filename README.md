# Latiforge — Site vitrine

> **Forging digital products.** Latiforge conçoit des applications web sur
> mesure pour les PME : facturation, gestion, tableaux de bord.

Site vitrine officiel de la marque Latiforge. Une page, une stack moderne,
zéro dépendance superflue.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS 4** + **shadcn/ui**
- Icônes **lucide-react**
- Déploiement : **Vercel**

## Lancer en local

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Déployer sur Vercel

1. Pousser ce dépôt sur GitHub (compte **latiforge**)
2. Sur vercel.com : **Add New → Project** → importer le dépôt
3. **Deploy** — zéro configuration nécessaire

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
├── layout.tsx     → Métadonnées SEO + carte de partage + JSON-LD + Analytics
├── page.tsx       → Toutes les sections du site (Navbar → Footer)
├── not-found.tsx  → Page 404 brandée
├── sitemap.ts     → Sitemap (SEO)
├── icon.png       → Favicon léger (128×128, généré depuis emblem.png)
├── apple-icon.png → Icône iOS (180×180)
└── globals.css    → Thème « Braise » + pack esthétique (étincelles, spotlight,
                     révélation au scroll, shimmer, flicker, reflets CTA)
src/components/
└── spotlight-card.tsx → SEUL composant client du site (halo qui suit le curseur)
public/
├── lockup.png     → Logo complet (enclume + wordmark)
├── emblem.png     → Emblème carré (navbar, footer, source des icônes)
└── og-image.png   → Carte de partage WhatsApp / LinkedIn / X (1200×630)
```

## Analytics

`@vercel/analytics` est intégré (gratuit, sans cookie, anonyme). Le tableau
de bord s'active automatiquement sur Vercel → onglet **Analytics** après le
déploiement. Aucune donnée personnelle n'est collectée.

---

© 2026 Latiforge — Forged in silence

## Changelog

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
