export type PricingLocale = "es" | "en";

type PricingBase = {
  primary: number | null;
  secondary: number | null;
};

type GuestInquiry = "largerGroup" | "largerGroupWithCompanions" | "additionalSeatsOrCompanions";

export type ProductPricing = { model: "customQuote"; primary: null; secondary: null } | PricingBase & (
  | { model: "perPerson" | "privateForTwo" | "voucher" }
  | {
      model: "perPackage";
      includedPeople: number | null;
      minimumPeople: number | null;
      includedUnit?: "passengers";
      guestInquiry?: GuestInquiry;
    }
);

export interface PriceRow {
  label: string;
  amount: number;
  formattedAmount: string;
}

export interface PriceDisplay {
  rows: PriceRow[];
  headline: string;
  summary: string;
  unitLabel: string;
  note: string | null;
}

const LABELS = {
  es: {
    customQuote: "Paquete a la medida",
    personalService: "Atención personalizada",
    perPerson: "Precio por adulto",
    perPackage: "Precio por paquete",
    privateForTwo: "2 adultos (vuelo privado)",
    voucher: "Tarjeta individual",
    child: "Niños (4–12)",
    additional: "Persona adicional",
    onRequest: "Consultar precio",
    from: "Desde",
    includedPending: "Confirma cuántas personas incluye el paquete y el total de tu grupo.",
    includedPeople: (count: number) => `Incluye ${count} ${count === 1 ? "persona" : "personas"}`,
    includedPassengers: (count: number) => `Incluye ${count} ${count === 1 ? "pasajero" : "pasajeros"}`,
    guestInquiries: {
      largerGroup: "¿Tu grupo es mayor? Contáctanos para añadir lugares adicionales.",
      largerGroupWithCompanions: "¿Tu grupo es mayor? Contáctanos para añadir pasajeros o acompañantes en tierra.",
      additionalSeatsOrCompanions: "¿Te acompañan más personas? Contáctanos para añadir lugares adicionales o acompañantes en tierra.",
    },
    minimum: (count: number) => `Mínimo ${count} ${count === 1 ? "persona" : "personas"}.`,
  },
  en: {
    customQuote: "Tailor-made package",
    personalService: "Personalized service",
    perPerson: "Price per adult",
    perPackage: "Price per package",
    privateForTwo: "2 adults (private flight)",
    voucher: "Individual gift card",
    child: "Children (4–12)",
    additional: "Additional guest",
    onRequest: "Ask for pricing",
    from: "From",
    includedPending: "Confirm how many guests the package includes and your group's total.",
    includedPeople: (count: number) => `Includes ${count} ${count === 1 ? "guest" : "guests"}`,
    includedPassengers: (count: number) => `Includes ${count} ${count === 1 ? "passenger" : "passengers"}`,
    guestInquiries: {
      largerGroup: "Is your group larger? Contact us to add seats.",
      largerGroupWithCompanions: "Is your group larger? Contact us to add passengers or non-flying guests.",
      additionalSeatsOrCompanions: "Are more people joining you? Contact us to add seats or non-flying guests.",
    },
    minimum: (count: number) => `Minimum ${count} ${count === 1 ? "guest" : "guests"}.`,
  },
} as const;

export function formatMxn(amount: number) {
  return `$${new Intl.NumberFormat("en-US").format(amount)} MXN`;
}

export function getPriceDisplay(
  pricing: ProductPricing | null,
  locale: string,
): PriceDisplay {
  const labels = LABELS[locale === "es" ? "es" : "en"];
  if (!pricing) {
    return { rows: [], headline: labels.onRequest, summary: labels.onRequest, unitLabel: "", note: null };
  }

  if (pricing.model === "customQuote") {
    return { rows: [], headline: labels.customQuote, summary: labels.customQuote, unitLabel: labels.personalService, note: null };
  }

  let unitLabel: string = labels[pricing.model];
  const conditions: string[] = [];
  if (pricing.model === "perPackage") {
    const { includedPeople, minimumPeople, includedUnit, guestInquiry } = pricing;
    if (minimumPeople !== null && minimumPeople !== includedPeople) conditions.push(labels.minimum(minimumPeople));
    if (includedPeople === null) {
      conditions.push(labels.includedPending);
    } else {
      const inclusion = includedUnit === "passengers" ? labels.includedPassengers : labels.includedPeople;
      const includedLabel = inclusion(includedPeople);
      unitLabel = `${unitLabel} (${includedLabel.toLowerCase()})`;
      const includedNote = guestInquiry ? labels.includedPassengers(includedPeople) : includedLabel;
      conditions.push(`${includedNote}.`);
      if (guestInquiry) conditions.push(labels.guestInquiries[guestInquiry]);
    }
  }
  const rows: PriceRow[] = [];
  if (pricing.primary !== null) {
    rows.push({ label: unitLabel, amount: pricing.primary, formattedAmount: formatMxn(pricing.primary) });
    // Secondary prices in a package need a defined passenger category before display.
    if (pricing.secondary !== null && (pricing.model === "perPerson" || pricing.model === "privateForTwo")) {
      rows.push({
        label: pricing.model === "perPerson" ? labels.child : labels.additional,
        amount: pricing.secondary,
        formattedAmount: formatMxn(pricing.secondary),
      });
    }
  }

  const headline = pricing.primary === null ? labels.onRequest : formatMxn(pricing.primary);
  const summary = pricing.primary === null ? labels.onRequest : `${labels.from} ${headline}`;
  return { rows, headline, summary, unitLabel, note: conditions.length ? conditions.join(" ") : null };
}
