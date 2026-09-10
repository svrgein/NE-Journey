"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

export function useLocalStorage<T>(storageKey: string, initial: T) {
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

  const raw = useSyncExternalStore(subscribe, getSnapshot, () => "");

  const value = useMemo<T>(() => {
    if (!raw) return initial;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return initial;
    }
  }, [raw, initial]);

  const setValue = useCallback(
    (updater: T | ((prev: T) => T)) => {
      const stored = window.localStorage.getItem(storageKey);
      let current = initial;
      if (stored) {
        try {
          current = JSON.parse(stored) as T;
        } catch {
          current = initial;
        }
      }
      const next =
        typeof updater === "function"
          ? (updater as (prev: T) => T)(current)
          : updater;
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      window.dispatchEvent(new Event(storageKey));
    },
    [storageKey, initial]
  );

  return [value, setValue] as const;
}
