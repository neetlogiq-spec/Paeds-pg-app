// A timed OSCE-style circuit: N stations, a fixed time at each, answers
// checked against the model answers only at the end.

import type { Mark } from "./progress";

export interface Exam {
  stations: string[];
  minutes: number;
  /** Station on screen while running. */
  at: number;
  /** When the current station ends (ms). */
  endsAt: number;
  phase: "run" | "mark" | "done";
  answers: Record<string, string[]>;
  marks: Record<string, (Mark | null)[]>;
}

export function startExam(stations: string[], minutes: number, now: number): Exam {
  return { stations, minutes, at: 0, endsAt: now + minutes * 60_000, phase: "run", answers: {}, marks: {} };
}

/** Moves on by one station; after the last, to marking. */
export function nextStation(e: Exam, now: number): Exam {
  if (e.phase !== "run") return e;
  if (e.at + 1 >= e.stations.length) return { ...e, phase: "mark" };
  return { ...e, at: e.at + 1, endsAt: now + e.minutes * 60_000 };
}

/** Catches up with the clock. The bell keeps ringing even if the page was closed. */
export function tick(e: Exam, now: number): Exam {
  let x = e;
  while (x.phase === "run" && now >= x.endsAt) x = nextStation(x, x.endsAt);
  return x;
}

export function parseExam(raw: unknown): Exam | null {
  const e = raw as Exam | null;
  const ok =
    e !== null &&
    typeof e === "object" &&
    Array.isArray(e.stations) &&
    e.stations.length > 0 &&
    e.stations.every((s) => typeof s === "string") &&
    typeof e.minutes === "number" &&
    typeof e.endsAt === "number" &&
    Number.isInteger(e.at) &&
    e.at >= 0 &&
    e.at < e.stations.length &&
    ["run", "mark", "done"].includes(e.phase) &&
    typeof e.answers === "object" &&
    e.answers !== null &&
    typeof e.marks === "object" &&
    e.marks !== null;
  return ok ? e : null;
}

/** Picks stations so that every chosen module is used as evenly as possible. */
export function pickStations<T extends { slug: string; module: string }>(cases: readonly T[], n: number, random = Math.random): string[] {
  const groups = new Map<string, T[]>();
  const shuffled = [...cases];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  for (const c of shuffled) groups.set(c.module, [...(groups.get(c.module) ?? []), c]);
  const out: string[] = [];
  const queues = [...groups.values()];
  while (out.length < n && queues.some((q) => q.length)) {
    for (const q of queues) {
      const c = q.shift();
      if (c && out.length < n) out.push(c.slug);
    }
  }
  return out;
}

export function clock(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
