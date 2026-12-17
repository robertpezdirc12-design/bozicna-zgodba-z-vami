import { LegalShell } from "@/components/LegalShell";
import { BRAND_NAME } from "@/lib/config";

export const metadata = { title: `Pogoji poslovanja – ${BRAND_NAME}` };

export default function PogojiPage() {
  return (
    <LegalShell title="Pogoji poslovanja">
      <section>
        <h2 className="font-display text-2xl text-cream">1. Splošno</h2>
        <p>
          Ti pogoji urejajo naročanje in nakup personaliziranega božičnega kratkega filma pri {BRAND_NAME}. Z oddajo
          naročila se strinjate s temi pogoji.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-cream">2. Izdelek</h2>
        <p>
          Izdelek je risan kratek film (MP4), izdelan na podlagi vaše zgodbe in fotografij. Dolžina je odvisna od
          izbrane možnosti (1:30, 2:00 ali 3:00). Dodatki (pesem, PDF slikanica, posvetilo na koncu) so izbrani v
          obrazcu.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-cream">3. Naročilo in plačilo</h2>
        <p>
          Naročilo se odda prek obrazca na strani. Pred plačilom vidite brezplačen predogled. Plačilo je enkratno,
          brez naročnine. Cene so v evrih in vključujejo DDV, kjer je to predpisano.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-cream">4. Dostava</h2>
        <p>
          Film dostavimo na vaš e-poštni naslov v 24 urah po potrjenem plačilu. Naročila sprejemamo do 23. 12. 2026.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-cream">5. Avtorske pravice</h2>
        <p>
          Film je namenjen osebni uporabi in darilu. Prepovedano je preprodajanje ali javno prikazovanje brez
          soglasja.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-cream">6. Kontakt</h2>
        <p>
          Za vprašanja pišite na e-poštni naslov podjetja, naveden v podnožju strani.
        </p>
      </section>
    </LegalShell>
  );
}