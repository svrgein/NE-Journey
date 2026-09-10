"use client";

import { useState } from "react";
import { quizzes } from "@/lib/quiz";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { ProgressBar } from "./ProgressBar";

type QuizScore = { best: number; total: number };

const QUIZ_KEY = "neteng-quiz:v1";
const EMPTY_SCORES: Record<string, QuizScore> = {};

type QuizSectionProps = {
  lessonId: string;
  lessonTitle?: string;
};

export function QuizSection({ lessonId, lessonTitle }: QuizSectionProps) {
  const questions = quizzes[lessonId] ?? [];
  const [scores, setScores] = useLocalStorage<Record<string, QuizScore>>(
    QUIZ_KEY,
    EMPTY_SCORES
  );
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  if (questions.length === 0) return null;

  const total = questions.length;
  const question = questions[index];
  const best = scores[lessonId];
  const scorePercent = Math.round((correctCount / total) * 100);

  function pick(optionIndex: number) {
    if (picked !== null) return;
    setPicked(optionIndex);
    if (optionIndex === question.answer) {
      setCorrectCount((count) => count + 1);
    }
  }

  function advance() {
    if (index + 1 >= total) {
      setScores((prev) => {
        const previousBest = prev[lessonId]?.best ?? -1;
        if (correctCount > previousBest) {
          return { ...prev, [lessonId]: { best: correctCount, total } };
        }
        return prev;
      });
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  }

  function restart() {
    setIndex(0);
    setPicked(null);
    setCorrectCount(0);
    setFinished(false);
  }

  if (finished) {
    const passed = scorePercent >= 70;
    return (
      <section className="clay mt-4 p-5">
        <div className="text-center">
          <p className="text-4xl">{passed ? "🎉" : "💪"}</p>
          <h3 className="mt-2 text-lg font-extrabold text-foreground">
            Skor kamu {correctCount}/{total}
          </h3>
          <p className="mt-1 text-sm text-black/60">
            {passed
              ? "Mantap! Materi ini sudah kamu kuasai."
              : "Belum apa-apa. Baca ulang materinya, lalu coba lagi."}
          </p>
          <div className="mx-auto mt-3 max-w-xs">
            <ProgressBar
              percent={scorePercent}
              barClassName={passed ? "bg-emerald-500" : "bg-amber-400"}
            />
          </div>
          {best && (
            <p className="mt-3 text-xs text-black/50">
              🏆 Rekor terbaik: {best.best}/{best.total}
            </p>
          )}
          <button
            type="button"
            onClick={restart}
            className="clay-active mt-4 px-5 py-2.5 text-sm font-bold"
          >
            🔁 Ulangi latihan
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="clay mt-4 p-4 sm:p-6">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-extrabold text-foreground">
            🧠 Latihan cepat
          </h3>
          <p className="text-xs text-black/50">
            {lessonTitle
              ? `Uji pemahaman: ${lessonTitle}`
              : "Uji pemahaman materi ini"}
          </p>
        </div>
        <span className="clay-chip px-3 py-1 text-[11px] font-semibold text-black/60">
          Soal {index + 1}/{total}
        </span>
      </header>

      {best && (
        <p className="mt-2 text-[11px] font-semibold text-emerald-700">
          🏆 Rekor terbaik: {best.best}/{best.total}
        </p>
      )}

      <p className="mt-4 text-sm font-semibold leading-relaxed text-foreground">
        {question.question}
      </p>

      <div className="mt-3 space-y-2">
        {question.options.map((option, i) => {
          const isAnswer = i === question.answer;
          const isPicked = i === picked;
          let className = "clay-btn text-black/70 hover:text-emerald-700";
          if (picked !== null) {
            if (isAnswer) {
              className = "clay-active";
            } else if (isPicked) {
              className =
                "rounded-2xl border border-rose-300 bg-rose-100 text-rose-700";
            } else {
              className = "clay-btn text-black/40";
            }
          }
          return (
            <button
              key={i}
              type="button"
              onClick={() => pick(i)}
              disabled={picked !== null}
              className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold ${className}`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${
                  isAnswer && picked !== null
                    ? "bg-white/25 text-white"
                    : "clay-chip text-black/50"
                }`}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="clay-sm mt-3 border-l-4 border-emerald-400 p-3 text-xs leading-relaxed text-black/70">
          <span className="font-bold">
            {picked === question.answer ? "✅ Tepat! " : "❌ Belum tepat. "}
          </span>
          {question.explanation}
        </div>
      )}

      {picked !== null && (
        <button
          type="button"
          onClick={advance}
          className="clay-active mt-3 px-5 py-2.5 text-sm font-bold"
        >
          {index + 1 >= total ? "Lihat hasil" : "Soal berikutnya →"}
        </button>
      )}
    </section>
  );
}
