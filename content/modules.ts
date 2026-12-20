import type { ModuleRecord } from "../src/lib/types";

// The four modules residents asked for. ABG and VBG share the blood gas
// calculators. X-ray and ECG opened with their first checked cases on
// 19 Dec 2026.
export const modules: ModuleRecord[] = [
  {
    slug: "abg",
    title: "ABG",
    description: "Arterial and cord gases, from the delivery room to the PICU.",
    status: "live",
    sort_order: 1,
  },
  {
    slug: "vbg",
    title: "VBG",
    description: "Venous gases on the ward: what they tell you, and what they don't.",
    status: "live",
    sort_order: 2,
  },
  {
    slug: "xray",
    title: "X-ray",
    description: "Chest and abdominal films in newborns and children.",
    status: "live",
    sort_order: 3,
  },
  {
    slug: "ecg",
    title: "ECG",
    description: "Real ECGs from newborns to teenagers, read step by step.",
    status: "live",
    sort_order: 4,
  },
];
