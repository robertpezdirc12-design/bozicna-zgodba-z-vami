import { notFound } from "next/navigation";
import { decodeOrder } from "@/lib/orders";
import { BRAND_NAME } from "@/lib/config";
import { LENGTHS, formatEur } from "@/lib/catalog";
import { DemoPayButton } from "@/components/DemoPayButton";

export const metadata = { title: `Demo plačilo – ${BRAND_NAME}` };

export default async function DemoCheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const sp = await searchParams;
  const token = sp.token || "";
  const order = decodeOrder(decodeURIComponent(token));
  if (!order) notFound();
  const length = LENGTHS.find((l) => l.id === order.lengthId)!;

  return (
    <div className="mx-auto max-w-xl px-5 py-12 md:py-16">
      <div className="rounded-2xl border border-berry/40 bg-berry/10 p-4 text-sm text-cream">
        <strong>DEMO NAČIN.</strong> Plačilo ni povezano s Stripe. To stran bo nadomestil Stripe Checkout, ko bodo dodani
        ključi.
      </div>
      <h1 className="mt-6 font-display text-4xl text-cream">Potrditev naročila</h1>
      <div className="mt-6 rounded-2xl border border-white/10 bg-pine-900/50 p-6">
        <dl className="space-y-2 text-sm text-cream/75">
          <div className="flex justify-between">
            <dt>Film {length.label}</dt>
            <dd>{formatEur(length.priceCents)}</dd>
          </div>
          {order.addons.map((a) => (
            <div key={a} className="flex justify-between">
              <dt>{a}</dt>
              <dd />
            </div>
          ))}
          <div className="flex justify-between border-t border-white/10 pt-2 font-semibold text-gold">
            <dt>Skupaj</dt>
            <dd>{formatEur(order.priceCents)}</dd>
          </div>
        </dl>
      </div>
      <div className="mt-6">
        <DemoPayButton token={token} />
      </div>
      <p className="mt-4 text-xs text-cream/50">
        V demo načinu naročilo ni dejansko plačano. Stran je namenjena preverjanju poteka.
      </p>
    </div>
  );
}