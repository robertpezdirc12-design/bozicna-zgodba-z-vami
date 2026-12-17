import Link from "next/link";
import { BRAND_NAME, COMPANY, companyValue } from "@/lib/config";

export function SiteFooter() {
  const legal = companyValue(COMPANY.legalName, "〔pravno ime podjetja〕");
  const address = companyValue(COMPANY.address, "〔naslov podjetja〕");
  const tax = companyValue(COMPANY.taxId, "〔davčna številka〕");
  const email = companyValue(COMPANY.email, "〔e-pošta podjetja〕");
  const phone = companyValue(COMPANY.phone, "〔telefon〕");

  return (
    <footer className="border-t border-white/10 bg-pine-950">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl text-cream">{BRAND_NAME}</p>
            <p className="mt-2 text-sm text-cream/60">
              Personalizirani božični kratki film kot darilo. Naročila do 23. 12. 2026.
            </p>
          </div>
          <div className="text-sm text-cream/70">
            <p className="font-semibold text-cream">Podjetje</p>
            <p className="mt-2">{legal}</p>
            <p>{address}</p>
            <p>DDV/ID: {tax}</p>
            <p>
              <a href={`mailto:${email}`} className="hover:text-gold">
                {email}
              </a>
            </p>
            <p>{phone}</p>
          </div>
          <div className="text-sm text-cream/70">
            <p className="font-semibold text-cream">Pravno</p>
            <ul className="mt-2 space-y-1">
              <li>
                <Link href="/pogoji" className="hover:text-gold">
                  Pogoji poslovanja
                </Link>
              </li>
              <li>
                <Link href="/zasebnost" className="hover:text-gold">
                  Politika zasebnosti
                </Link>
              </li>
              <li>
                <Link href="/dostava-in-vracila" className="hover:text-gold">
                  Dostava in vračila
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10 text-xs text-cream/40">
          © 2026 {BRAND_NAME}. Vse pravice pridržane.
        </p>
      </div>
    </footer>
  );
}