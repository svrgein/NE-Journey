"use client";

import { videoStageOrder, videos } from "@/lib/videos";

const stageAccent: Record<string, string> = {
  Dasar: "text-emerald-700",
  Menengah: "text-cyan-700",
  Pro: "text-violet-700",
};

export function VideoSection() {
  return (
    <div>
      <div className="clay mb-5 p-4 text-sm">
        <p className="font-semibold text-foreground">🎬 Cara pakai tab ini</p>
        <p className="mt-1 text-xs leading-relaxed text-black/60">
          Tonton sesuai urutan level. Jangan binge — tonton satu, langsung
          praktik di lab, baru lanjut. Video cuma mempercepat paham; yang bikin
          jago adalah praktiknya.
        </p>
      </div>

      <div className="space-y-5">
        {videoStageOrder.map((stage) => {
          const items = videos.filter((v) => v.stage === stage);
          if (items.length === 0) return null;
          return (
            <section key={stage}>
              <h2 className="mb-2 flex items-center gap-2 text-sm font-bold text-foreground">
                <span
                  className={`clay-chip px-2.5 py-0.5 text-[11px] font-bold ${
                    stageAccent[stage] ?? stageAccent.Dasar
                  }`}
                >
                  {stage}
                </span>
                {stage === "Dasar"
                  ? "Pondasi — wajib di awal"
                  : stage === "Menengah"
                    ? "Bisa kerja — bangun skill"
                    : "Pro — pembeda kamu"}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {items.map((v) => (
                  <a
                    key={v.id}
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clay-sm group flex flex-col p-4 transition-transform hover:-translate-y-0.5"
                  >
                    <div className="mb-1 flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-foreground">
                        {v.title}
                      </h3>
                      <span className="mt-0.5 shrink-0 text-black/30 transition-colors group-hover:text-rose-500">
                        ▶
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-black/50">
                      {v.channel}
                    </p>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-black/70">
                      {v.why}
                    </p>
                    <p className="mt-2 text-[11px] font-semibold text-emerald-700">
                      {v.levelNote}
                    </p>
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
