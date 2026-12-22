import type { EcgMeasurement } from "../../content/ecg-measurements";
import { typedMs } from "./ecg";
import { parseNumber } from "./drill";

export type EcgSkill = "rate" | "pr" | "qrs" | "qt";
export const ECG_SKILLS: { skill: EcgSkill; label: string; prompt: string; key: string }[] = [
  { skill: "rate", label: "Heart rate", prompt: "Ventricular rate, per minute", key: "ecgrate" },
  { skill: "pr", label: "PR interval", prompt: "PR interval, s or ms", key: "ecgpr" },
  { skill: "qrs", label: "QRS width", prompt: "QRS width, s or ms", key: "ecgqrs" },
  { skill: "qt", label: "QT interval", prompt: "QT interval, s or ms", key: "ecgqt" },
];

/** Half a small square for short intervals, most of one for the QT, and 10% for the rate. */
export const allowance = (skill: EcgSkill, value: number) => (skill === "rate" ? Math.round(value * 0.1) : skill === "qt" ? 30 : 20);

/** What the resident typed, in the unit of the answer. Null if it isn't a usable number. */
export function readTyped(skill: EcgSkill, typed: string): number | null {
  const n = parseNumber(typed);
  return skill === "rate" ? (n !== null && n > 0 ? n : null) : typedMs(n);
}

export function isClose(skill: EcgSkill, value: number, typed: string): boolean {
  const n = readTyped(skill, typed);
  return n !== null && Math.abs(n - value) <= allowance(skill, value) + 1e-6;
}

export const asked = (m: EcgMeasurement) => ECG_SKILLS.filter((s) => m[s.skill] !== undefined);

/** Picks another tracing: any but the one just seen. */
export function nextTracing(n: number, last: number | null, rng: () => number = Math.random): number {
  if (n < 2 || last === null) return Math.floor(rng() * n);
  const i = Math.floor(rng() * (n - 1));
  return i >= last ? i + 1 : i;
}
