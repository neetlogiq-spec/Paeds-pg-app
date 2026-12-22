"use client";

import { useSyncExternalStore } from "react";
import { emptyProgress, parseProgress, type Progress } from "./progress";

// One copy of the resident's progress, saved in this browser and kept in step
// across tabs. If storage is blocked (private browsing), it lasts for the visit.

const KEY = "paedspg:progress";
const EMPTY = emptyProgress();
let current: Progress | null = null;
const listeners = new Set<() => void>();

function read(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return (raw && parseProgress(JSON.parse(raw))) || emptyProgress();
  } catch {
    return emptyProgress();
  }
}

export function getProgress(): Progress {
  if (!current) current = read();
  return current;
}

export function updateProgress(change: (p: Progress) => Progress): void {
  current = change(getProgress());
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Storage full or blocked: keep going in memory.
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void): () => void {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    current = read();
    l();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getProgress, () => EMPTY);
}
