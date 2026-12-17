import { NextResponse } from "next/server";
import { isOrderingOpen } from "@/lib/catalog";
import { validateOrder, buildOrder, encodeOrder } from "@/lib/orders";
import type { OrderInput } from "@/lib/orders";

export async function POST(req: Request) {
  if (!isOrderingOpen()) {
    return NextResponse.json(
      { error: "Rok za naročila je potekel (23. 12. 2026)." },
      { status: 403 }
    );
  }
  let body: OrderInput;
  try {
    body = (await req.json()) as OrderInput;
  } catch {
    return NextResponse.json({ error: "Neveljavna zahteva." }, { status: 400 });
  }
  const err = validateOrder(body);
  if (err) return NextResponse.json({ error: err }, { status: 400 });
  const order = buildOrder(body);
  const token = encodeOrder(order);
  return NextResponse.json({ token, order });
}