import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { decodeOrder } from "@/lib/orders";
import { notifyOwnerPaid, confirmCustomerPaid } from "@/lib/email";
import { startFilmGeneration } from "@/lib/ai";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json({ received: true, demo: true });
  }
  const sig = req.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  const raw = await req.text();
  let event: any;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, secret);
  } catch (e) {
    console.error("webhook signature error", e);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as {
      metadata?: { token?: string; orderId?: string };
      customer_email?: string;
    };
    const token = session.metadata?.token;
    const order = token ? decodeOrder(token) : null;
    if (order) {
      await notifyOwnerPaid(order);
      await confirmCustomerPaid(order);
      await startFilmGeneration(order);
    }
  }

  return NextResponse.json({ received: true });
}