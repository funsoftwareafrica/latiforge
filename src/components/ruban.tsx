/* Ruban incliné : les mots du métier défilent avec la page. Décoratif. */
const MOTS = {
  fr: ["Grand livre", "SYSCOHADA", "Factures", "TVA 19 %", "Stocks", "PCMN", "TVA 21 %", "Caisse", "Relances", "Peppol"],
  en: ["Ledger", "SYSCOHADA", "Invoices", "19% VAT", "Inventory", "PCMN", "21% VAT", "Cash desk", "Reminders", "Peppol"],
};

export function Ruban({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const mots = [...MOTS[locale], ...MOTS[locale]];
  return (
    <div aria-hidden className="ruban">
      {[0, 1].map((rang) => (
        <div key={rang} className={`ruban-bande ruban-${rang}`}>
          {mots.map((mot, index) => (
            <span key={index}>{mot}</span>
          ))}
        </div>
      ))}
    </div>
  );
}
