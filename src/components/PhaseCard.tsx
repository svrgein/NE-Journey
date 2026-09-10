"use client";

import type { PhaseWithTasks } from "@/lib/roadmap";
import { ProgressBar } from "./ProgressBar";
import { TaskItem } from "./TaskItem";

type PhaseCardProps = {
  phase: PhaseWithTasks;
  done: Record<string, boolean>;
  notes: Record<string, string>;
  onToggle: (id: string) => void;
  onNoteChange: (id: string, value: string) => void;
};

const accentBar: Record<string, string> = {
  emerald: "bg-emerald-500",
  cyan: "bg-cyan-500",
  violet: "bg-violet-500",
  amber: "bg-amber-500",
  blue: "bg-blue-500",
  rose: "bg-rose-500",
};

const accentBubble: Record<string, string> = {
  emerald: "from-emerald-200 to-emerald-400",
  cyan: "from-cyan-200 to-cyan-400",
  violet: "from-violet-200 to-violet-400",
  amber: "from-amber-200 to-amber-400",
  blue: "from-blue-200 to-blue-400",
  rose: "from-rose-200 to-rose-400",
};

export function PhaseCard({
  phase,
  done,
  notes,
  onToggle,
  onNoteChange,
}: PhaseCardProps) {
  const completed = phase.tasks.filter((t) => done[t.id]).length;
  const total = phase.tasks.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const isComplete = completed === total;

  return (
    <section className="clay p-4 sm:p-5">
      <header className="mb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl shadow-[inset_2px_2px_5px_rgba(255,255,255,0.8),inset_-2px_-2px_5px_rgba(163,177,198,0.3)] ${
                accentBubble[phase.accent] ?? accentBubble.blue
              }`}
              aria-hidden
            >
              {phase.emoji}
            </span>
            <div>
              <h2 className="text-base font-semibold text-foreground">
                {phase.order}. {phase.title}
              </h2>
              <p className="text-xs font-medium text-black/50">{phase.period}</p>
            </div>
          </div>
          <span
            className={`shrink-0 px-3 py-1 text-xs font-semibold ${
              isComplete
                ? "clay-active"
                : "clay-chip text-black/60"
            }`}
          >
            {completed}/{total}
          </span>
        </div>

        <p className="mt-2 text-xs text-black/60">🎯 {phase.goal}</p>

        <ProgressBar
          percent={percent}
          className="mt-3"
          barClassName={accentBar[phase.accent] ?? accentBar.blue}
        />
      </header>

      <ul className="space-y-2.5">
        {phase.tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            accent={phase.accent}
            done={!!done[task.id]}
            note={notes[task.id] ?? ""}
            onToggle={onToggle}
            onNoteChange={onNoteChange}
          />
        ))}
      </ul>
    </section>
  );
}
