import Link from "next/link";
import { notFound } from "next/navigation";
import { decodeOrder } from "@/lib/orders";
import { BRAND_NAME, hasStripe } from "@/lib/config";
import { getStripe } from "@/lib/stripe";
import { LENGTHS, formatEur } from "@/lib/catalog";
import { addonNames } from "@/lib/orders";
import { DemoFilmPlayer } from "@/components/DemoFilmPlayer";

export const metadata = { title: `Status naročila – ${BRAND_NAME}` };

export default async function OrderStatusPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ session_id?: string; demo_paid?: string }>;
}) {
  const { token } = await params;
  const sp = await searchParams;
  const order = decodeOrder(decodeURIComponent(token));
  if (!order) notFound();

  const length = LENGTHS.find((l) => l.id === order.lengthId)!;
  const demoPaid = sp.demo_paid === "1";

  let paid = false;
  let live = hasStripe();
  if (sp.session_id && live) {
    const stripe = getStripe();
    if (stripe) {
      try {
        const session = await stripe.checkout.sessions.retrieve(sp.session_id);
        paid = session.payment_status === "paid";
      } catch {
        paid = false;
      }
    }
  } else if (demoPaid) {
    paid = true;
  }

  const steps = [
    { key: "received", label: "Naročilo prejeto", done: true },
    { key: "paid", label: "Plačilo potrjeno", done: paid },
    { key: "making", label: "Film v izdelavi (do 24 h)", done: paid },
    { key: "delivered", label: "Film dostavljen po e-pošti", done: false },
  ];

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:py-16">
      <h1 className="font-display text-4xl text-cream md:text-5xl">Status naročila</h1>
      <p className="mt-3 text-cream/70">Naročilo #{order.id}</p>

      {!paid && (
        <div className="mt-6 rounded-2xl border border-berry/40 bg-berry/10 p-4 text-sm text-cream">
          Plačilo še ni potrjeno.{" "}
          <Link href={`/predogled/${encodeURIComponent(token)}`} className="text-gold underline">
            Nadaljuj na plačilo
          </Link>
        </div>
      )}

      {paid && (
        <div className="mt-6 rounded-2xl border border-gold/30 bg-gold/5 p-4 text-sm text-cream">
          {demoPaid
            ? "Demo način: plačilo je simulirano. V pravi uporabi bo potrjeno prek Stripe."
            : "Plačilo je potrjeno. Film bo pripravljen v 24 urah in ga boste prejeli po e-pošti."}
        </div>
      )}

      <ol className="mt-8 space-y-3">
        {steps.map((s) => (
          <li
            key={s.key}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
              s.done ? "border-gold/40 bg-gold/5" : "border-white/10 bg-pine-900/40"
            }`}
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                s.done ? "bg-gold text-pine-950" : "border border-white/20 text-cream/40"
              }`}
            >
              {s.done ? "✓" : "·"}
            </span>
            <span className={s.done ? "text-cream" : "text-cream/50"}>{s.label}</span>
          </li>
        ))}
      </ol>

      {paid && (
        <div className="mt-8">
          <p className="mb-3 text-sm font-medium text-cream/70">Demo film (predogled)</p>
          <DemoFilmPlayer poster="/images/poster-main.jpg" title="Demo film" />
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-white/10 bg-pine-900/50 p-6">
        <h2 className="font-display text-2xl text-cream">Povzetek</h2>
        <dl className="mt-4 grid gap-2 text-sm text-cream/75 sm:grid-cols-2">
          <div>
            <dt className="text-cream/50">Kupec</dt>
            <dd>{order.buyerName}</dd>
          </div>
          <div>
            <dt className="text-cream/50">E-pošta</dt>
            <dd>{order.email}</dd>
          </div>
          <div>
            <dt className="text-cream/50">Dolžina</dt>
            <dd>{length.label}</dd>
          </div>
          <div>
            <dt className="text-cream/50">Dodatki</dt>
            <dd>{addonNames(order.addons).length ? addonNames(order.addons).join(", ") : "brez"}</dd>
          </div>
          <div>
            <dt className="text-cream/50">Znesek</dt>
            <dd className="font-semibold text-gold">{formatEur(order.priceCents)}</dd>
          </div>
          <div>
            <dt className="text-cream/50">Fotografije</dt>
            <dd>{order.photos.length}</dd>
          </div>
        </dl>
      </div>

      <p className="mt-6 text-xs text-cream/50">
        Vprašanja? Pišite na {process.env.NEXT_PUBLIC_COMPANY_EMAIL || "kontaktni e-poštni naslov"}.
      </p>
    </div>
  );
}