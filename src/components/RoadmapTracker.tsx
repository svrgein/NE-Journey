"use client";

import { phases } from "@/lib/roadmap";
import { useRoadmapProgress } from "@/lib/useRoadmapProgress";
import { PhaseCard } from "./PhaseCard";
import { ProgressBar } from "./ProgressBar";

export function RoadmapTracker({ embedded = false }: { embedded?: boolean }) {
  const { done, notes, toggleTask, setNote, reset, completedCount, percent } =
    useRoadmapProgress();

  return (
    <div>
      <div
        className={
          embedded
            ? "clay mb-5 p-4"
            : "clay sticky top-3 z-10 mb-6 p-4"
        }
      >
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Progress keseluruhan
            </p>
            <p className="text-xs text-black/50">{completedCount} task selesai</p>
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

      <div className="space-y-4">
        {phases.map((phase) => (
          <PhaseCard
            key={phase.id}
            phase={phase}
            done={done}
            notes={notes}
            onToggle={toggleTask}
            onNoteChange={setNote}
          />
        ))}
      </div>
    </div>
  );
}
