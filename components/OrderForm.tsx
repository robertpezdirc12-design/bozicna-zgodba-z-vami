"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LENGTHS, ADDONS, MAX_STORY, MAX_DEDICATION, MAX_PEOPLE, formatEur } from "@/lib/catalog";
import { isOrderingOpen } from "@/lib/config";

type Step = 1 | 2 | 3;

export function OrderForm() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [story, setStory] = useState("");
  const [people, setPeople] = useState("");
  const [dedication, setDedication] = useState("");

  const [photos, setPhotos] = useState<File[]>([]);
  const previews = useMemo(() => photos.map((f) => URL.createObjectURL(f)), [photos]);

  const [lengthId, setLengthId] = useState("120");
  const [addons, setAddons] = useState<string[]>([]);
  const [buyerName, setBuyerName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);

  if (!isOrderingOpen()) {
    return (
      <div className="rounded-2xl border border-berry/40 bg-berry/10 p-8 text-center">
        <h2 className="font-display text-2xl text-cream">Rok za naročila je potekel</h2>
        <p className="mt-3 text-cream/70">
          Naročila za božični film sprejemamo do 23. 12. 2026. Hvala za zanimanje – vidimo se prihodnje leto.
        </p>
      </div>
    );
  }

  function toggleAddon(id: string) {
    setAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const list = Array.from(e.target.files || []);
    setPhotos((prev) => {
      const merged = [...prev, ...list].slice(0, 8);
      return merged;
    });
    if (fileRef.current) fileRef.current.value = "";
  }

  function removePhoto(i: number) {
    setPhotos((prev) => prev.filter((_, idx) => idx !== i));
  }

  function validateStep(): string | null {
    if (step === 1) {
      if (story.trim().length < 20) return "Zgodba mora imeti vsaj 20 znakov.";
      if (story.length > MAX_STORY) return `Zgodba je lahko dolga največ ${MAX_STORY} znakov.`;
      if (people.length > MAX_PEOPLE) return "Opis oseb je predolg.";
      if (dedication.length > MAX_DEDICATION) return `Posvetilo je lahko dolgo največ ${MAX_DEDICATION} znakov.`;
    }
    if (step === 2) {
      if (photos.length === 0) return "Naložite vsaj eno fotografijo.";
    }
    if (step === 3) {
      if (buyerName.trim().length < 2) return "Vpišite ime in priimek.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Vpišite veljaven e-poštni naslov.";
      if (!consent) return "Potrdite strinjanje s pogoji in politiko zasebnosti.";
    }
    return null;
  }

  function next() {
    const err = validateStep();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setStep((s) => (s < 3 ? ((s + 1) as Step) : s));
  }

  function back() {
    setError("");
    setStep((s) => (s > 1 ? ((s - 1) as Step) : s));
  }

  const price = useMemo(() => {
    const length = LENGTHS.find((l) => l.id === lengthId)!;
    let total = length.priceCents;
    for (const a of addons) {
      const ad = ADDONS.find((x) => x.id === a);
      if (ad) total += ad.priceCents;
    }
    return total;
  }, [lengthId, addons]);

  async function submit() {
    const err = validateStep();
    if (err) {
      setError(err);
      return;
    }
    setBusy(true);
    setError("");
    try {
      // Naloži fotografije, če je shramba povezana; sicer ostanejo le imena.
      let photoRefs: { name: string; url?: string }[] = photos.map((f) => ({ name: f.name }));
      try {
        const fd = new FormData();
        photos.forEach((f) => fd.append("photos", f));
        const up = await fetch("/api/upload", { method: "POST", body: fd });
        if (up.ok) {
          const data = await up.json();
          if (Array.isArray(data.files)) {
            photoRefs = data.files.map((x: { name: string; url?: string }) => ({
              name: x.name,
              url: x.url || undefined,
            }));
          }
        }
      } catch {
        // V demo načinu nadaljujemo brez naloženih datotek.
      }

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyerName,
          email,
          story,
          people,
          dedication,
          lengthId,
          addons,
          photos: photoRefs,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setError(data.error || "Naročila ni bilo mogoče ustvariti.");
        return;
      }
      router.push(`/predogled/${encodeURIComponent(data.token)}`);
    } catch {
      setError("Napaka pri pošiljanju. Poskusite znova.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-pine-900/60 p-6 md:p-8">
      <div className="mb-6 flex items-center gap-2 text-xs text-cream/60">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                step === n
                  ? "bg-gold text-pine-950"
                  : step > n
                  ? "bg-cream/20 text-cream"
                  : "border border-white/20 text-cream/40"
              }`}
            >
              {n}
            </span>
            <span className={step === n ? "text-cream" : ""}>
              {n === 1 ? "Zgodba" : n === 2 ? "Fotografije" : "Dolžina in plačilo"}
            </span>
            {n < 3 && <span className="mx-2 h-px w-6 bg-white/15" />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-cream">Vajina zgodba</label>
            <p className="mt-1 text-xs text-cream/50">
              Opišite, kaj želite povedati. Lahko je spomin, voščilo ali zgodba, ki poveže vašo družino.
            </p>
            <textarea
              value={story}
              onChange={(e) => setStory(e.target.value)}
              rows={6}
              maxLength={MAX_STORY}
              placeholder="Na primer: Spomini na naš prvi skupni božič v koči, ko je snežilo in smo pekli piškote…"
              className="mt-2 w-full rounded-xl border border-white/15 bg-pine-950/60 px-4 py-3 text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none"
            />
            <p className="mt-1 text-right text-xs text-cream/40">
              {story.length}/{MAX_STORY}
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-cream">Osebe v filmu</label>
            <p className="mt-1 text-xs text-cream/50">
              Imena in vloge, npr. "Maja in Luka, starša; Zala in Jan, otroka".
            </p>
            <input
              value={people}
              onChange={(e) => setPeople(e.target.value)}
              maxLength={MAX_PEOPLE}
              placeholder="Maja in Luka, starša; Zala in Jan, otroka"
              className="mt-2 w-full rounded-xl border border-white/15 bg-pine-950/60 px-4 py-3 text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-cream">Posvetilo na koncu (neobvezno)</label>
            <textarea
              value={dedication}
              onChange={(e) => setDedication(e.target.value)}
              rows={3}
              maxLength={MAX_DEDICATION}
              placeholder="Z ljubeznijo, vaša družina."
              className="mt-2 w-full rounded-xl border border-white/15 bg-pine-950/60 px-4 py-3 text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none"
            />
            <p className="mt-1 text-right text-xs text-cream/40">
              {dedication.length}/{MAX_DEDICATION}
            </p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-cream">Fotografije</label>
            <p className="mt-1 text-xs text-cream/50">
              Naložite 1–8 fotografij (JPG, PNG ali WebP, do 10 MB). Najbolje so jasne portretne fotografije z dobrim
              osvetljenjem.
            </p>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="mt-3 rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 text-sm font-medium text-gold hover:bg-gold/20"
            >
              Izberi fotografije
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={onFiles}
            />
          </div>
          {photos.length > 0 && (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {photos.map((f, i) => (
                <div key={i} className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previews[i]}
                    alt={f.name}
                    className="aspect-square w-full rounded-xl object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removePhoto(i)}
                    className="absolute right-1 top-1 rounded-full bg-pine-950/80 px-2 py-0.5 text-xs text-cream"
                    aria-label="Odstrani"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
          <p className="text-xs text-cream/40">{photos.length}/8 fotografij</p>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-cream">Dolžina filma</label>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {LENGTHS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLengthId(l.id)}
                  className={`rounded-xl border p-4 text-left transition ${
                    lengthId === l.id
                      ? "border-gold bg-gold/10"
                      : "border-white/15 bg-pine-950/40 hover:border-white/30"
                  }`}
                >
                  {l.popular && (
                    <span className="mb-2 inline-block rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                      Najbolj izbrano
                    </span>
                  )}
                  <p className="font-display text-2xl text-cream">{l.label}</p>
                  <p className="text-xs text-cream/60">{l.title}</p>
                  <p className="mt-2 font-semibold text-gold">{formatEur(l.priceCents)}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-cream">Dodatki</label>
            <div className="mt-3 space-y-2">
              {ADDONS.map((a) => (
                <label
                  key={a.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                    addons.includes(a.id) ? "border-gold bg-gold/10" : "border-white/15 bg-pine-950/40"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={addons.includes(a.id)}
                    onChange={() => toggleAddon(a.id)}
                    className="mt-1 h-4 w-4 accent-[#e0b05a]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-cream">{a.name}</span>
                      <span className="text-sm text-gold">+{formatEur(a.priceCents)}</span>
                    </div>
                    <p className="mt-1 text-xs text-cream/60">{a.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-cream">Ime in priimek</label>
              <input
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/15 bg-pine-950/60 px-4 py-3 text-cream focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-cream">E-pošta</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/15 bg-pine-950/60 px-4 py-3 text-cream focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          <label className="flex items-start gap-3 text-sm text-cream/70">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#e0b05a]"
            />
            <span>
              Strinjam se s{" "}
              <a href="/pogoji" target="_blank" className="text-gold underline">
                pogoji poslovanja
              </a>{" "}
              in{" "}
              <a href="/zasebnost" target="_blank" className="text-gold underline">
                politiko zasebnosti
              </a>
              .
            </span>
          </label>

          <div className="rounded-xl border border-gold/30 bg-gold/5 p-4">
            <div className="flex items-center justify-between">
              <span className="text-cream">Skupaj</span>
              <span className="font-display text-2xl text-gold">{formatEur(price)}</span>
            </div>
            <p className="mt-1 text-xs text-cream/50">Enkratno plačilo. Brez naročnine.</p>
          </div>
        </div>
      )}

      {error && <p className="mt-4 text-sm text-berry">{error}</p>}

      <div className="mt-6 flex items-center justify-between gap-3">
        {step > 1 ? (
          <button
            type="button"
            onClick={back}
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-cream/80 hover:text-cream"
          >
            Nazaj
          </button>
        ) : (
          <span />
        )}
        {step < 3 ? (
          <button
            type="button"
            onClick={next}
            className="rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-pine-950 hover:bg-cream"
          >
            Naprej
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={busy}
            className="rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-pine-950 hover:bg-cream disabled:opacity-60"
          >
            {busy ? "Pošiljam…" : "Ustvari predogled"}
          </button>
        )}
      </div>
    </div>
  );
}