"use client";

import { useState } from "react";
import type { Task } from "@/lib/roadmap";

type TaskItemProps = {
  task: Task;
  done: boolean;
  note: string;
  accent: string;
  onToggle: (id: string) => void;
  onNoteChange: (id: string, value: string) => void;
};

const accentText: Record<string, string> = {
  emerald: "text-emerald-700",
  cyan: "text-cyan-700",
  violet: "text-violet-700",
  amber: "text-amber-700",
  blue: "text-blue-700",
  rose: "text-rose-700",
};

export function TaskItem({
  task,
  done,
  note,
  accent,
  onToggle,
  onNoteChange,
}: TaskItemProps) {
  const [open, setOpen] = useState(false);
  const accentClass = accentText[accent] ?? accentText.blue;

  return (
    <li className="clay-sm p-3">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          aria-pressed={done}
          aria-label={done ? "Tandai belum selesai" : "Tandai selesai"}
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
            done ? "clay-active" : "clay-btn text-black/30"
          }`}
        >
          {done && (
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
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex w-full items-center gap-2 text-left"
          >
            <span
              className={`flex-1 text-sm font-medium transition-colors ${
                done ? "text-black/35 line-through" : "text-foreground"
              }`}
            >
              {task.title}
            </span>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className={`h-3.5 w-3.5 shrink-0 text-black/35 transition-transform ${
                open ? "rotate-180" : ""
              }`}
            >
              <path
                d="M5 8l5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {open && (
            <div className="mt-2 space-y-2">
              <p className="text-xs leading-relaxed text-black/60">
                {task.detail}
              </p>

              {task.lab && (
                <p className={`text-xs font-medium ${accentClass}`}>🎯 {task.lab}</p>
              )}

              {task.resources && task.resources.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {task.resources.map((r) => (
                    <a
                      key={r.url}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="clay-chip px-2.5 py-1 text-[11px] font-medium text-black/70 hover:text-emerald-700"
                    >
                      ↗ {r.label}
                    </a>
                  ))}
                </div>
              )}

              <textarea
                value={note}
                onChange={(e) => onNoteChange(task.id, e.target.value)}
                placeholder="Catatan lo untuk task ini..."
                rows={2}
                className="clay-inset-box w-full resize-y p-2.5 text-xs text-foreground outline-none placeholder:text-black/35"
              />
            </div>
          )}
        </div>
      </div>
    </li>
  );
}
