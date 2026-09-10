"use client";

import { lessons } from "@/lib/materi";
import { timeline } from "@/lib/timeline";
import { useLocalProgress } from "@/lib/useRoadmapProgress";
import { ProgressBar } from "./ProgressBar";

const lessonTitle: Record<string, string> = Object.fromEntries(
  lessons.map((l) => [l.id, `${l.icon} ${l.title}`])
);

const timelineIds = timeline.map((m) => m.id);

export function TimelineSection() {
  const { done, toggleTask, reset, completedCount, percent } = useLocalProgress(
    "neteng-timeline:v1",
    timelineIds
  );

  return (
    <div>
      <div className="clay mb-5 p-4">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Perjalanan 12 Bulan
            </p>
            <p className="text-xs text-black/50">
              {completedCount} dari {timeline.length} bulan kelar
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-extrabold tabular-nums text-foreground">
              {percent}%
            </span>
            <button
              type="button"
              onClick={reset}
              className="clay-btn px-3 py-1.5 text-xs font-semibold text-black/55 hover:text-rose-500"
            >
              Reset
            </button>
          </div>
        </div>
        <ProgressBar percent={percent} barClassName="bg-emerald-500" />
      </div>

      <ol className="relative space-y-3 border-l-2 border-black/10 pl-6">
        {timeline.map((m) => {
          const isDone = !!done[m.id];
          return (
            <li key={m.id} className="relative">
              <span
                className={`absolute -left-[31px] flex h-8 w-8 items-center justify-center rounded-2xl text-[11px] font-bold ${
                  isDone ? "clay-active" : "clay-chip text-black/50"
                }`}
              >
                {isDone ? "✓" : m.month}
              </span>

              <div className="clay-sm p-4">
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleTask(m.id)}
                    aria-pressed={isDone}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
                      isDone ? "clay-active" : "clay-btn text-black/30"
                    }`}
                  >
                    {isDone && (
                      <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5">
                        <path
                          d="M5 10.5l3.2 3.2L15 7"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="clay-chip px-2.5 py-0.5 text-[11px] font-semibold text-black/55">
                        Bulan {m.month}
                      </span>
                      <h3
                        className={`text-sm font-semibold ${
                          isDone ? "text-black/35 line-through" : "text-foreground"
                        }`}
                      >
                        {m.title}
                      </h3>
                    </div>

                    <p className="mt-1.5 text-xs text-black/55">{m.focus}</p>

                    {m.materi.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.materi.map((id) => (
                          <span
                            key={id}
                            className="clay-chip px-2.5 py-0.5 text-[11px] font-medium text-emerald-700"
                          >
                            {lessonTitle[id] ?? id}
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="mt-2 text-xs font-medium text-black/70">
                      🎯 {m.target}
                    </p>

                    {m.milestone && (
                      <p className="mt-1 text-xs font-semibold text-amber-700">
                        🏁 {m.milestone}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="clay mt-6 p-4 text-sm">
        <p className="font-semibold text-foreground">
          Setelah 12 bulan: Tahun 2–3 (sambil kerja)
        </p>
        <p className="mt-1 text-xs leading-relaxed text-black/60">
          Di sinilah lo jadi <strong>pro</strong>: ambil CCNA/CCNP, spesialisasi
          cloud atau security, dan bangun pengalaman nyata. Satu-satunya cara
          gagal adalah berhenti di tengah.
        </p>
      </div>
    </div>
  );
}
