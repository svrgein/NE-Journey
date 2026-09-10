"use client";

import { useMemo, useState } from "react";
import { glossary, glossaryCategories } from "@/lib/glossary";

export function GlossarySection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossary
      .filter((t) => category === "Semua" || t.category === category)
      .filter(
        (t) =>
          q === "" ||
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q)
      )
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [query, category]);

  return (
    <div>
      <div className="clay mb-4 p-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari istilah... contoh: subnet, VLAN, DNS"
          className="clay-inset-box mb-3 w-full px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-black/35"
        />

        <div className="flex flex-wrap gap-1.5">
          {glossaryCategories.map((cat) => {
            const isActive = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 text-xs font-semibold ${
                  isActive
                    ? "clay-chip-active"
                    : "clay-chip text-black/60 hover:text-emerald-700"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mb-3 px-1 text-xs text-black/40">
        {filtered.length} istilah ditemukan
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((t) => (
          <div
            key={`${t.term}-${t.category}`}
            className="clay-sm p-4"
          >
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-foreground">{t.term}</h3>
              <span className="clay-chip shrink-0 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                {t.category}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-black/65">
              {t.definition}
            </p>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-8 text-center text-sm text-black/40">
          Nggak ada istilah yang cocok. Coba kata kunci lain.
        </p>
      )}
    </div>
  );
}
