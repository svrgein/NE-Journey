"use client";

import { useState } from "react";
import { TimelineSection } from "./TimelineSection";
import { RoadmapTracker } from "./RoadmapTracker";

export function PlanSection() {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div className="space-y-5">
      <TimelineSection />

      <div className="clay p-4">
        <button
          type="button"
          onClick={() => setShowDetail((v) => !v)}
          className="flex w-full items-center justify-between gap-3 text-left"
        >
          <span>
            <span className="block text-sm font-bold text-foreground">
              Langkah detail (6 fase, 35 tugas)
            </span>
            <span className="block text-xs text-black/50">
              Checklist rinci tiap fase — buka kalau butuh detail.
            </span>
          </span>
          <span className="clay-chip shrink-0 px-3 py-1 text-xs font-semibold text-emerald-700">
            {showDetail ? "Tutup" : "Buka"}
          </span>
        </button>
      </div>

      {showDetail && <RoadmapTracker embedded />}
    </div>
  );
}
