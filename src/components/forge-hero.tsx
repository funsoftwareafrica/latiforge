"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoReveal } from "@/components/logo-reveal";

/* La forge : au défilement, les notes éparpillées d'une fin de mois se
   rassemblent en une facture propre. La progression (0 → 1) est posée dans
   la variable CSS --p ; tout le mouvement est décrit dans globals.css.
   Données fictives. */
const TEXTE = {
  fr: {
    surtitre: "Agence de logiciels métier & comptables · Niger · Belgique",
    titre: "Votre gestion et votre comptabilité,",
    accent: "forgées sur mesure.",
    etapes: [
      "Le cahier, les reçus, la TVA griffonnée au dos d'une enveloppe…",
      "Nous chauffons tout cela, et nous lui donnons une forme.",
      "Un logiciel à votre mesure : chaque chiffre à sa place.",
    ],
    cta: "Discuter de mon projet",
    cta2: "Voir nos solutions",
    defiler: "Faites défiler pour forger",
    notes: [
      ["Cahier", "Moussa — à crédit 45 000"],
      ["Reçu", "Sacs de ciment × 12"],
      ["Post-it", "TVA ??? à recalculer"],
      ["Message", "« J'ai déjà payé ! »"],
      ["Excel", "factures_v3_FINAL(2).xlsx"],
    ],
    facture: "Facture F-0042",
    lignes: [
      ["Ciment — 12 sacs", "66 000"],
      ["Livraison", "5 000"],
      ["TVA 19 %", "13 490"],
    ],
    total: "Total TTC",
    montant: "84 490 FCFA",
    tampon: "Équilibré",
    exemple: "Exemple illustratif",
  },
  en: {
    surtitre: "Business & accounting software agency · Niger · Belgium",
    titre: "Your operations and accounting,",
    accent: "forged to fit.",
    etapes: [
      "The notebook, the receipts, VAT scribbled on the back of an envelope…",
      "We heat it all up, and give it a shape.",
      "Software made to your measure: every figure in its place.",
    ],
    cta: "Discuss your project",
    cta2: "See our solutions",
    defiler: "Scroll to forge",
    notes: [
      ["Notebook", "Moussa — on credit 45,000"],
      ["Receipt", "Cement bags × 12"],
      ["Sticky note", "VAT ??? redo"],
      ["Message", "“I already paid!”"],
      ["Excel", "invoices_v3_FINAL(2).xlsx"],
    ],
    facture: "Invoice F-0042",
    lignes: [
      ["Cement — 12 bags", "66,000"],
      ["Delivery", "5,000"],
      ["VAT 19%", "13,490"],
    ],
    total: "Total incl. VAT",
    montant: "84,490 FCFA",
    tampon: "Balanced",
    exemple: "Illustrative example",
  },
};

/* Position de départ de chaque note : x, y (en % de la scène), rotation. */
const DEPART = [
  { x: -36, y: -38, r: -14 },
  { x: 34, y: -30, r: 11 },
  { x: -40, y: 8, r: 8 },
  { x: 36, y: 20, r: -9 },
  { x: -14, y: 40, r: 5 },
];

export function ForgeHero({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const t = TEXTE[locale];
  const ref = useRef<HTMLElement>(null);
  const [etape, setEtape] = useState(0);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)");
    let image = 0;
    const mesurer = () => {
      image = 0;
      const course = section.offsetHeight - window.innerHeight;
      const p =
        reduit.matches || course <= 0
          ? 1
          : Math.min(1, Math.max(0, -section.getBoundingClientRect().top / course));
      section.style.setProperty("--p", p.toFixed(3));
      setEtape(p < 0.25 ? 0 : p < 0.7 ? 1 : 2);
    };
    const planifier = () => {
      if (!image) image = requestAnimationFrame(mesurer);
    };
    mesurer();
    window.addEventListener("scroll", planifier, { passive: true });
    window.addEventListener("resize", planifier);
    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener("scroll", planifier);
      window.removeEventListener("resize", planifier);
    };
  }, []);

  return (
    <section ref={ref} className="forge">
      <div className="forge-ecran">
        <div aria-hidden className="forge-braise" />
        <div className="mx-auto grid h-full w-full max-w-6xl grid-rows-[auto_1fr] items-center gap-2 px-4 py-6 sm:px-6 lg:grid-cols-2 lg:grid-rows-1 lg:gap-12">
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              {t.surtitre}
            </p>
            <h1 className="mt-4 text-[2rem] font-bold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
              {t.titre} <span className="text-gradient-forge italic">{t.accent}</span>
            </h1>
            <p key={etape} className="forge-legende mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.etapes[etape]}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="btn-shine">
                <a href="#contact">
                  {t.cta}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#services">{t.cta2}</a>
              </Button>
            </div>
          </div>

          <div className="forge-scene">
            {t.notes.map(([genre, contenu], index) => (
              <div
                key={genre}
                className="forge-note"
                style={
                  {
                    "--x": DEPART[index].x,
                    "--y": DEPART[index].y,
                    "--r": `${DEPART[index].r}deg`,
                  } as CSSProperties
                }
              >
                <span>{genre}</span>
                {contenu}
              </div>
            ))}

            <div className="forge-facture">
              <div className="forge-logo">
                <LogoReveal className="block h-auto w-full" />
              </div>
              <div className="forge-detail">
                <p className="text-xs font-bold uppercase tracking-widest">{t.facture}</p>
                <ul className="mt-2">
                  {t.lignes.map(([libelle, somme], index) => (
                    <li key={libelle} style={{ "--i": index } as CSSProperties}>
                      <span>{libelle}</span>
                      <span className="tabular-nums">{somme}</span>
                    </li>
                  ))}
                </ul>
                <div className="forge-total">
                  <span>{t.total}</span>
                  <strong className="tabular-nums">{t.montant}</strong>
                </div>
                <p className="mt-2 text-[10px] opacity-60">{t.exemple}</p>
              </div>
              <div className="forge-tampon">{t.tampon}</div>
            </div>
          </div>
        </div>
        <p aria-hidden className="forge-defiler">
          {t.defiler}
          <ChevronDown className="size-4" />
        </p>
        <div aria-hidden className="forge-progression" />
      </div>
    </section>
  );
}
