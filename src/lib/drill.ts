// Endless practice gases. Each one is built around a known disorder, kept well
// away from every cut-off, then read back with readGas(). A gas is used only
// if the reading matches what was intended, so no question is borderline.

import { hendersonPH } from "./acidbase";
import { PRIMARY_LABEL, readGas, type Compensation, type GasReading, type Primary } from "./gas";

export type Rng = () => number;
export type Level = 1 | 2 | 3;
export type Skill = "ph" | "primary" | "expected" | "compensation" | "gap" | "corrected" | "type";

export const LEVELS: { level: Level; title: string; blurb: string }[] = [
  { level: 1, title: "One disorder", blurb: "pH, primary process and expected compensation." },
  { level: 2, title: "Find the second", blurb: "Some gases hide a second disorder." },
  { level: 3, title: "Full acidosis", blurb: "Anion gap, albumin and delta ratio as well." },
];

export const SKILL_LABEL: Record<Skill, string> = {
  ph: "Reading the pH",
  primary: "Primary process",
  expected: "Expected pCO2",
  compensation: "Judging compensation",
  gap: "Anion gap",
  corrected: "Albumin correction",
  type: "Delta ratio",
};

export interface DrillGas {
  ph: number;
  pco2: number;
  hco3: number;
  na?: number;
  cl?: number;
  albumin?: number;
}

export interface DrillQuestion {
  skill: Skill;
  prompt: string;
  /** Choices, or null when the answer is a number. */
  options: { value: string; label: string }[] | null;
  answer: string;
  /** How far off a typed number may be. */
  tolerance: number;
  explain: string;
}

export interface Drill {
  gas: DrillGas;
  reading: GasReading;
  questions: DrillQuestion[];
}

/** A small seeded generator, so tests can replay the same gases. */
export function seeded(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const int = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
const pick = <T,>(r: Rng, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)];

type Plan = { pco2: number; hco3: number; primary: Primary; compensation: Compensation | null };

const PLANS: Record<string, (r: Rng) => Plan> = {
  metAcid: (r) => {
    const hco3 = int(r, 6, 17);
    return { hco3, pco2: Math.round(1.5 * hco3 + 8) + int(r, -1, 0), primary: "metabolic-acidosis", compensation: "appropriate" };
  },
  metAcidTiring: (r) => {
    const hco3 = int(r, 8, 17);
    return { hco3, pco2: Math.round(1.5 * hco3 + 8) + int(r, 6, 13), primary: "metabolic-acidosis", compensation: "added-respiratory-acidosis" };
  },
  metAcidFast: (r) => {
    const hco3 = int(r, 9, 17);
    return { hco3, pco2: Math.round(1.5 * hco3 + 8) - int(r, 5, 9), primary: "metabolic-acidosis", compensation: "added-respiratory-alkalosis" };
  },
  metAlk: (r) => {
    const hco3 = int(r, 33, 44);
    return { hco3, pco2: Math.round(0.7 * hco3 + 21) + int(r, -1, 0), primary: "metabolic-alkalosis", compensation: "appropriate" };
  },
  metAlkFast: (r) => ({ hco3: int(r, 31, 40), pco2: int(r, 35, 38), primary: "metabolic-alkalosis", compensation: "added-respiratory-alkalosis" }),
  metAlkSlow: (r) => {
    const hco3 = int(r, 38, 46);
    return { hco3, pco2: Math.round(0.7 * hco3 + 21) + int(r, 6, 10), primary: "metabolic-alkalosis", compensation: "added-respiratory-acidosis" };
  },
  respAcidAcute: (r) => {
    const pco2 = int(r, 58, 85);
    return { pco2, hco3: Math.round(24 + (pco2 - 40) / 10), primary: "respiratory-acidosis", compensation: "acute" };
  },
  respAcidChronic: (r) => {
    const pco2 = int(r, 62, 85);
    return { pco2, hco3: Math.round(24 + 0.35 * (pco2 - 40)), primary: "respiratory-acidosis", compensation: "chronic" };
  },
  respAcidPlusMetAcid: (r) => {
    const pco2 = int(r, 65, 85);
    return { pco2, hco3: Math.round(24 + (pco2 - 40) / 10) - int(r, 4, 5), primary: "respiratory-acidosis", compensation: "added-metabolic-acidosis" };
  },
  respAlkAcute: (r) => {
    const pco2 = int(r, 20, 28);
    return { pco2, hco3: Math.round(24 - 0.2 * (40 - pco2)), primary: "respiratory-alkalosis", compensation: "acute" };
  },
  respAlkPlusMetAlk: (r) => {
    const pco2 = int(r, 22, 28);
    return { pco2, hco3: Math.round(24 - 0.2 * (40 - pco2)) + 4, primary: "respiratory-alkalosis", compensation: "added-metabolic-alkalosis" };
  },
  mixedAcid: (r) => ({ pco2: int(r, 52, 72), hco3: int(r, 11, 18), primary: "mixed-acidosis", compensation: null }),
  mixedAlk: (r) => ({ pco2: int(r, 24, 31), hco3: int(r, 29, 33), primary: "mixed-alkalosis", compensation: null }),
};

