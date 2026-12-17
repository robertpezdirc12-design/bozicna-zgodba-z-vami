import { LegalShell } from "@/components/LegalShell";
import { BRAND_NAME } from "@/lib/config";

export const metadata = { title: `Politika zasebnosti – ${BRAND_NAME}` };

export default function ZasebnostPage() {
  return (
    <LegalShell title="Politika zasebnosti">
      <section>
        <h2 className="font-display text-2xl text-cream">1. Katere podatke zbiramo</h2>
        <p>
          Zbiramo ime in priimek, e-poštni naslov, zgodbo, opis oseb, posvetilo in fotografije, ki jih naložite v
          obrazcu. Podatke uporabljamo izključno za izdelavo in dostavo filma.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-cream">2. Hranjenje fotografij</h2>
        <p>
          Fotografije se hranijo samo toliko časa, kolikor je potrebno za izdelavo filma, nato pa se izbrišejo.
          Ne uporabljamo jih za učenje modelov.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-cream">3. Plačila</h2>
        <p>
          Plačila obdeluje Stripe. Podatkov o kartici ne hranimo. Stripe ima svojo politiko zasebnosti.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-cream">4. Piškotki</h2>
        <p>
          Stran uporablja le nujne piškotke za delovanje (na primer sejo obrazca). Analitičnih piškotkov ne
          uporabljamo.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-cream">5. Vaše pravice</h2>
        <p>
          Zahtevate lahko vpogled, popravek ali izbris svojih podatkov. Pišite na e-poštni naslov podjetja.
        </p>
      </section>
    </LegalShell>
  );
}