"use client";

import { useEffect, useState } from "react";
import { ORDER_DEADLINE_ISO } from "@/lib/config";

export function Countdown() {
  const [left, setLeft] = useState<string>("");

  useEffect(() => {
    const deadline = new Date(ORDER_DEADLINE_ISO).getTime();
    const update = () => {
      const diff = deadline - Date.now();
      if (diff <= 0) {
        setLeft("Rok za naročila je potekel.");
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      setLeft(`${days} d ${hours} h ${mins} min do roka naročila`);
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-medium text-gold">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
      {left || "…"}
    </span>
  );
}