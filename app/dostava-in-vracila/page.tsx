import { LegalShell } from "@/components/LegalShell";
import { BRAND_NAME } from "@/lib/config";

export const metadata = { title: `Dostava in vračila – ${BRAND_NAME}` };

export default function DostavaPage() {
  return (
    <LegalShell title="Dostava in vračila">
      <section>
        <h2 className="font-display text-2xl text-cream">Dostava</h2>
        <p>
          Film dostavimo na vaš e-poštni naslov v 24 urah po potrjenem plačilu. V primeru težav z dostavo nas
          kontaktirajte.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-cream">Vračila</h2>
        <p>
          Ker je film personaliziran in izdelan posebej za vas, vračila denarja po začetku izdelave niso mogoča.
          Če film ni dostavljen v dogovorjenem roku ali ima tehnične napake, ga brezplačno popravimo ali vrnemo
          denar.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-cream">Pritožbe</h2>
        <p>
          Pritožbe sprejemamo po e-pošti. Odgovorimo v 48 urah.
        </p>
      </section>
    </LegalShell>
  );
}