const BY_LEVEL: Record<Level, string[]> = {
  1: ["metAcid", "metAlk", "respAcidAcute", "respAcidChronic", "respAlkAcute"],
  2: [
    "metAcid", "metAcidTiring", "metAcidFast", "metAlk", "metAlkSlow", "metAlkFast", "respAcidAcute", "respAcidChronic",
    "respAcidPlusMetAcid", "respAlkAcute", "respAlkPlusMetAlk", "mixedAcid", "mixedAlk",
  ],
  3: ["metAcid", "metAcid", "metAcidTiring", "metAcidFast"],
};

const PH_OPTIONS = [
  { value: "acidaemia", label: "Acidaemia" },
  { value: "normal", label: "Normal" },
  { value: "alkalaemia", label: "Alkalaemia" },
];

const PRIMARIES: Primary[] = [
  "metabolic-acidosis", "metabolic-alkalosis", "respiratory-acidosis", "respiratory-alkalosis",
  "mixed-acidosis", "mixed-alkalosis",
];

const METABOLIC_COMP = [
  { value: "appropriate", label: "Compensation is appropriate" },
  { value: "added-respiratory-acidosis", label: "Added respiratory acidosis" },
  { value: "added-respiratory-alkalosis", label: "Added respiratory alkalosis" },
];

const RESPIRATORY_COMP = [
  { value: "acute", label: "Fits an acute change" },
  { value: "chronic", label: "Fits a chronic change" },
  { value: "added-metabolic-acidosis", label: "Added metabolic acidosis" },
  { value: "added-metabolic-alkalosis", label: "Added metabolic alkalosis" },
];

const TYPE_OPTIONS = [
  { value: "normal-gap", label: "Normal gap acidosis only" },
  { value: "mixed", label: "High gap plus normal gap acidosis" },
  { value: "pure-high-gap", label: "High gap acidosis only" },
  { value: "added-metabolic-alkalosis", label: "High gap acidosis plus metabolic alkalosis" },
];

function electrolytes(r: Rng, hco3: number): Pick<DrillGas, "na" | "cl" | "albumin"> & { type: string } {
  const type = pick(r, ["normal-gap", "mixed", "pure-high-gap", "pure-high-gap", "added-metabolic-alkalosis"]);
  const fall = 24 - hco3;
  const target =
    type === "normal-gap"
      ? 8.5 + r() * 2
      : 12 + fall * (type === "mixed" ? 0.5 + r() * 0.18 : type === "pure-high-gap" ? 1 + r() * 0.7 : 2.25 + r() * 0.4);
  const albumin = r() < 0.5 ? int(r, 18, 28) / 10 : 4;
  const na = int(r, 130, 145);
  const cl = Math.round(na - hco3 - (target - 2.5 * (4 - albumin)));
  return { na, cl, albumin, type };
}

