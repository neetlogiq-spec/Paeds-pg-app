import type { GasValues } from "./types";

type NumericKey = Exclude<keyof GasValues, "other">;

/** Display order, labels and units for the gas table. */
export const ANALYTES: { key: NumericKey; label: string; unit: string }[] = [
  { key: "ph", label: "pH", unit: "" },
  { key: "pco2", label: "pCO2", unit: "mmHg" },
  { key: "po2", label: "pO2", unit: "mmHg" },
  { key: "hco3", label: "HCO3", unit: "mmol/L" },
  { key: "be", label: "BE", unit: "mmol/L" },
  { key: "na", label: "Na", unit: "mmol/L" },
  { key: "k", label: "K", unit: "mmol/L" },
  { key: "cl", label: "Cl", unit: "mmol/L" },
  { key: "lactate", label: "Lactate", unit: "mmol/L" },
  { key: "bhb", label: "Beta-hydroxybutyrate", unit: "mmol/L" },
  { key: "glucose_mgdl", label: "Glucose", unit: "mg/dL" },
  { key: "albumin_gdl", label: "Albumin", unit: "g/dL" },
  { key: "ammonia_umol", label: "Ammonia", unit: "µmol/L" },
  { key: "urea_mgdl", label: "Urea", unit: "mg/dL" },
];

/** Formats a value the way a blood gas report prints it. */
export function formatValue(key: NumericKey, value: number): string {
  if (key === "ph") return value.toFixed(2);
  if (key === "lactate" || key === "k" || key === "albumin_gdl" || key === "bhb") {
    return value.toFixed(1);
  }
  if (key === "be") return value > 0 ? `+${value}` : value < 0 ? `−${Math.abs(value)}` : "0";
  return String(value);
}
