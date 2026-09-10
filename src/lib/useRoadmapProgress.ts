"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { allTaskIds } from "@/lib/roadmap";

type ProgressState = {
  done: Record<string, boolean>;
  notes: Record<string, string>;
};

const emptyState: ProgressState = { done: {}, notes: {} };

function parse(raw: string | null): ProgressState {
  if (!raw) return emptyState;
  try {
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      done: parsed.done ?? {},
      notes: parsed.notes ?? {},
    };
  } catch {
    return emptyState;
  }
}

function getServerSnapshot(): string {
  return "";
}

function write(storageKey: string, next: ProgressState) {
  window.localStorage.setItem(storageKey, JSON.stringify(next));
  window.dispatchEvent(new Event(storageKey));
}

export function useLocalProgress(storageKey: string, ids: string[]) {
  const subscribe = useCallback(
    (callback: () => void) => {
      const handler = () => callback();
      window.addEventListener("storage", handler);
      window.addEventListener(storageKey, handler);
      return () => {
        window.removeEventListener("storage", handler);
        window.removeEventListener(storageKey, handler);
      };
    },
    [storageKey]
  );

  const getSnapshot = useCallback(
    () => window.localStorage.getItem(storageKey) ?? "",
    [storageKey]
  );

  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const state = useMemo(() => parse(raw), [raw]);

  const toggleTask = useCallback(
    (id: string) => {
      const current = parse(window.localStorage.getItem(storageKey));
      write(storageKey, {
        ...current,
        done: { ...current.done, [id]: !current.done[id] },
      });
    },
    [storageKey]
  );

  const setNote = useCallback(
    (id: string, value: string) => {
      const current = parse(window.localStorage.getItem(storageKey));
      write(storageKey, {
        ...current,
        notes: { ...current.notes, [id]: value },
      });
    },
    [storageKey]
  );

  const reset = useCallback(() => {
    if (
      window.confirm("Yakin mau reset semua progress? Ini nggak bisa dibalikin.")
    ) {
      write(storageKey, emptyState);
    }
  }, [storageKey]);

  const completedCount = useMemo(
    () => ids.filter((id) => state.done[id]).length,
    [ids, state.done]
  );
  const percent =
    ids.length === 0 ? 0 : Math.round((completedCount / ids.length) * 100);

  return {
    done: state.done,
    notes: state.notes,
    toggleTask,
    setNote,
    reset,
    completedCount,
    percent,
  };
}

const ROADMAP_KEY = "neteng-roadmap:v1";

export function useRoadmapProgress() {
  return useLocalProgress(ROADMAP_KEY, allTaskIds);
}
