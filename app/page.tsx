import Link from "next/link";
import { Countdown } from "@/components/Countdown";
import { DemoFilmPlayer } from "@/components/DemoFilmPlayer";
import { BRAND_NAME } from "@/lib/config";
import { LENGTHS, formatEur } from "@/lib/catalog";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="snow absolute inset-0" />
        <div className="grain absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
          <div className="mb-6">
            <Countdown />
          </div>
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
                Personalizirani božični film
              </p>
              <h1 className="mt-4 font-display text-5xl leading-[1.05] text-cream md:text-6xl">
                Božič, v katerem sta glavna junaka prav vidva.
              </h1>
              <p className="mt-6 text-lg text-cream/75">
                Povejte svojo zgodbo, dodajte fotografije družine ali partnerja, mi pa iz njih ustvarimo risan kratek film,
                v katerem igrate vi. Predogled je brezplačen, film pa pri vas v 24 urah.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/obrazec"
                  className="rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-pine-950 transition hover:bg-cream"
                >
                  Ustvari svoj film
                </Link>
                <a
                  href="#primeri"
                  className="rounded-full border border-white/25 px-7 py-3.5 text-base text-cream/85 hover:text-cream"
                >
                  Poglej primer
                </a>
              </div>
              <ul className="mt-8 space-y-2 text-sm text-cream/70">
                <li>✓ Enkratno plačilo, brez naročnine</li>
                <li>✓ Film v 24 urah po plačilu</li>
                <li>✓ Naročila do 23. 12. 2026</li>
              </ul>
            </div>
            <div className="relative">
              <div className="absolute -inset-6 rounded-3xl bg-gold/10 blur-3xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/poster-main.jpg"
                alt="Primer božičnega filma"
                className="relative w-full rounded-2xl border border-white/10 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="kako" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-4xl text-cream">Kako deluje</h2>
        <p className="mt-3 max-w-2xl text-cream/70">
          Trije koraki od vaše zgodbe do filma, ki ga podarite.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              n: "01",
              t: "Povejte zgodbo in dodajte fotografije",
              d: "Opišite spomin ali voščilo in naložite 1–8 fotografij družine ali partnerja.",
            },
            {
              n: "02",
              t: "Brezplačen predogled",
              d: "Pred plačilom vidite poster in demo film. Šele ko vam je všeč, nadaljujete.",
            },
            {
              n: "03",
              t: "Film v 24 urah",
              d: "Po plačilu izdelamo film in ga pošljemo na vaš e-poštni naslov v enem dnevu.",
            },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-white/10 bg-pine-900/50 p-6">
              <span className="font-display text-3xl text-gold">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold text-cream">{s.t}</h3>
              <p className="mt-2 text-sm text-cream/65">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXAMPLES */}
      <section id="primeri" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-4xl text-cream">Primeri</h2>
        <p className="mt-3 max-w-2xl text-cream/70">
          Tako izgleda film, ki ga lahko podarite. Vsak je narejen posebej za eno družino.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <DemoFilmPlayer poster="/images/poster-main.jpg" title="Demo film – družina" />
          <div className="grid grid-cols-2 gap-4">
            {[
              { src: "/images/poster-couple.jpg", alt: "Par" },
              { src: "/images/poster-family.jpg", alt: "Družina" },
              { src: "/images/poster-grandma.jpg", alt: "Babica in vnukinja" },
              { src: "/images/poster-main.jpg", alt: "Vas" },
            ].map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={p.src + p.alt}
                src={p.src}
                alt={p.alt}
                className="aspect-[3/4] w-full rounded-xl border border-white/10 object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="cene" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-4xl text-cream">Cene</h2>
        <p className="mt-3 max-w-2xl text-cream/70">
          Enkratno plačilo. Brez naročnine. Cena je odvisna od dolžine filma.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {LENGTHS.map((l) => (
            <div
              key={l.id}
              className={`rounded-2xl border p-6 ${
                l.popular ? "border-gold bg-gold/5" : "border-white/10 bg-pine-900/50"
              }`}
            >
              {l.popular && (
                <span className="mb-3 inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold">
                  Najbolj izbrano
                </span>
              )}
              <p className="font-display text-3xl text-cream">{l.label}</p>
              <p className="text-sm text-cream/60">{l.title}</p>
              <p className="mt-4 font-display text-4xl text-gold">{formatEur(l.priceCents)}</p>
              <ul className="mt-4 space-y-1 text-sm text-cream/70">
                <li>✓ Risan kratek film</li>
                <li>✓ Vaši liki v glavnih vlogah</li>
                <li>✓ Dostava v 24 urah</li>
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-white/10 bg-pine-900/40 p-6">
          <h3 className="font-semibold text-cream">Dodatki (izberete v obrazcu)</h3>
          <ul className="mt-3 grid gap-2 text-sm text-cream/70 md:grid-cols-3">
            <li>♪ Pesem v filmu – +9,90 €</li>
            <li>PDF slikanica – +7,90 €</li>
            <li>★ Posvetilo na koncu – +4,90 €</li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="vprasanja" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-4xl text-cream">Pogosta vprašanja</h2>
        <div className="mt-8 space-y-4">
          {[
            {
              q: "Kaj točno prejmem?",
              a: "Risan kratek film (MP4) z vašimi osebami v glavnih vlogah, na podlagi vaše zgodbe in fotografij. Po želji tudi PDF slikanico.",
            },
            {
              q: "Kako hitro dobim film?",
              a: "V 24 urah po potrjenem plačilu. Film pošljemo na vaš e-poštni naslov.",
            },
            {
              q: "Ali lahko vidim predogled pred plačilom?",
              a: "Da. Po oddaji obrazca vidite brezplačen poster in demo film. Plačate šele, ko vam je všeč.",
            },
            {
              q: "Kaj potrebujete od mene?",
              a: "Kratko zgodbo ali voščilo, imena oseb in 1–8 jasnih fotografij (portreti, dobro osvetljeni).",
            },
            {
              q: "Kdaj je zadnji rok za naročilo?",
              a: "Naročila sprejemamo do 23. 12. 2026. Po tem datumu obrazec ne sprejema več naročil.",
            },
            {
              q: "Ali je plačilo varno?",
              a: "Da. Plačilo poteka prek Stripe (kartice). Mi ne hranimo podatkov o kartici.",
            },
          ].map((f) => (
            <details key={f.q} className="group rounded-2xl border border-white/10 bg-pine-900/40 p-5">
              <summary className="cursor-pointer list-none font-medium text-cream">
                {f.q}
              </summary>
              <p className="mt-3 text-sm text-cream/70">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-pine-900 to-pine-950 p-10 text-center">
          <h2 className="font-display text-4xl text-cream">Pripravljeni na najlepše darilo?</h2>
          <p className="mt-3 text-cream/70">Ustvarite ga v nekaj minutah. Film pri vas v 24 urah.</p>
          <Link
            href="/obrazec"
            className="mt-6 inline-block rounded-full bg-gold px-8 py-3.5 text-base font-semibold text-pine-950 hover:bg-cream"
          >
            Ustvari svoj film
          </Link>
        </div>
      </section>
    </>
  );
}