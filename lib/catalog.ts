export type LengthOption = {
  id: string;
  label: string;
  title: string;
  seconds: number;
  priceCents: number;
  popular?: boolean;
};

export const LENGTHS: LengthOption[] = [
  { id: "90", label: "1:30", title: "Kratek in srčen", seconds: 90, priceCents: 3990 },
  { id: "120", label: "2:00", title: "Najbolj izbrano", seconds: 120, priceCents: 5490, popular: true },
  { id: "180", label: "3:00", title: "Polna zgodba", seconds: 180, priceCents: 5990 },
];

export type Addon = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
};

export const ADDONS: Addon[] = [
  {
    id: "song",
    name: "Pesem v filmu",
    description: "Izvirna božična melodija in besedilo, narejena za vajino zgodbo.",
    priceCents: 990,
  },
  {
    id: "book",
    name: "PDF slikanica",
    description: "Ilustrirana knjižica s kadri iz filma, ki jo lahko natisnete in podarite.",
    priceCents: 790,
  },
  {
    id: "dedication",
    name: "Posvetilo na koncu",
    description: "Vaše voščilo se izpiše na zaključnem kadru filma.",
    priceCents: 490,
  },
];

export const MAX_PHOTOS = 8;
export const MAX_STORY = 900;
export const MAX_DEDICATION = 180;
export const MAX_PEOPLE = 200;

// Rok za naročila: 23. 12. 2026, 23:59 po slovenskem času.
export const ORDER_DEADLINE_ISO = "2026-12-23T23:59:59+01:00";

export function isOrderingOpen(now: Date = new Date()): boolean {
  return now.getTime() <= new Date(ORDER_DEADLINE_ISO).getTime();
}

export function formatEur(cents: number): string {
  return new Intl.NumberFormat("sl-SI", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

export function findLength(id: string): LengthOption | undefined {
  return LENGTHS.find((l) => l.id === id);
}

export function findAddon(id: string): Addon | undefined {
  return ADDONS.find((a) => a.id === id);
}