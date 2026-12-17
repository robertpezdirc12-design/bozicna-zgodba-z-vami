import Link from "next/link";
import { BRAND_NAME } from "@/lib/config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-pine-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2 font-display text-xl text-cream">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold text-pine-950">
            ★
          </span>
          {BRAND_NAME}
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-cream/80 md:flex">
          <Link href="/#kako" className="hover:text-gold">Kako deluje</Link>
          <Link href="/#primeri" className="hover:text-gold">Primeri</Link>
          <Link href="/#cene" className="hover:text-gold">Cene</Link>
          <Link href="/#vprasanja" className="hover:text-gold">Vprašanja</Link>
        </nav>
        <Link
          href="/obrazec"
          className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-pine-950 transition hover:bg-cream"
        >
          Ustvari film
        </Link>
      </div>
    </header>
  );
}