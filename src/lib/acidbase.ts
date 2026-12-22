// Acid–base and oxygenation formulas used by the calculators and checked by
// the tests. Units: pCO2 and pO2 in mmHg; HCO3, electrolytes in mmol/L;
// albumin in g/dL; glucose in mmol/L unless the name says otherwise.

export type Range = { expected: number; low: number; high: number };

const round1 = (n: number) => Math.round(n * 10) / 10;

function range(expected: number, plusMinus: number): Range {
  return {
    expected: round1(expected),
    low: round1(expected - plusMinus),
    high: round1(expected + plusMinus),
  };
}

function assertFinite(...values: number[]) {
  for (const v of values) {
    if (!Number.isFinite(v)) throw new Error("All values must be numbers");
  }
}

/** pH from Henderson–Hasselbalch: 6.1 + log10(HCO3 / (0.03 × pCO2)). */
export function hendersonPH(hco3: number, pco2: number): number {
  assertFinite(hco3, pco2);
  if (hco3 <= 0 || pco2 <= 0) throw new Error("HCO3 and pCO2 must be above 0");
  return Math.round((6.1 + Math.log10(hco3 / (0.03 * pco2))) * 100) / 100;
}

/** Anion gap = Na − (Cl + HCO3). Normal about 8 to 12 without potassium. */
export function anionGap(na: number, cl: number, hco3: number): number {
  assertFinite(na, cl, hco3);
  return round1(na - (cl + hco3));
}

/** Albumin-corrected gap = gap + 2.5 × (normal albumin − albumin), in g/dL. */
export function correctedAnionGap(
  gap: number,
  albuminGdl: number,
  normalAlbuminGdl = 4.0,
): number {
  assertFinite(gap, albuminGdl, normalAlbuminGdl);
  return round1(gap + 2.5 * (normalAlbuminGdl - albuminGdl));
}

export type DeltaBand =
  | "normal-gap"
  | "mixed"
  | "pure-high-gap"
  | "added-metabolic-alkalosis";

/** Delta ratio = (gap − 12) / (24 − HCO3). */
export function deltaRatio(
  gap: number,
  hco3: number,
  normalGap = 12,
  normalHco3 = 24,
): { ratio: number; band: DeltaBand; meaning: string } {
  assertFinite(gap, hco3, normalGap, normalHco3);
  const fall = normalHco3 - hco3;
  if (fall <= 0) {
    throw new Error("Delta ratio needs a HCO3 below the normal value");
  }
  const ratio = Math.round(((gap - normalGap) / fall) * 100) / 100;
  if (ratio < 0.4) {
    return { ratio, band: "normal-gap", meaning: "Normal anion gap (hyperchloraemic) acidosis" };
  }
  if (ratio < 0.8) {
    return { ratio, band: "mixed", meaning: "High gap plus normal gap acidosis" };
  }
  if (ratio <= 2) {
    return { ratio, band: "pure-high-gap", meaning: "Pure high anion gap acidosis" };
  }
  return {
    ratio,
    band: "added-metabolic-alkalosis",
    meaning: "High gap acidosis plus a metabolic alkalosis (or chronic respiratory acidosis)",
  };
}

/** Winter's formula: expected pCO2 = 1.5 × HCO3 + 8 ± 2. */
export function wintersExpectedPco2(hco3: number): Range {
  assertFinite(hco3);
  return range(1.5 * hco3 + 8, 2);
}

/** Metabolic alkalosis: expected pCO2 = 0.7 × HCO3 + 21 ± 2. */
export function metabolicAlkalosisExpectedPco2(hco3: number): Range {
  assertFinite(hco3);
  return range(0.7 * hco3 + 21, 2);
}

export type Chronicity = "acute" | "chronic";

/** Respiratory acidosis: HCO3 rises 1 (acute) or 3.5 (chronic) per 10 mmHg above 40. */
export function respiratoryAcidosisExpectedHco3(
  pco2: number,
  chronicity: Chronicity,
  baselineHco3 = 24,
): number {
  assertFinite(pco2, baselineHco3);
  const perTen = chronicity === "acute" ? 1 : 3.5;
  return round1(baselineHco3 + (perTen * (pco2 - 40)) / 10);
}

/** Respiratory alkalosis: HCO3 falls 2 (acute) or 5 (chronic) per 10 mmHg below 40. */
export function respiratoryAlkalosisExpectedHco3(
  pco2: number,
  chronicity: Chronicity,
  baselineHco3 = 24,
): number {
  assertFinite(pco2, baselineHco3);
  const perTen = chronicity === "acute" ? 2 : 5;
  return round1(baselineHco3 - (perTen * (40 - pco2)) / 10);
}

/** Urine anion gap = Na + K − Cl (urine). */
export function urineAnionGap(na: number, k: number, cl: number): number {
  assertFinite(na, k, cl);
  return round1(na + k - cl);
}

/** Oxygenation index = MAP × FiO2 × 100 / PaO2, with FiO2 as a fraction (0.21 to 1). */
export function oxygenationIndex(mapCmH2O: number, fio2: number, pao2: number): number {
  assertFinite(mapCmH2O, fio2, pao2);
  if (fio2 <= 0 || fio2 > 1) throw new Error("FiO2 must be a fraction between 0.21 and 1");
  if (pao2 <= 0) throw new Error("PaO2 must be above 0");
  return round1((mapCmH2O * fio2 * 100) / pao2);
}

export const MG_DL_PER_MMOL_GLUCOSE = 18;

/** Corrected Na = Na + 0.4 × (glucose mmol/L − 5.5). */
export function correctedSodium(na: number, glucoseMmol: number): number {
  assertFinite(na, glucoseMmol);
  return round1(na + 0.4 * (glucoseMmol - 5.5));
}

/** Chloride effect on base excess = (Na − Cl) − 32. */
export function chlorideEffectOnBE(na: number, cl: number): number {
  assertFinite(na, cl);
  return round1(na - cl - 32);
}

/** Where a measured value sits against an expected range. */
export function compareToRange(measured: number, r: Range): "below" | "within" | "above" {
  if (measured < r.low) return "below";
  if (measured > r.high) return "above";
  return "within";
}

/**
 * Alveolar–arterial oxygen gradient in mmHg, at sea level:
 * PAO2 = FiO2 × (760 − 47) − PaCO2 / 0.8.
 */
export function alveolarArterialGradient(fio2: number, paco2: number, pao2: number): number {
  assertFinite(fio2, paco2, pao2);
  if (fio2 <= 0 || fio2 > 1) throw new Error("FiO2 must be a fraction between 0.21 and 1");
  return round1(fio2 * 713 - paco2 / 0.8 - pao2);
}

/** PaO2 / FiO2 ratio in mmHg. */
export function pfRatio(pao2: number, fio2: number): number {
  assertFinite(pao2, fio2);
  if (fio2 <= 0 || fio2 > 1) throw new Error("FiO2 must be a fraction between 0.21 and 1");
  return Math.round(pao2 / fio2);
}
