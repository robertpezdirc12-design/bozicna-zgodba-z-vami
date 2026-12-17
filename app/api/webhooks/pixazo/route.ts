import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const secret = process.env.PIXAZO_WEBHOOK_SECRET;
  if (secret) {
    const provided =
      req.headers.get("x-webhook-secret") ||
      new URL(req.url).searchParams.get("secret");
    if (provided !== secret) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
  }
  const payload = await req.json().catch(() => ({}));
  console.log("[pixazo webhook]", JSON.stringify(payload).slice(0, 1000));
  // Tukaj bo shranjevanje povezave do končanega filma, ko bo shramba povezana.
  return NextResponse.json({ received: true });
}