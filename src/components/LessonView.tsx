"use client";

import type { Lesson, LessonBlock } from "@/lib/materi";

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "text":
      return (
        <p className="text-sm leading-relaxed text-black/75">{block.content}</p>
      );
    case "list":
      return (
        <ul className="space-y-1.5">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex gap-2 text-sm leading-relaxed text-black/75"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "diagram":
      return (
        <pre className="overflow-x-auto rounded-2xl bg-[#232839] p-4 text-[12px] leading-relaxed text-emerald-300 shadow-[8px_8px_18px_rgba(163,177,198,0.5),-6px_-6px_14px_rgba(255,255,255,0.7)]">
          <code className="whitespace-pre font-mono">{block.content}</code>
        </pre>
      );
    case "tip":
      return (
        <div className="clay-sm border-l-4 border-amber-400 p-3 text-sm leading-relaxed text-amber-900">
          <span className="font-semibold">💡 Catatan: </span>
          {block.content}
        </div>
      );
    case "table":
      return (
        <div className="clay-inset-box overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-black/5">
                  {block.headers.map((h) => (
                    <th
                      key={h}
                      className="whitespace-nowrap px-3 py-2 text-xs font-bold text-foreground"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, i) => (
                  <tr key={i} className="border-t border-black/5">
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className="px-3 py-2 align-top text-xs text-black/75"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
  }
}

type LessonViewProps = {
  lesson: Lesson;
  isRead?: boolean;
  onToggleRead?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
};

export function LessonView({
  lesson,
  isRead = false,
  onToggleRead,
  hasPrev = false,
  hasNext = false,
  onPrev,
  onNext,
}: LessonViewProps) {
  const showFooter = onToggleRead || onPrev || onNext;

  return (
    <article className="clay p-4 sm:p-6">
      <header className="mb-4 border-b border-black/5 pb-4">
        <div className="flex items-center gap-3">
          <span className="clay-sm flex h-11 w-11 shrink-0 items-center justify-center text-2xl">
            {lesson.icon}
          </span>
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-foreground">{lesson.title}</h2>
            <p className="text-xs text-black/50">{lesson.subtitle}</p>
          </div>
          <span className="clay-chip ml-auto shrink-0 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            {lesson.tag}
          </span>
        </div>
      </header>

      <div className="space-y-3">
        {lesson.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>

      {showFooter && (
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-black/5 pt-4">
          <button
            type="button"
            onClick={onPrev}
            disabled={!hasPrev}
            className={`clay-btn px-4 py-2 text-xs font-bold text-black/60 ${
              hasPrev ? "" : "cursor-not-allowed opacity-40"
            }`}
          >
            ← Sebelumnya
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            className={`clay-btn px-4 py-2 text-xs font-bold text-black/60 ${
              hasNext ? "" : "cursor-not-allowed opacity-40"
            }`}
          >
            Berikutnya →
          </button>
          {onToggleRead && (
            <button
              type="button"
              onClick={onToggleRead}
              className={`ml-auto px-4 py-2 text-xs font-bold ${
                isRead ? "clay-active" : "clay-btn text-black/60"
              }`}
            >
              {isRead ? "✓ Sudah dibaca" : "Tandai sudah dibaca"}
            </button>
          )}
        </div>
      )}
    </article>
  );
}
