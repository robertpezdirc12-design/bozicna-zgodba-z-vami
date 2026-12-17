"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DemoPayButton({ token }: { token: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  return (
    <button
      type="button"
      disabled={loading}
      onClick={() => {
        setLoading(true);
        router.push(`/narocilo/${encodeURIComponent(token)}?demo_paid=1`);
      }}
      className="w-full rounded-full bg-gold px-6 py-4 text-lg font-semibold text-pine-950 transition hover:bg-cream disabled:opacity-60"
    >
      {loading ? "Obdelujem…" : "Potrdi demo plačilo"}
    </button>
  );
}