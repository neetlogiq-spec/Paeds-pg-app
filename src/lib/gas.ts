// Reads one blood gas the way the 7-step method does, and says why at each
// step. The calculators page and the drill both use this, so an answer in the
// drill is always the answer the interpreter gives.

import {
  anionGap,
  correctedAnionGap,
  deltaRatio,
  hendersonPH,
  metabolicAlkalosisExpectedPco2,
  respiratoryAcidosisExpectedHco3,
  respiratoryAlkalosisExpectedHco3,
  wintersExpectedPco2,
  type DeltaBand,
  type Range,
} from "./acidbase";

export type PhStatus = "acidaemia" | "normal" | "alkalaemia";

export type Primary =
  | "metabolic-acidosis"
  | "metabolic-alkalosis"
  | "respiratory-acidosis"
  | "respiratory-alkalosis"
  | "mixed-acidosis"
  | "mixed-alkalosis"
  | "none";

export type Compensation =
  | "appropriate"
  | "added-respiratory-acidosis"
  | "added-respiratory-alkalosis"
  | "acute"
  | "between"
  | "chronic"
  | "added-metabolic-acidosis"
  | "added-metabolic-alkalosis";

export interface GasInput {
  ph: number;
  pco2: number;
  hco3: number;
  na?: number | null;
  cl?: number | null;
  albumin?: number | null;
  lactate?: number | null;
  /** Newborns run a lower HCO3: the normal range and the baseline both shift. */
  newborn?: boolean;
  /** Venous and capillary pCO2 runs a few mmHg above arterial. */
  venous?: boolean;
}

export interface GasStep {
  title: string;
  finding: string;
  why: string;
}

export interface GasReading {
  ph: PhStatus;
  primary: Primary;
  compensation: Compensation | null;
  /** Expected pCO2 when the primary disorder is metabolic. */
  expectedPco2: Range | null;
  gap: number | null;
  correctedGap: number | null;
  delta: { ratio: number; band: DeltaBand } | null;
  /** Every disorder found, in plain words. */
  disorders: string[];
  steps: GasStep[];
  warning: string | null;
}

export const PRIMARY_LABEL: Record<Primary, string> = {
  "metabolic-acidosis": "Metabolic acidosis",
  "metabolic-alkalosis": "Metabolic alkalosis",
  "respiratory-acidosis": "Respiratory acidosis",
  "respiratory-alkalosis": "Respiratory alkalosis",
  "mixed-acidosis": "Respiratory and metabolic acidosis together",
  "mixed-alkalosis": "Respiratory and metabolic alkalosis together",
  none: "No clear primary disorder",
};

const VENOUS_ALLOWANCE = 4;
/** Above this, a gap means acidosis even when HCO3 is normal or high. */
const HIDDEN_GAP = 20;
const n1 = (x: number) => String(Math.round(x * 10) / 10);

function primaryOf(ph: PhStatus, phValue: number, pco2: number, hco3: number, low: number, high: number): Primary {
  const co2High = pco2 > 45;
  const co2Low = pco2 < 35;
  const bicLow = hco3 < low;
  const bicHigh = hco3 > high;
  if (ph === "acidaemia") {
    if (co2High && bicLow) return "mixed-acidosis";
    if (co2High) return "respiratory-acidosis";
    if (bicLow) return "metabolic-acidosis";
    return "none";
  }
  if (ph === "alkalaemia") {
    if (co2Low && bicHigh) return "mixed-alkalosis";
    if (co2Low) return "respiratory-alkalosis";
    if (bicHigh) return "metabolic-alkalosis";
    return "none";
  }
  // A normal pH with both values off in the same direction: lean on which side of 7.40 it sits.
  if (co2Low && bicLow) return phValue < 7.4 ? "metabolic-acidosis" : "respiratory-alkalosis";
  if (co2High && bicHigh) return phValue < 7.4 ? "respiratory-acidosis" : "metabolic-alkalosis";
  return "none";
}

