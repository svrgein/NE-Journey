"use client";

import { useMemo, useState } from "react";
import { lessons } from "@/lib/materi";
import type { Lesson } from "@/lib/materi";
import { glossary } from "@/lib/glossary";
import { videos } from "@/lib/videos";
import { LessonView } from "./LessonView";

function lessonHaystack(lesson: Lesson): string {
  const parts: string[] = [lesson.title, lesson.subtitle, lesson.tag];
  for (const block of lesson.blocks) {
    if (block.type === "text" || block.type === "tip" || block.type === "diagram") {
      parts.push(block.content);
    } else if (block.type === "list") {
      parts.push(block.items.join(" "));
    } else if (block.type === "table") {
      parts.push([...block.headers, ...block.rows.flat()].join(" "));
    }
  }
  return parts.join(" ").toLowerCase();
}

const suggestions = ["subnet", "VLAN", "DNS", "OSPF", "firewall", "TCP", "NAT", "IPv6"];

export function SearchSection() {
  const [query, setQuery] = useState("");
  const [openLesson, setOpenLesson] = useState<string | null>(null);

  const q = query.trim().toLowerCase();

  const matchedLessons = useMemo(() => {
    if (!q) return [];
    return lessons.filter((l) => lessonHaystack(l).includes(q));
  }, [q]);

  const matchedTerms = useMemo(() => {
    if (!q) return [];
    return glossary
      .filter(
        (t) =>
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q)
      )
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [q]);

  const matchedVideos = useMemo(() => {
    if (!q) return [];
    return videos.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.channel.toLowerCase().includes(q) ||
        v.why.toLowerCase().includes(q)
    );
  }, [q]);

  const total = matchedLessons.length + matchedTerms.length + matchedVideos.length;

  return (
    <div>
      <div className="clay mb-5 p-4">
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari apa aja... subnet, VLAN, BGP, firewall, DNS"
          className="clay-inset-box w-full px-4 py-3 text-sm text-foreground outline-none placeholder:text-black/35"
        />
        {!q && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="clay-chip px-3 py-1 text-xs font-semibold text-black/60 hover:text-emerald-700"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {q && (
        <p className="mb-3 px-1 text-xs text-black/45">
          {total} hasil untuk &ldquo;{query}&rdquo;
        </p>
      )}

      {q && total === 0 && (
        <div className="clay-sm p-6 text-center text-sm text-black/50">
          Belum ada yang cocok. Coba kata kunci lain, atau tanya ke chat gua ya.
        </div>
      )}

      {matchedTerms.length > 0 && (
        <section className="mb-5">
          <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-black/40">
            📖 Istilah ({matchedTerms.length})
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {matchedTerms.map((t) => (
              <div key={`${t.term}-${t.category}`} className="clay-sm p-4">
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
        </section>
      )}

      {matchedLessons.length > 0 && (
        <section className="mb-5">
          <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-black/40">
            📚 Materi ({matchedLessons.length})
          </h2>
          <div className="space-y-2">
            {matchedLessons.map((l) => {
              const isOpen = openLesson === l.id;
              return (
                <div key={l.id} className="clay-sm p-4">
                  <button
                    type="button"
                    onClick={() => setOpenLesson(isOpen ? null : l.id)}
                    className="flex w-full items-center gap-3 text-left"
                  >
                    <span className="clay-chip flex h-9 w-9 shrink-0 items-center justify-center text-lg">
                      {l.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-foreground">
                        {l.title}
                      </span>
                      <span className="block text-xs text-black/50">
                        {l.subtitle}
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-emerald-700">
                      {isOpen ? "Tutup" : "Buka"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="mt-3">
                      <LessonView lesson={l} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {matchedVideos.length > 0 && (
        <section className="mb-5">
          <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-black/40">
            🎬 Video ({matchedVideos.length})
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {matchedVideos.map((v) => (
              <a
                key={v.id}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-sm p-4 hover:-translate-y-0.5"
              >
                <h3 className="text-sm font-bold text-foreground">{v.title}</h3>
                <p className="text-xs font-semibold text-black/50">{v.channel}</p>
                <p className="mt-1 text-xs text-black/65">{v.why}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      {!q && (
        <div className="clay-sm p-6 text-center text-sm text-black/50">
          Ketik istilah apa pun di atas. Gua jelasin langsung — nggak perlu
          buka Google lagi. 🔎
        </div>
      )}
    </div>
  );
}
