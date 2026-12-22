// What a resident has done, kept only on their own device. Pure functions, so
// the scheduling rules can be tested without a browser.

import type { ModuleSlug } from "./types";

/** 0 missed, 1 partly, 2 got it. */
export type Mark = 0 | 1 | 2;

export interface CaseProgress {
  /** Marks for the attempt in progress; empty when none is open. */
  open: (Mark | null)[];
  /** Marks from the last finished attempt. */
  last: Mark[];
  /** Position in INTERVAL_DAYS. */
  box: number;
  runs: number;
  /** When it was last finished, and when it should come back (ms). */
  at: number;
  due: number;
  star: boolean;
  note: string;
}

export interface Progress {
  v: 1;
  cases: Record<string, CaseProgress>;
  drills: Record<string, { n: number; ok: number }>;
}

export const INTERVAL_DAYS = [1, 3, 7, 21, 60];
const DAY = 86_400_000;

export const emptyProgress = (): Progress => ({ v: 1, cases: {}, drills: {} });
export const emptyCase = (): CaseProgress => ({ open: [], last: [], box: 0, runs: 0, at: 0, due: 0, star: false, note: "" });

export function caseOf(p: Progress, slug: string): CaseProgress {
  return p.cases[slug] ?? emptyCase();
}

const withCase = (p: Progress, slug: string, c: CaseProgress): Progress => ({ ...p, cases: { ...p.cases, [slug]: c } });

export function patchCase(p: Progress, slug: string, patch: Partial<Pick<CaseProgress, "star" | "note" | "open">>): Progress {
  return withCase(p, slug, { ...caseOf(p, slug), ...patch });
}

/** 0 to 1. */
export const scoreOf = (marks: readonly Mark[]) => (marks.length ? marks.reduce<number>((a, b) => a + b, 0) / (2 * marks.length) : 0);

/**
 * Where a case goes next. Anything missed comes back tomorrow; partly right
 * comes back in 3 days (or keeps its place); all right moves further out.
 */
export function nextBox(prev: number, runs: number, marks: readonly Mark[]): number {
  if (marks.includes(0)) return 0;
  const clean = marks.every((m) => m === 2);
  if (runs === 0) return clean ? 2 : 1;
  return clean ? Math.min(prev + 1, INTERVAL_DAYS.length - 1) : Math.max(1, prev);
}

/** Midnight at the start of that local day, so a case is due from the morning. */
function startOfDay(ms: number): number {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function finishCase(p: Progress, slug: string, marks: Mark[], now: number): Progress {
  const c = caseOf(p, slug);
  const box = nextBox(c.box, c.runs, marks);
  return withCase(p, slug, {
    ...c,
    open: [],
    last: marks,
    box,
    runs: c.runs + 1,
    at: now,
    due: startOfDay(now + INTERVAL_DAYS[box] * DAY),
  });
}

export type CaseState = "new" | "started" | "due" | "done";

export function stateOf(c: CaseProgress | undefined, now: number): CaseState {
  if (!c) return "new";
  if (c.open.some((m) => m !== null)) return "started";
  if (!c.runs) return "new";
  return c.due <= now ? "due" : "done";
}

interface Queued {
  slug: string;
  module: ModuleSlug;
  sort_order: number;
}

/**
 * The next case worth doing: one already started, then the most overdue, then
 * a new one from whichever module has had the least practice. Null when
 * everything is done and nothing is due.
 */
export function pickNext<T extends Queued>(cases: readonly T[], p: Progress, now: number, skip?: string): T | null {
  const rest = cases.filter((c) => c.slug !== skip);
  const state = (c: T) => stateOf(p.cases[c.slug], now);
  const started = rest.find((c) => state(c) === "started");
  if (started) return started;
  const due = rest.filter((c) => state(c) === "due").sort((a, b) => p.cases[a.slug].due - p.cases[b.slug].due);
  if (due.length) return due[0];
  const done: Record<string, number> = {};
  for (const c of cases) if ((p.cases[c.slug]?.runs ?? 0) > 0) done[c.module] = (done[c.module] ?? 0) + 1;
  const fresh = rest
    .map((c, i) => ({ c, i }))
    .filter(({ c }) => state(c) === "new")
    .sort((a, b) => (done[a.c.module] ?? 0) - (done[b.c.module] ?? 0) || a.i - b.i);
  return fresh[0]?.c ?? null;
}

export function countDue(cases: readonly Queued[], p: Progress, now: number): number {
  return cases.filter((c) => stateOf(p.cases[c.slug], now) === "due").length;
}

export function recordDrill(p: Progress, skill: string, ok: boolean): Progress {
  const s = p.drills[skill] ?? { n: 0, ok: 0 };
  return { ...p, drills: { ...p.drills, [skill]: { n: s.n + 1, ok: s.ok + (ok ? 1 : 0) } } };
}

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
const isMark = (x: unknown): x is Mark => x === 0 || x === 1 || x === 2;
const count = (x: unknown) => (typeof x === "number" && Number.isFinite(x) && x > 0 ? Math.floor(x) : 0);

/** Reads saved or imported progress, keeping only what is valid. Null if it isn't ours. */
export function parseProgress(raw: unknown): Progress | null {
  if (!isObj(raw) || raw.v !== 1 || !isObj(raw.cases)) return null;
  const out = emptyProgress();
  for (const [slug, c] of Object.entries(raw.cases)) {
    if (!/^[a-z0-9-]{1,120}$/.test(slug) || !isObj(c)) continue;
    const last = Array.isArray(c.last) && c.last.every(isMark) ? (c.last as Mark[]) : [];
    out.cases[slug] = {
      open: Array.isArray(c.open) ? c.open.slice(0, 50).map((m) => (isMark(m) ? m : null)) : [],
      last,
      box: Math.min(count(c.box), INTERVAL_DAYS.length - 1),
      runs: last.length ? count(c.runs) : 0,
      at: count(c.at),
      due: count(c.due),
      star: c.star === true,
      note: typeof c.note === "string" ? c.note.slice(0, 4000) : "",
    };
  }
  if (isObj(raw.drills)) {
    for (const [k, d] of Object.entries(raw.drills)) {
      if (!/^[a-z]{1,20}$/.test(k) || !isObj(d)) continue;
      const n = count(d.n);
      out.drills[k] = { n, ok: Math.min(count(d.ok), n) };
    }
  }
  return out;
}

/** Combines two devices: for each case, the one finished most recently wins. */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const out: Progress = { v: 1, cases: { ...a.cases }, drills: { ...a.drills } };
  for (const [slug, c] of Object.entries(b.cases)) {
    const mine = a.cases[slug];
    if (!mine) out.cases[slug] = c;
    else {
      const newer = c.at > mine.at ? c : mine;
      out.cases[slug] = { ...newer, star: mine.star || c.star, note: newer.note || mine.note || c.note };
    }
  }
  for (const [k, d] of Object.entries(b.drills)) if (d.n > (a.drills[k]?.n ?? 0)) out.drills[k] = d;
  return out;
}
