"use client";

import { useEffect, useRef, useState } from "react";

const SCENES = [
  { src: "/images/poster-main.jpg", caption: "Prihod v vas" },
  { src: "/images/poster-couple.jpg", caption: "Srečanje" },
  { src: "/images/poster-family.jpg", caption: "Družina skupaj" },
  { src: "/images/poster-grandma.jpg", caption: "Topel zaključek" },
];

const SCENE_MS = 4000;

export function DemoFilmPlayer({ title }: { poster?: string; title?: string }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      return;
    }
    const tick = (t: number) => {
      if (startRef.current === null) startRef.current = t;
      const elapsed = t - startRef.current;
      const pct = Math.min(100, (elapsed / SCENE_MS) * 100);
      setProgress(pct);
      if (elapsed >= SCENE_MS) {
        startRef.current = t;
        setIndex((i) => (i + 1) % SCENES.length);
        setProgress(0);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing]);

  function toggle() {
    if (!playing) {
      startRef.current = null;
      setProgress(0);
    }
    setPlaying((p) => !p);
  }

  function restart() {
    setIndex(0);
    setProgress(0);
    startRef.current = null;
    setPlaying(true);
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-pine-900 shadow-2xl">
      <div className="relative aspect-video overflow-hidden bg-pine-950">
        {SCENES.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.src}
            src={s.src}
            alt={s.caption}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            style={i === index ? { animation: "kenburns 8s ease-in-out infinite alternate" } : undefined}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-pine-950/70 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 text-sm text-cream/90">{SCENES[index].caption}</div>
        {!playing && (
          <button
            type="button"
            onClick={toggle}
            className="absolute inset-0 flex items-center justify-center"
            aria-label="Predvajaj demo film"
          >
            <span className="rounded-full bg-gold/90 p-5 shadow-lg">
              <svg viewBox="0 0 24 24" className="h-8 w-8 fill-pine-950">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={toggle}
          className="rounded-full bg-gold/90 px-3 py-1.5 text-xs font-semibold text-pine-950"
        >
          {playing ? "Pavza" : "Predvajaj"}
        </button>
        <button
          type="button"
          onClick={restart}
          className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-cream/80"
        >
          Znova
        </button>
        <div className="ml-2 h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-gold transition-[width] duration-100" style={{ width: `${progress}%` }} />
        </div>
        <span className="text-xs text-cream/50">{title || "Demo film"}</span>
      </div>
    </div>
  );
}