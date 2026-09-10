"use client";

import { useMemo, useState } from "react";
import { glossary, glossaryCategories } from "@/lib/glossary";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { ProgressBar } from "./ProgressBar";

const KNOWN_KEY = "neteng-flashcard:v1";
const EMPTY_KNOWN: Record<string, boolean> = {};

function cardKey(term: string, category: string) {
  return `${term}||${category}`;
}

function shuffledOrder(length: number): number[] {
  const order = Array.from({ length }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export function FlashcardSection() {
  const [category, setCategory] = useState("Semua");
  const [hideKnown, setHideKnown] = useState(false);
  const [known, setKnown] = useLocalStorage<Record<string, boolean>>(
    KNOWN_KEY,
    EMPTY_KNOWN
  );
  const [order, setOrder] = useState<number[] | null>(null);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [lastCategory, setLastCategory] = useState(category);

  const filtered = useMemo(
    () =>
      glossary.filter(
        (t) => category === "Semua" || t.category === category
      ),
    [category]
  );

  const deck = useMemo(
    () =>
      hideKnown
        ? filtered.filter((t) => !known[cardKey(t.term, t.category)])
        : filtered,
    [filtered, hideKnown, known]
  );

  if (category !== lastCategory) {
    setLastCategory(category);
    setOrder(null);
    setPos(0);
    setFlipped(false);
  }

  const knownCount = glossary.filter(
    (t) => known[cardKey(t.term, t.category)]
  ).length;
  const knownPercent = Math.round((knownCount / glossary.length) * 100);

  const sequence = order ?? deck.map((_, i) => i);
  const finished = deck.length === 0 || pos >= deck.length;
  const safePos = Math.min(pos, Math.max(0, deck.length - 1));
  const card = deck[sequence[safePos]];

  function resetDeck() {
    setOrder(null);
    setPos(0);
    setFlipped(false);
  }

  function shuffle() {
    setOrder(shuffledOrder(deck.length));
    setPos(0);
    setFlipped(false);
  }

  function advance() {
    setFlipped(false);
    setPos(safePos + 1);
  }

  function markKnown() {
    if (!card) return;
    setKnown((prev) => ({
      ...prev,
      [cardKey(card.term, card.category)]: true,
    }));
    advance();
  }

  function resetKnown() {
    if (window.confirm("Hapus semua tanda 'hafal'? Progres hafalan mulai dari nol.")) {
      setKnown(EMPTY_KNOWN);
      resetDeck();
    }
  }

  return (
    <div className="space-y-4">
      <section className="clay p-4">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-foreground">
              Hafalan istilah
            </p>
            <p className="text-xs text-black/50">
              {knownCount}/{glossary.length} istilah sudah dihafal
            </p>
          </div>
          <span className="text-2xl font-extrabold tabular-nums text-foreground">
            {knownPercent}%
          </span>
        </div>
        <ProgressBar percent={knownPercent} barClassName="bg-emerald-500" />
      </section>

      <div className="clay p-4">
        <div className="flex flex-wrap gap-1.5">
          {glossaryCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`clay-chip px-3 py-1 text-[11px] font-semibold ${
                c === category ? "clay-chip-active" : "text-black/60"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={shuffle}
            className="clay-btn px-3 py-1.5 text-xs font-bold text-black/60"
          >
            🔀 Acak
          </button>
          <button
            type="button"
            onClick={() => {
              setHideKnown((v) => !v);
              resetDeck();
            }}
            className={`px-3 py-1.5 text-xs font-bold ${
              hideKnown ? "clay-active" : "clay-btn text-black/60"
            }`}
          >
            {hideKnown ? "✓ Sembunyikan yang hafal" : "Sembunyikan yang hafal"}
          </button>
          <button
            type="button"
            onClick={resetKnown}
            className="clay-btn ml-auto px-3 py-1.5 text-xs font-semibold text-black/55 hover:text-rose-500"
          >
            Reset hafalan
          </button>
        </div>
      </div>

      {finished && deck.length === 0 ? (
        <section className="clay p-6 text-center">
          <p className="text-3xl">🏆</p>
          <h3 className="mt-2 text-lg font-extrabold text-foreground">
            Semua kartu kategori ini sudah hafal!
          </h3>
          <p className="mt-1 text-sm text-black/60">
            Mau ulang dari awal, atau pilih kategori lain?
          </p>
          <button
            type="button"
            onClick={resetDeck}
            className="clay-active mt-4 px-5 py-2.5 text-sm font-bold"
          >
            🔁 Ulangi
          </button>
        </section>
      ) : finished ? (
        <section className="clay p-6 text-center">
          <p className="text-3xl">✅</p>
          <h3 className="mt-2 text-lg font-extrabold text-foreground">
            Selesai, {deck.length} kartu!
          </h3>
          <p className="mt-1 text-sm text-black/60">
            Terus ulang sampai jawabannya jadi refleks.
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <button
              type="button"
              onClick={resetDeck}
              className="clay-active px-5 py-2.5 text-sm font-bold"
            >
              🔁 Ulangi
            </button>
            <button
              type="button"
              onClick={shuffle}
              className="clay-btn px-5 py-2.5 text-sm font-bold text-black/60"
            >
              🔀 Acak lagi
            </button>
          </div>
        </section>
      ) : (
        card && (
          <div>
            <div className="mb-2 flex items-center justify-between px-1 text-xs font-semibold text-black/45">
              <span>
                Kartu {safePos + 1}/{deck.length}
              </span>
              {known[cardKey(card.term, card.category)] && (
                <span className="text-emerald-700">✓ sudah pernah hafal</span>
              )}
            </div>

            <div className="[perspective:1400px]">
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                aria-label="Balik kartu"
                className="relative block w-full text-left"
                style={{
                  transformStyle: "preserve-3d",
                  transition: "transform 0.5s",
                  transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  minHeight: "16rem",
                }}
              >
                <div
                  className="clay absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <span className="clay-chip px-3 py-1 text-[11px] font-semibold text-emerald-700">
                    {card.category}
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold text-foreground">
                    {card.term}
                  </h3>
                  <p className="mt-6 text-xs text-black/40">
                    Ketuk kartu untuk lihat arti
                  </p>
                </div>
                <div
                  className="clay absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <h3 className="text-sm font-bold text-emerald-700">
                    {card.term}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-black/75">
                    {card.definition}
                  </p>
                  <p className="mt-6 text-xs text-black/40">
                    Ketuk untuk balik lagi
                  </p>
                </div>
              </button>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={advance}
                className="clay-btn flex-1 px-4 py-3 text-sm font-bold text-black/60"
              >
                😅 Belum hafal
              </button>
              <button
                type="button"
                onClick={markKnown}
                className="clay-active flex-1 px-4 py-3 text-sm font-bold"
              >
                ✅ Hafal
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
