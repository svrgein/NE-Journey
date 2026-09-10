"use client";

import { useState } from "react";
import { DashboardSection } from "./DashboardSection";
import { SearchSection } from "./SearchSection";
import { PlanSection } from "./PlanSection";
import { MateriSection } from "./MateriSection";
import { VideoSection } from "./VideoSection";
import { FlashcardSection } from "./FlashcardSection";
import { lessons } from "@/lib/materi";

type Tab = "mulai" | "materi" | "kartu" | "rencana" | "video" | "cari";

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "mulai", label: "Mulai", icon: "🏠" },
  { id: "materi", label: "Belajar", icon: "📚" },
  { id: "kartu", label: "Kartu", icon: "🃏" },
  { id: "rencana", label: "Rencana", icon: "🗺️" },
  { id: "video", label: "Video", icon: "🎬" },
  { id: "cari", label: "Cari", icon: "🔎" },
];

const subtitles: Record<Tab, string> = {
  mulai: "Langkah kamu hari ini ada di sini.",
  materi: "33 pelajaran dengan analogi, dari Dasar ke Pro.",
  kartu: "Balik kartu, hafal istilahnya, tandai yang sudah kuasai.",
  rencana: "Jadwal 12 bulan + langkah detail. Centang biar konsisten.",
  video: "18 tontonan wajib, sudah dikurasi.",
  cari: "Ketik istilah apa pun — dijelaskan langsung.",
};

export function AppTabs() {
  const [active, setActive] = useState<Tab>("mulai");
  const [activeLessonId, setActiveLessonId] = useState(lessons[0]?.id ?? "");

  const activeTab = tabs.find((t) => t.id === active) ?? tabs[0];

  function studyLesson(lessonId: string) {
    setActiveLessonId(lessonId);
    setActive("materi");
  }

  return (
    <div className="mx-auto w-full max-w-7xl lg:flex lg:gap-7 lg:px-6 lg:py-8">
      {/* Sidebar - desktop */}
      <aside className="hidden lg:block lg:w-60 lg:shrink-0">
        <div className="clay sticky top-8 p-4">
          <div className="mb-4 px-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Network Engineer
            </p>
            <h1 className="text-lg font-extrabold leading-tight text-foreground">
              Dari Nol Sampai Kerja
            </h1>
          </div>
          <nav className="space-y-1.5">
            {tabs.map((tab) => {
              const isActive = tab.id === active;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActive(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold ${
                    isActive ? "clay-active" : "clay-btn text-black/60"
                  }`}
                >
                  <span aria-hidden>{tab.icon}</span>
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Content */}
      <main className="min-w-0 flex-1 px-4 pb-28 pt-6 lg:px-0 lg:pb-8 lg:pt-0">
        <header className="mb-5 lg:hidden">
          <p className="clay-chip mb-3 inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-black/70">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            Network Engineer Journey
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
            {activeTab.icon} {activeTab.label}
          </h1>
          <p className="mt-1 text-sm text-black/55">{subtitles[active]}</p>
        </header>

        {active === "mulai" ? (
          <DashboardSection
            onStudy={studyLesson}
            onGoJadwal={() => setActive("rencana")}
          />
        ) : active === "materi" ? (
          <MateriSection activeId={activeLessonId} onSelect={setActiveLessonId} />
        ) : active === "kartu" ? (
          <FlashcardSection />
        ) : active === "rencana" ? (
          <PlanSection />
        ) : active === "video" ? (
          <VideoSection />
        ) : (
          <SearchSection />
        )}

        <footer className="mt-10 text-center text-xs text-black/40">
          Satu hari satu langkah. Konsistensi mengalahkan intensitas. 🚀
        </footer>
      </main>

      {/* Bottom navigation - mobile */}
      <nav className="fixed inset-x-0 bottom-0 z-50 lg:hidden">
        <div className="clay mx-3 mb-3 flex items-center gap-0.5 p-1.5">
          {tabs.map((tab) => {
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                className={`flex flex-1 flex-col items-center gap-0.5 rounded-2xl px-1 py-2 text-[10px] font-semibold ${
                  isActive ? "clay-active" : "text-black/55"
                }`}
              >
                <span className="text-base leading-none" aria-hidden>
                  {tab.icon}
                </span>
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
