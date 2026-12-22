import { ECG_AGE_BANDS, ECG_NORMALS, type EcgMeasure, type EcgSex, type Limits } from "../../content/ecg-normals";

/** Every ECG in the app is drawn by scripts/ecg/render_ecg.py at this width and speed. */
export const ECG_PAGE_MM = 250;
export const ECG_PAGE_ASPECT = 1765 / 904;
export const MS_PER_MM = 40;

/** Millimetres per millivolt, from the caption. Large voltages are drawn at half gain. */
/** Reads a typed interval. Residents write 0.36 (seconds) or 360 (ms); both give ms. */
export function typedMs(n: number | null): number | null {
  return n === null || n <= 0 ? null : n < 5 ? n * 1000 : n;
}

export function ecgGain(caption: string): number {
  return /\b5 mm\/mV/.test(caption) ? 5 : 10;
}

export const mmToMs = (mm: number) => mm * MS_PER_MM;

/** Beats per minute from an R–R interval in ms. */
export function rateFromRR(rrMs: number): number {
  if (!(rrMs > 0)) throw new Error("R–R must be above 0");
  return Math.round(60000 / rrMs);
}

/** QTc in ms: QT ÷ √R–R (Bazett) or QT ÷ ∛R–R (Fridericia), with R–R in seconds. */
export function qtc(qtMs: number, rrMs: number, formula: "bazett" | "fridericia" = "bazett"): number {
  if (!(qtMs > 0) || !(rrMs > 0)) throw new Error("QT and R–R must be above 0");
  const rr = rrMs / 1000;
  return Math.round(qtMs / (formula === "bazett" ? Math.sqrt(rr) : Math.cbrt(rr)));
}

/** Index of the age band, or -1 when the study has no data for that age. */
export function ageBand(years: number): number {
  const whole = Math.floor(years);
  return ECG_AGE_BANDS.findIndex((b) => whole >= b.from && whole <= b.to);
}

export function normalLimits(measure: EcgMeasure, sex: EcgSex, years: number): Limits | null {
  const i = ageBand(years);
  return i < 0 ? null : ECG_NORMALS[measure][sex][i];
}

export function placeAgainst(value: number, l: Limits): "below" | "within" | "above" {
  return value < l[0] ? "below" : value > l[2] ? "above" : "within";
}
