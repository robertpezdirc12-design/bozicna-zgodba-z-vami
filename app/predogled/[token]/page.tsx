import Link from "next/link";
import { notFound } from "next/navigation";
import { decodeOrder } from "@/lib/orders";
import { BRAND_NAME, isDemoMode } from "@/lib/config";
import { LENGTHS, formatEur } from "@/lib/catalog";
import { addonNames } from "@/lib/orders";
import { DemoFilmPlayer } from "@/components/DemoFilmPlayer";
import { CheckoutButton } from "@/components/CheckoutButton";

export const metadata = { title: `Predogled – ${BRAND_NAME}` };

export default async function PreviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ cancelled?: string }>;
}) {
  const { token } = await params;
  const sp = await searchParams;
  const order = decodeOrder(decodeURIComponent(token));
  if (!order) notFound();

  const length = LENGTHS.find((l) => l.id === order.lengthId)!;
  const cancelled = sp.cancelled === "1";

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 md:py-16">
      <h1 className="font-display text-4xl text-cream md:text-5xl">Brezplačen predogled</h1>
      <p className="mt-3 text-cream/70">
        Tako bo videti film. Ko vam je všeč, nadaljujte na plačilo. Film v 24 urah.
      </p>

      {cancelled && (
        <p className="mt-4 rounded-xl border border-berry/40 bg-berry/10 px-4 py-3 text-sm text-cream">
          Plačilo je bilo preklicano. Lahko poskusite znova.
        </p>
      )}

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-medium text-cream/70">Poster (demo)</p>
          <div className="relative overflow-hidden rounded-2xl border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/poster-main.jpg" alt="Predogled posterja" className="w-full" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine-950/90 to-transparent p-5">
              <p className="font-display text-2xl text-cream">{order.people || order.buyerName}</p>
              {order.dedication && <p className="mt-1 text-sm text-cream/80">“{order.dedication}”</p>}
            </div>
            <span className="absolute right-3 top-3 rounded-full bg-pine-950/80 px-3 py-1 text-xs text-cream/70">
              Demo predogled
            </span>
          </div>
          <p className="mt-3 text-xs text-cream/50">
            V demo načinu je poster generičen. Ko bo AI servis povezan, bo narejen iz vaših fotografij.
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm font-medium text-cream/70">Demo film</p>
          <DemoFilmPlayer poster="/images/poster-main.jpg" title="Demo film" />
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-pine-900/50 p-6">
        <h2 className="font-display text-2xl text-cream">Povzetek naročila</h2>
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
            <dd>{length.label} ({length.title})</dd>
          </div>
          <div>
            <dt className="text-cream/50">Dodatki</dt>
            <dd>{addonNames(order.addons).length ? addonNames(order.addons).join(", ") : "brez"}</dd>
          </div>
          <div>
            <dt className="text-cream/50">Fotografije</dt>
            <dd>{order.photos.length}</dd>
          </div>
          <div>
            <dt className="text-cream/50">Skupaj</dt>
            <dd className="font-semibold text-gold">{formatEur(order.priceCents)}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-8">
        <CheckoutButton token={token} priceLabel={formatEur(order.priceCents)} />
        <p className="mt-3 text-xs text-cream/50">
          {isDemoMode()
            ? "Demo način: plačilo ni povezano. Klik vas vodi na demo potrditev."
            : "Plačilo poteka varno prek Stripe. Po plačilu prejmete potrditev po e-pošti."}
        </p>
        <p className="mt-2 text-xs text-cream/50">
          <Link href="/obrazec" className="text-gold underline">
            Uredi obrazec
          </Link>
        </p>
      </div>
    </div>
  );
}