import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { decodeOrder } from "@/lib/orders";
import { LENGTHS, ADDONS, formatEur } from "@/lib/catalog";
import { SITE_URL } from "@/lib/config";

export async function POST(req: Request) {
  let token: string;
  try {
    const body = (await req.json()) as { token?: string };
    token = body.token || "";
  } catch {
    return NextResponse.json({ error: "Neveljavna zahteva." }, { status: 400 });
  }
  const order = decodeOrder(token);
  if (!order) return NextResponse.json({ error: "Naročilo ni veljavno." }, { status: 400 });

  const origin = (req.headers.get("origin") || SITE_URL).replace(/\/$/, "");
  const stripe = getStripe();

  if (!stripe) {
    // Demo način: brez Stripe ključa
    return NextResponse.json({
      mode: "demo",
      url: `${origin}/checkout/demo?token=${encodeURIComponent(token)}`,
    });
  }

  const length = LENGTHS.find((l) => l.id === order.lengthId)!;
  const lineItems: {
    price_data: {
      currency: "eur";
      product_data: { name: string; description?: string };
      unit_amount: number;
    };
    quantity: number;
  }[] = [
    {
      price_data: {
        currency: "eur",
        product_data: { name: `Božični film – ${length.label}` },
        unit_amount: length.priceCents,
      },
      quantity: 1,
    },
  ];
  for (const addonId of order.addons) {
    const addon = ADDONS.find((a) => a.id === addonId);
    if (addon) {
      lineItems.push({
        price_data: {
          currency: "eur",
          product_data: { name: addon.name, description: addon.description },
          unit_amount: addon.priceCents,
        },
        quantity: 1,
      });
    }
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: lineItems,
      customer_email: order.email,
      client_reference_id: order.id,
      metadata: { orderId: order.id, token },
      success_url: `${origin}/narocilo/${encodeURIComponent(token)}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/predogled/${encodeURIComponent(token)}?cancelled=1`,
      locale: "sl",
      submit_type: "pay",
    });
    return NextResponse.json({ mode: "live", url: session.url });
  } catch (e) {
    console.error("stripe checkout error", e);
    return NextResponse.json({ error: "Plačila trenutno niso na voljo." }, { status: 500 });
  }
}