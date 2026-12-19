import type { ModuleRecord } from "../src/lib/types";

// The four modules residents asked for. ABG and VBG share the blood gas
// calculators. X-ray opened with its first checked case on 19 Dec 2026;
// ECG opens once its first batch passes review.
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
    description: "Paediatric ECGs, with age-specific normal values.",
    status: "coming_soon",
    sort_order: 4,
  },
];
