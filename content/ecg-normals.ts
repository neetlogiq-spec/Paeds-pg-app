// Normal ECG limits for ages 1 to 19: [2nd, 50th, 98th] percentile.
// Extracted by script from Table 3 of Palhares et al., "Normal limits of the
// electrocardiogram derived from a large database of Brazilian primary care
// patients", BMC Cardiovasc Disord 2017;17:152 (CC BY 4.0). Computer-measured
// ECGs from 486,014 people. The study has no infants under 1 year.

export const ECG_NORMALS_SOURCE = {
  text: "Palhares et al. Normal limits of the electrocardiogram derived from a large database of Brazilian primary care patients. BMC Cardiovasc Disord 2017;17:152",
  url: "https://doi.org/10.1186/s12872-017-0572-8",
  licence: "CC BY 4.0",
};

export type EcgSex = "male" | "female";
export type EcgMeasure = "rate" | "axis" | "pr" | "qrs" | "qtcBazett" | "qtcFridericia";
/** 2nd, 50th and 98th percentile. */
export type Limits = readonly [number, number, number];

export const ECG_AGE_BANDS = [
  { label: "1 to 2 years", from: 1, to: 2 },
  { label: "3 to 4 years", from: 3, to: 4 },
  { label: "5 to 7 years", from: 5, to: 7 },
  { label: "8 to 11 years", from: 8, to: 11 },
  { label: "12 to 15 years", from: 12, to: 15 },
  { label: "16 to 19 years", from: 16, to: 19 },
] as const;

export const ECG_NORMALS: Record<EcgMeasure, Record<EcgSex, readonly Limits[]>> = {
  rate: {
    male: [[59, 107, 166], [70, 97, 132], [61, 86, 120], [55, 76, 108], [49, 69, 101], [46, 65, 98]],
    female: [[66, 108, 163], [69, 98, 138], [64, 88, 124], [58, 81, 115], [54, 75, 107], [53, 73, 105]],
  },
  axis: {
    male: [[-26, 61, 124], [-9, 61, 99], [-10, 64, 101], [-8, 64, 99], [-11, 66, 101], [-18, 68, 100]],
    female: [[-20, 62, 102], [-3, 66, 102], [0, 67, 100], [0, 66, 98], [2, 65, 95], [0, 63, 95]],
  },
  pr: {
    male: [[86, 118, 184], [92, 122, 170], [94, 124, 174], [100, 132, 180], [104, 136, 188], [106, 142, 196]],
    female: [[87, 118, 171], [90, 120, 166], [94, 124, 166], [98, 128, 178], [102, 136, 184], [104, 138, 188]],
  },
  qrs: {
    male: [[62, 74, 98], [66, 76, 92], [66, 80, 99], [70, 84, 102], [74, 90, 108], [76, 94, 114]],
    female: [[60, 72, 97], [62, 74, 90], [64, 78, 96], [68, 80, 98], [70, 84, 102], [70, 86, 104]],
  },
  qtcBazett: {
    male: [[384, 421, 459], [384, 421, 460], [388, 425, 463], [386, 425, 463], [374, 419, 462], [364, 406, 452]],
    female: [[383, 421, 467], [388, 424, 464], [390, 425, 461], [389, 427, 465], [387, 426, 466], [383, 423, 463]],
  },
  qtcFridericia: {
    male: [[342, 381, 429], [358, 389, 427], [367, 400, 439], [376, 408, 442], [372, 408, 447], [366, 400, 441]],
    female: [[339, 383, 445], [358, 391, 431], [366, 398, 433], [374, 406, 440], [377, 410, 446], [375, 408, 444]],
  },
};
