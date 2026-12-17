"use client";

import { useState } from "react";

export function CheckoutButton({ token, priceLabel }: { token: string; priceLabel: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function go() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setError(data.error || "Plačilo ni na voljo.");
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Napaka pri povezavi. Poskusite znova.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={go}
        disabled={loading}
        className="w-full rounded-full bg-gold px-6 py-4 text-lg font-semibold text-pine-950 transition hover:bg-cream disabled:opacity-60"
      >
        {loading ? "Pripravljam plačilo…" : `Nadaljuj na plačilo – ${priceLabel}`}
      </button>
      {error && <p className="mt-3 text-sm text-berry">{error}</p>}
    </div>
  );
}