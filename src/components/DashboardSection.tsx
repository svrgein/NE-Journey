"use client";

import { lessons } from "@/lib/materi";
import { timeline } from "@/lib/timeline";
import { useLocalProgress } from "@/lib/useRoadmapProgress";
import { ProgressBar } from "./ProgressBar";

type DashboardSectionProps = {
  onStudy: (lessonId: string) => void;
  onGoJadwal: () => void;
};

const lessonMap = Object.fromEntries(lessons.map((l) => [l.id, l]));
const timelineIds = timeline.map((m) => m.id);

export function DashboardSection({ onStudy, onGoJadwal }: DashboardSectionProps) {
  const { done, toggleTask, percent, completedCount } = useLocalProgress(
    "neteng-timeline:v1",
    timelineIds
  );

  const currentIndex = timeline.findIndex((m) => !done[m.id]);
  const current = currentIndex === -1 ? null : timeline[currentIndex];
  const next = currentIndex >= 0 ? timeline[currentIndex + 1] : null;
  const allDone = currentIndex === -1;
  const currentLessons = current
    ? current.materi.map((id) => lessonMap[id]).filter(Boolean)
    : [];

  return (
    <div className="space-y-5">
      {/* Langkah hari ini */}
      {current && (
        <section className="clay p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            👉 Langkah kamu sekarang
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-foreground">
            Bulan {current.month}: {current.title}
          </h2>
          <p className="mt-1 text-sm text-black/60">{current.focus}</p>

          <div className="clay-inset-box mt-3 p-3">
            <p className="text-xs font-semibold text-black/70">
              🎯 Target: {current.target}
            </p>
            {current.milestone && (
              <p className="mt-1 text-xs font-semibold text-amber-700">
                🏁 {current.milestone}
              </p>
            )}
          </div>

          {currentLessons.length > 0 && (
            <div className="mt-3">
              <p className="mb-1.5 text-xs font-semibold text-black/50">
                Materi yang perlu dipelajari:
              </p>
              <div className="flex flex-wrap gap-2">
                {currentLessons.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onStudy(l.id)}
                    className="clay-chip px-3 py-1.5 text-xs font-semibold text-black/70 hover:text-emerald-700"
                  >
                    {l.icon} {l.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-3">
            {currentLessons.length > 0 ? (
              <button
                type="button"
                onClick={() => onStudy(currentLessons[0].id)}
                className="clay-active px-5 py-2.5 text-sm font-bold"
              >
                📖 Mulai belajar sekarang
              </button>
            ) : (
              <button
                type="button"
                onClick={onGoJadwal}
                className="clay-active px-5 py-2.5 text-sm font-bold"
              >
                📅 Lihat cara selesaikan bulan ini
              </button>
            )}
            <button
              type="button"
              onClick={() => toggleTask(current.id)}
              className="clay-btn px-5 py-2.5 text-sm font-bold text-black/60"
            >
              ✓ Tandai bulan ini selesai
            </button>
          </div>
        </section>
      )}

      {allDone && (
        <section className="clay p-5">
          <h2 className="text-xl font-extrabold text-foreground">
            🎉 Semua 12 bulan kelar!
          </h2>
          <p className="mt-1 text-sm text-black/60">
            Sekarang fokus ke CCNA/CCNP, cloud/security, dan pengalaman kerja.
            Ini fase jadi pro — jalan terus.
          </p>
        </section>
      )}

      {/* Setelah ini */}
      {next && (
        <section className="clay-sm p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-black/40">
            Setelah ini
          </p>
          <p className="mt-1 text-sm font-semibold text-foreground">
            Bulan {next.month}: {next.title}
          </p>
          <p className="text-xs text-black/55">{next.focus}</p>
        </section>
      )}

      {/* Progress */}
      <section className="clay p-5">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-sm font-bold text-foreground">Progress kamu</p>
            <p className="text-xs text-black/50">
              {completedCount}/{timeline.length} bulan selesai
            </p>
          </div>
          <span className="text-2xl font-extrabold text-foreground">
            {percent}%
          </span>
        </div>
        <ProgressBar percent={percent} barClassName="bg-emerald-500" />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {timeline.map((m) => (
            <span
              key={m.id}
              className={`flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold ${
                done[m.id]
                  ? "clay-active"
                  : m.id === current?.id
                    ? "clay-chip text-emerald-700"
                    : "clay-chip text-black/40"
              }`}
            >
              {m.month}
            </span>
          ))}
        </div>
      </section>

      {/* Cara pakai */}
      <section className="clay-sm p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-black/40">
          Cara pakai app ini
        </p>
        <ol className="mt-2 space-y-1.5 text-sm text-black/70">
          <li>
            <strong>1.</strong> Buka halaman <strong>Mulai</strong> ini — lihat
            langkah kamu.
          </li>
          <li>
            <strong>2.</strong> Klik <strong>Belajar</strong> → baca materi &
            tonton video.
          </li>
          <li>
            <strong>3.</strong> Praktik di lab, lalu <strong>centang</strong> di
            Jadwal.
          </li>
          <li>
            <strong>4.</strong> Besok ulang lagi. Satu langkah sehari cukup.
          </li>
        </ol>
        <p className="mt-2 text-xs text-black/50">
          Bingung istilah? Buka tab <strong>Cari</strong> — dijelaskan langsung.
        </p>
      </section>
    </div>
  );
}
