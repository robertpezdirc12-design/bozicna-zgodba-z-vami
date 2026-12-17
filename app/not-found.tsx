import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-display text-6xl text-gold">404</h1>
      <p className="mt-4 text-cream/70">Stran ne obstaja.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-pine-950">
        Nazaj na začetek
      </Link>
    </div>
  );
}