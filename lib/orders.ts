import crypto from "crypto";
import { LENGTHS, ADDONS, MAX_STORY, MAX_DEDICATION, MAX_PEOPLE } from "./catalog";

export type PhotoRef = { name: string; url?: string };

export type OrderInput = {
  buyerName: string;
  email: string;
  story: string;
  people: string;
  dedication: string;
  lengthId: string;
  addons: string[];
  photos: PhotoRef[];
};

export type Order = {
  id: string;
  buyerName: string;
  email: string;
  story: string;
  people: string;
  dedication: string;
  lengthId: string;
  addons: string[];
  photos: PhotoRef[];
  priceCents: number;
  createdAt: string;
};

function appSecret(): string {
  const s = process.env.APP_SECRET;
  if (s && s.trim()) return s;
  if (process.env.NODE_ENV === "production") {
    console.warn("APP_SECRET is not set. Using an insecure fallback secret.");
  }
  return "dev-fallback-secret-change-me";
}

export function validateOrder(input: OrderInput): string | null {
  if (!input.buyerName || input.buyerName.trim().length < 2) return "Vpišite ime in priimek.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) return "Vpišite veljaven e-poštni naslov.";
  if (!input.story || input.story.trim().length < 20) return "Zgodba mora imeti vsaj 20 znakov.";
  if (input.story.length > MAX_STORY) return `Zgodba je lahko dolga največ ${MAX_STORY} znakov.`;
  if (input.people && input.people.length > MAX_PEOPLE) return "Opis oseb je predolg.";
  if (input.dedication && input.dedication.length > MAX_DEDICATION)
    return `Posvetilo je lahko dolgo največ ${MAX_DEDICATION} znakov.`;
  if (!LENGTHS.some((l) => l.id === input.lengthId)) return "Izberite dolžino filma.";
  for (const a of input.addons) {
    if (!ADDONS.some((x) => x.id === a)) return "Neznani dodatek.";
  }
  if (!input.photos || input.photos.length === 0) return "Naložite vsaj eno fotografijo.";
  if (input.photos.length > 8) return "Naložite lahko največ 8 fotografij.";
  return null;
}

export function priceOrder(input: OrderInput): number {
  const length = LENGTHS.find((l) => l.id === input.lengthId)!;
  let total = length.priceCents;
  for (const a of input.addons) {
    const addon = ADDONS.find((x) => x.id === a);
    if (addon) total += addon.priceCents;
  }
  return total;
}

export function newOrderId(): string {
  return crypto.randomBytes(8).toString("hex");
}

export function buildOrder(input: OrderInput): Order {
  return {
    id: newOrderId(),
    buyerName: input.buyerName.trim(),
    email: input.email.trim(),
    story: input.story.trim(),
    people: input.people.trim(),
    dedication: input.dedication.trim(),
    lengthId: input.lengthId,
    addons: Array.from(new Set(input.addons)),
    photos: input.photos,
    priceCents: priceOrder(input),
    createdAt: new Date().toISOString(),
  };
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", appSecret()).update(payload).digest("hex");
}

export function encodeOrder(order: Order): string {
  const json = JSON.stringify(order);
  const body = Buffer.from(json, "utf8").toString("base64url");
  const sig = sign(body);
  return `${body}.${sig.slice(0, 32)}`;
}

export function decodeOrder(token: string): Order | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  if (sign(body).slice(0, 32) !== sig) return null;
  try {
    const json = Buffer.from(body, "base64url").toString("utf8");
    const order = JSON.parse(json) as Order;
    if (!order.id || !order.email || !order.priceCents) return null;
    return order;
  } catch {
    return null;
  }
}

export function lengthLabel(id: string): string {
  return LENGTHS.find((l) => l.id === id)?.label ?? id;
}

export function addonNames(ids: string[]): string[] {
  return ids.map((id) => ADDONS.find((a) => a.id === id)?.name ?? id);
}