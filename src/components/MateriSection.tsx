"use client";

import { useRef, useState } from "react";
import {
  lessons,
  lessonLevels,
  lessonLevelOrder,
  type LessonLevel,
} from "@/lib/materi";
import { useLocalProgress } from "@/lib/useRoadmapProgress";
import { LessonView } from "./LessonView";
import { QuizSection } from "./QuizSection";
import { ProgressBar } from "./ProgressBar";

type MateriSectionProps = {
  activeId: string;
  onSelect: (id: string) => void;
};

function levelOf(id: string): LessonLevel {
  return lessonLevels[id] ?? "Dasar";
}

const lessonIds = lessons.map((l) => l.id);

export function MateriSection({ activeId, onSelect }: MateriSectionProps) {
  const active = lessons.find((l) => l.id === activeId) ?? lessons[0];
  const contentRef = useRef<HTMLDivElement>(null);

  const [level, setLevel] = useState<LessonLevel>(() => levelOf(activeId));
  const [lastActiveId, setLastActiveId] = useState(activeId);

  // Sinkronkan level kalau pelajaran aktif berubah dari luar (mis. dashboard)
  if (activeId !== lastActiveId) {
    setLastActiveId(activeId);
    const nextLevel = levelOf(activeId);
    if (nextLevel !== level) setLevel(nextLevel);
  }

  const { done: read, toggleTask: toggleRead } = useLocalProgress(
    "neteng-materi-read:v1",
    lessonIds
  );
  const readCount = lessons.filter((l) => read[l.id]).length;
  const readPercent = Math.round((readCount / lessons.length) * 100);

  const items = lessons.filter((l) => levelOf(l.id) === level);
  const index = lessons.findIndex((l) => l.id === active.id);
  const prev = index > 0 ? lessons[index - 1] : null;
  const next = index < lessons.length - 1 ? lessons[index + 1] : null;

  function go(id: string) {
    onSelect(id);
    setLevel(levelOf(id));
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr] lg:items-start lg:gap-5">
      {/* Kiri: pilih level + daftar pelajaran */}
      <div className="clay mb-5 p-3 lg:sticky lg:top-3 lg:mb-0">
        <div className="mb-3">
          <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-black/50">
            <span>
              {readCount}/{lessons.length} materi terbaca
            </span>
            <span>{readPercent}%</span>
          </div>
          <ProgressBar percent={readPercent} barClassName="bg-emerald-500" />
        </div>

        <div className="mb-3 flex gap-1.5">
          {lessonLevelOrder.map((lvl) => {
            const count = lessons.filter((l) => levelOf(l.id) === lvl).length;
            const isActive = lvl === level;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevel(lvl)}
                className={`flex-1 rounded-xl px-1.5 py-2 text-[11px] font-bold ${
                  isActive ? "clay-active" : "clay-btn text-black/55"
                }`}
              >
                {lvl}
                <span
                  className={`ml-1 font-semibold ${
                    isActive ? "text-white/70" : "text-black/40"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <ul className="space-y-1.5">
          {items.map((lesson, i) => {
            const isActive = lesson.id === active?.id;
            const isRead = !!read[lesson.id];
            return (
              <li key={lesson.id}>
                <button
                  type="button"
                  onClick={() => go(lesson.id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left ${
                    isActive ? "clay-active" : "clay-btn"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${
                      isActive
                        ? "bg-white/25 text-white"
                        : isRead
                          ? "bg-emerald-500/15 text-emerald-600"
                          : "clay-chip text-black/50"
                    }`}
                  >
                    {isRead ? "✓" : i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block truncate text-xs font-bold ${
                        isActive ? "text-white" : "text-foreground"
                      }`}
                    >
                      {lesson.title}
                    </span>
                    <span
                      className={`block truncate text-[11px] ${
                        isActive ? "text-white/70" : "text-black/45"
                      }`}
                    >
                      {lesson.subtitle}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Kanan: isi materi */}
      <div ref={contentRef} className="min-w-0 scroll-mt-4">
        {active && (
          <>
            <LessonView
              key={active.id}
              lesson={active}
              isRead={!!read[active.id]}
              onToggleRead={() => toggleRead(active.id)}
              hasPrev={!!prev}
              hasNext={!!next}
              onPrev={() => prev && go(prev.id)}
              onNext={() => next && go(next.id)}
            />
            <QuizSection
              key={`quiz-${active.id}`}
              lessonId={active.id}
              lessonTitle={active.title}
            />
          </>
        )}
      </div>
    </div>
  );
}
