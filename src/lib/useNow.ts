"use client";

import { useEffect, useState } from "react";

/** The time, or 0 until the page is running in the browser. */
export function useNow(everyMs = 60_000): number {
  const [now, setNow] = useState(0);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), everyMs);
    return () => clearInterval(id);
  }, [everyMs]);
  return now;
}

/** "today", "tomorrow", "in 7 days". */
export function dueWords(due: number, now: number): string {
  const day = (ms: number) => {
    const d = new Date(ms);
    return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
  };
  const n = day(due) - day(now);
  return n <= 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`;
}
