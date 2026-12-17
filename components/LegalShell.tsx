import { COMPANY, companyValue } from "@/lib/config";

export function LegalShell({ title, children }: { title: string; children: React.ReactNode }) {
  const legal = companyValue(COMPANY.legalName, "〔pravno ime podjetja〕");
  const address = companyValue(COMPANY.address, "〔naslov podjetja〕");
  const tax = companyValue(COMPANY.taxId, "〔davčna številka〕");
  const email = companyValue(COMPANY.email, "〔e-pošta podjetja〕");

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:py-16">
      <h1 className="font-display text-4xl text-cream md:text-5xl">{title}</h1>
      <p className="mt-2 text-xs text-cream/50">
        Podatki podjetja: {legal}, {address}, ID za DDV: {tax}, e-pošta: {email}. (Mesta v oglatih oklepajih
        izpolnite z okoljskimi spremenljivkami.)
      </p>
      <div className="prose-legal mt-8 space-y-6 text-cream/75">{children}</div>
    </div>
  );
}