function build(gas: DrillGas, reading: GasReading, level: Level): Drill {
  const why = (title: string) => reading.steps.find((s) => s.title === title)?.why ?? "";
  const cancelled = reading.ph === "normal";
  const qs: DrillQuestion[] = [
    { skill: "ph", prompt: "What does the pH show?", options: PH_OPTIONS, answer: reading.ph, tolerance: 0, explain: why("pH") },
  ];
  // With a normal pH, either process could be called primary, so don't ask.
  if (!cancelled) {
    qs.push({
      skill: "primary",
      prompt: "What is the primary process?",
      options: PRIMARIES.filter((p) => level > 1 || !p.startsWith("mixed")).map((p) => ({ value: p, label: PRIMARY_LABEL[p] })),
      answer: reading.primary,
      tolerance: 0,
      explain: why("Primary process"),
    });
  }
  if (reading.expectedPco2) {
    const acid = reading.primary === "metabolic-acidosis";
    qs.push({
      skill: "expected",
      prompt: cancelled
        ? "HCO3 and pCO2 are both low. For this HCO3, what pCO2 do you expect, in mmHg?"
        : "What pCO2 do you expect, in mmHg?",
      options: null,
      answer: String(reading.expectedPco2.expected),
      tolerance: 1,
      explain: acid
        ? `Winter's formula: 1.5 × ${gas.hco3} + 8 = ${reading.expectedPco2.expected}, ± 2.`
        : `Metabolic alkalosis: 0.7 × ${gas.hco3} + 21 = ${reading.expectedPco2.expected}, ± 2.`,
    });
  }
  if (reading.compensation) {
    qs.push({
      skill: "compensation",
      prompt: reading.expectedPco2 ? `The measured pCO2 is ${gas.pco2}. What does that mean?` : `The HCO3 is ${gas.hco3}. What does that mean?`,
      options: reading.expectedPco2 ? METABOLIC_COMP : RESPIRATORY_COMP,
      answer: reading.compensation,
      tolerance: 0,
      explain: why("Compensation"),
    });
  }
  if (level === 3 && reading.gap !== null) {
    qs.push({
      skill: "gap",
      prompt: "Calculate the anion gap (without potassium or albumin).",
      options: null,
      answer: String(reading.gap),
      tolerance: 0.5,
      explain: `${gas.na} − (${gas.cl} + ${gas.hco3}) = ${reading.gap}.`,
    });
    if (gas.albumin! < 4) {
      qs.push({
        skill: "corrected",
        prompt: `Albumin is ${gas.albumin!.toFixed(1)} g/dL. What is the corrected gap?`,
        options: null,
        answer: String(reading.correctedGap),
        tolerance: 0.6,
        explain: `${reading.gap} + 2.5 × (4.0 − ${gas.albumin!.toFixed(1)}) = ${reading.correctedGap}.`,
      });
    }
    const used = reading.correctedGap ?? reading.gap;
    qs.push({
      skill: "type",
      prompt: "What kind of metabolic acidosis is this?",
      options: TYPE_OPTIONS,
      answer: reading.delta?.band ?? "normal-gap",
      tolerance: 0,
      explain: reading.delta
        ? `Delta ratio = (${used} − 12) / (24 − ${gas.hco3}) = ${reading.delta.ratio}. ${reading.steps.find((s) => s.title === "Delta ratio")?.finding}.`
        : `The gap is ${used}, within 8 to 12, so the HCO3 was lost or diluted, not used up buffering a new acid.`,
    });
  }
  return { gas, reading, questions: qs };
}

export function makeDrill(level: Level, r: Rng = Math.random): Drill {
  for (let i = 0; i < 2000; i++) {
    const plan = PLANS[pick(r, BY_LEVEL[level])](r);
    const ph = hendersonPH(plan.hco3, plan.pco2);
    if (ph < 6.9 || ph > 7.75 || plan.pco2 < 12) continue;
    // Away from 7.35 and 7.45. A normal pH is used only for two disorders that cancel out.
    const cancelled = plan.compensation === "added-respiratory-alkalosis" && ph >= 7.36 && ph <= 7.39;
    if (ph > 7.33 && ph < 7.47 && !cancelled) continue;
    let gas: DrillGas = { ph, pco2: plan.pco2, hco3: plan.hco3 };
    let type: string | null = null;
    if (level === 3) {
      const e = electrolytes(r, plan.hco3);
      type = e.type;
      gas = { ...gas, na: e.na, cl: e.cl, albumin: e.albumin };
      if (e.cl! < 84 || e.cl! > 122) continue;
    }
    const reading = readGas(gas);
    if (reading.primary !== plan.primary || reading.compensation !== plan.compensation) continue;
    if (type) {
      const used = reading.correctedGap!;
      const d = reading.delta?.ratio ?? 0;
      if ((reading.delta?.band ?? "normal-gap") !== type) continue;
      if (type === "normal-gap" ? used > 11 || used < 8 : used < 16) continue;
      if ([0.4, 0.8, 2].some((cut) => reading.delta && Math.abs(d - cut) < 0.08)) continue;
    }
    return build(gas, reading, level);
  }
  throw new Error("Could not build a practice gas");
}

/** Accepts "−5", "24,5" and stray spaces. Returns null when it isn't a number. */
export function parseNumber(s: string): number | null {
  const t = s.replace(/\u2212/g, "-").replace(",", ".").trim();
  if (!/^-?\d*\.?\d+$/.test(t)) return null;
  return Number(t);
}

export function isCorrect(q: DrillQuestion, given: string): boolean {
  if (q.options) return given === q.answer;
  const n = parseNumber(given);
  return n !== null && Math.abs(n - Number(q.answer)) <= q.tolerance + 1e-9;
}