export function readGas(input: GasInput): GasReading {
  const { pco2, hco3 } = input;
  const newborn = input.newborn ?? false;
  const venous = input.venous ?? false;
  const base = newborn ? 22 : 24;
  const low = newborn ? 19 : 22;
  const high = newborn ? 24 : 26;
  const steps: GasStep[] = [];
  const disorders: string[] = [];

  const calc = hendersonPH(hco3, pco2);
  const off = Math.round(Math.abs(calc - input.ph) * 100) / 100;
  const warning =
    off > 0.03
      ? `These three values don't fit together: pCO2 ${n1(pco2)} and HCO3 ${n1(hco3)} give a pH of ${calc.toFixed(2)}, not ${input.ph.toFixed(2)}. Recheck the numbers or the sample before trusting the reading.`
      : null;

  // 1. pH
  const ph: PhStatus = input.ph < 7.35 ? "acidaemia" : input.ph > 7.45 ? "alkalaemia" : "normal";
  const bothOff = (pco2 < 35 && hco3 < low) || (pco2 > 45 && hco3 > high);
  steps.push({
    title: "pH",
    finding: ph === "normal" ? "Within 7.35 to 7.45" : ph === "acidaemia" ? "Acidaemia" : "Alkalaemia",
    why:
      ph === "normal"
        ? bothOff
          ? `pH ${input.ph.toFixed(2)} is normal, but pCO2 and HCO3 are both abnormal. That is not a normal gas: either two disorders cancel out, or one is fully compensated.`
          : `pH ${input.ph.toFixed(2)} is in the normal range.`
        : `pH ${input.ph.toFixed(2)} is ${ph === "acidaemia" ? "below 7.35" : "above 7.45"}.`,
  });

  // 2. Primary process
  const primary = primaryOf(ph, input.ph, pco2, hco3, low, high);
  const place = (v: number, lo: number, hi: number) => (v < lo ? "low" : v > hi ? "high" : "normal");
  steps.push({
    title: "Primary process",
    finding: PRIMARY_LABEL[primary],
    why:
      `pCO2 ${n1(pco2)} is ${place(pco2, 35, 45)} and HCO3 ${n1(hco3)} is ${place(hco3, low, high)}` +
      (primary === "none"
        ? ph === "normal"
          ? ". Neither points to a clear disorder."
          : ". Neither explains the pH, so recheck the values."
        : primary.startsWith("mixed")
          ? ". Both push the pH the same way, so neither is compensating for the other."
          : ph === "normal"
            ? `. The pH sits ${input.ph < 7.4 ? "on the acid side of" : "at or above"} 7.40, so the ${primary.split("-")[0]} change is read as primary.`
            : `. The ${primary.split("-")[0]} change is the one that moves the pH this way.`),
  });

  // 3. Compensation
  let compensation: Compensation | null = null;
  let expectedPco2: Range | null = null;
  if (primary === "metabolic-acidosis" || primary === "metabolic-alkalosis") {
    const acid = primary === "metabolic-acidosis";
    expectedPco2 = acid ? wintersExpectedPco2(hco3) : metabolicAlkalosisExpectedPco2(hco3);
    const top = expectedPco2.high + (venous ? VENOUS_ALLOWANCE : 0);
    compensation =
      pco2 < expectedPco2.low
        ? "added-respiratory-alkalosis"
        : pco2 > top
          ? "added-respiratory-acidosis"
          : "appropriate";
    const formula = acid ? `1.5 × ${n1(hco3)} + 8` : `0.7 × ${n1(hco3)} + 21`;
    steps.push({
      title: "Compensation",
      finding:
        compensation === "appropriate"
          ? "Appropriate"
          : compensation === "added-respiratory-acidosis"
            ? "Added respiratory acidosis"
            : "Added respiratory alkalosis",
      why:
        `Expected pCO2 = ${formula} = ${n1(expectedPco2.expected)} (${n1(expectedPco2.low)} to ${n1(expectedPco2.high)}). ` +
        (compensation === "appropriate"
          ? pco2 > expectedPco2.high
            ? `The measured ${n1(pco2)} is a little above that, which a venous or capillary sample explains.`
            : `The measured ${n1(pco2)} fits.`
          : compensation === "added-respiratory-acidosis"
            ? `The measured ${n1(pco2)} is higher: breathing isn't keeping up${pco2 <= 45 ? ", even though the pCO2 looks normal or low" : ""}.`
            : `The measured ${n1(pco2)} is lower: something else is also driving the breathing.`),
    });
  } else if (primary === "respiratory-acidosis" || primary === "respiratory-alkalosis") {
    const acid = primary === "respiratory-acidosis";
    const f = acid ? respiratoryAcidosisExpectedHco3 : respiratoryAlkalosisExpectedHco3;
    const acute = f(pco2, "acute", base);
    const chronic = f(pco2, "chronic", base);
    const lowest = Math.min(acute, chronic) - 2;
    const highest = Math.max(acute, chronic) + 2;
    if (hco3 < lowest) compensation = "added-metabolic-acidosis";
    else if (hco3 > highest) compensation = "added-metabolic-alkalosis";
    else if (Math.abs(hco3 - acute) <= 2) compensation = "acute";
    else if (Math.abs(hco3 - chronic) <= 2) compensation = "chronic";
    else compensation = "between";
    const words: Record<string, [string, string]> = {
      acute: ["Fits an acute change", "The kidneys have not had time to respond."],
      chronic: ["Fits a chronic change", "The kidneys have had days to respond."],
      between: [
        "Between acute and chronic",
        "It may be a change a day or two old, or a second metabolic disorder. The history decides.",
      ],
      "added-metabolic-acidosis": ["Added metabolic acidosis", "That is lower than either predicts."],
      "added-metabolic-alkalosis": ["Added metabolic alkalosis", "That is higher than either predicts."],
    };
    steps.push({
      title: "Compensation",
      finding: words[compensation][0],
      why: `For pCO2 ${n1(pco2)}, expect HCO3 of about ${n1(acute)} if acute or ${n1(chronic)} if chronic (each ± 2, from a baseline of ${base}). The measured HCO3 is ${n1(hco3)}. ${words[compensation][1]}`,
    });
  } else if (primary !== "none") {
    steps.push({
      title: "Compensation",
      finding: "None: two disorders",
      why: "Compensation formulas don't apply when both processes push the pH the same way.",
    });
  }

  // 4 and 5. Anion gap, albumin, delta ratio
  let gap: number | null = null;
  let correctedGap: number | null = null;
  let delta: GasReading["delta"] = null;
  if (input.na != null && input.cl != null) {
    gap = anionGap(input.na, input.cl, hco3);
    if (input.albumin != null) correctedGap = correctedAnionGap(gap, input.albumin);
    const used = correctedGap ?? gap;
    steps.push({
      title: "Anion gap",
      finding: used > 12 ? "High" : used < 8 ? "Low" : "Normal",
      why:
        `${n1(input.na)} − (${n1(input.cl)} + ${n1(hco3)}) = ${n1(gap)}` +
        (correctedGap !== null
          ? `. Corrected for albumin ${n1(input.albumin!)}: ${n1(gap)} + 2.5 × (4.0 − ${n1(input.albumin!)}) = ${n1(correctedGap)}.`
          : ". If albumin is low, correct for it: a low albumin hides a high gap."),
    });
    if (used > 12 && hco3 < 24) {
      const d = deltaRatio(used, hco3);
      delta = { ratio: d.ratio, band: d.band };
      steps.push({
        title: "Delta ratio",
        finding: d.meaning,
        why:
          `(${n1(used)} − 12) / (24 − ${n1(hco3)}) = ${d.ratio}.` +
          (24 - hco3 < 4 ? " HCO3 has barely fallen, so treat this ratio with caution." : "") +
          (primary.startsWith("respiratory")
            ? " The respiratory disorder also moves the HCO3, so read this ratio loosely."
            : ""),
      });
    } else if (used > HIDDEN_GAP) {
      steps.push({
        title: "Delta ratio",
        finding: "Hidden high gap acidosis",
        why: `A gap above ${HIDDEN_GAP} means a high gap acidosis whatever the pH. HCO3 has not fallen, so a metabolic alkalosis is masking it.`,
      });
    } else if (used > 12) {
      steps.push({
        title: "Delta ratio",
        finding: "Not needed",
        why: "HCO3 has not fallen. Alkalosis and dehydration can raise the gap this much on their own; check lactate and ketones if the child looks unwell.",
      });
    }
  }
  if (input.lactate != null && input.lactate > 2) {
    steps.push({
      title: "Lactate",
      finding: "Raised",
      why: `Lactate ${n1(input.lactate)} mmol/L adds a lactic component. Look at perfusion and oxygen delivery first, then drugs such as salbutamol, then metabolic causes.`,
    });
  }

  // Everything found, in plain words
  const metabolicAcidosis =
    primary === "metabolic-acidosis" || primary === "mixed-acidosis" || compensation === "added-metabolic-acidosis";
  const used = correctedGap ?? gap;
  // A high gap means acid has used up HCO3, so a low HCO3 can't be read as slow renal compensation.
  const gapAcidosis = used !== null && used > 12 && (hco3 < 24 || used > HIDDEN_GAP);
  if (gapAcidosis && (compensation === "chronic" || compensation === "between") && primary === "respiratory-alkalosis") {
    const step = steps.find((x) => x.title === "Anion gap");
    if (step) step.why += " So the low HCO3 is not just the kidneys compensating: there is a high gap acidosis as well.";
  }
  if (primary === "respiratory-acidosis" || primary === "respiratory-alkalosis") {
    const c = gapAcidosis ? "Respiratory" : compensation === "acute" ? "Acute respiratory" : compensation === "chronic" ? "Chronic respiratory" : "Respiratory";
    disorders.push(`${c} ${primary === "respiratory-acidosis" ? "acidosis" : "alkalosis"}`);
  }
  if (metabolicAcidosis) {
    if (used === null) disorders.push("Metabolic acidosis (add Na and Cl for the anion gap)");
    else if (used <= 12 || delta?.band === "normal-gap") disorders.push("Normal anion gap metabolic acidosis");
    else {
      disorders.push("High anion gap metabolic acidosis");
      if (delta?.band === "mixed") disorders.push("Normal anion gap metabolic acidosis");
      if (delta?.band === "added-metabolic-alkalosis") disorders.push("Metabolic alkalosis");
    }
  } else if (gapAcidosis) {
    disorders.push("High anion gap metabolic acidosis");
  }
  if (primary === "metabolic-alkalosis" || primary === "mixed-alkalosis" || compensation === "added-metabolic-alkalosis") {
    disorders.push("Metabolic alkalosis");
  }
  if (primary === "mixed-acidosis" || compensation === "added-respiratory-acidosis") disorders.push("Respiratory acidosis");
  if (primary === "mixed-alkalosis" || compensation === "added-respiratory-alkalosis") disorders.push("Respiratory alkalosis");

  return {
    ph,
    primary,
    compensation,
    expectedPco2,
    gap,
    correctedGap,
    delta,
    disorders: [...new Set(disorders)],
    steps,
    warning,
  };
}
