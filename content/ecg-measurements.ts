// Values for the ECG measuring drill, copied from the worked answers of each
// case (tests/ecg-drill.test.ts checks that they still agree). Rate per minute;
// intervals in ms. `image` is the position of the tracing within the case.
// Irregular rhythms and AV block are left out, or only the plain values are used.

export interface EcgMeasurement {
  code: string;
  image: number;
  rate?: number;
  pr?: number;
  qrs?: number;
  qt?: number;
}

export const ECG_MEASUREMENTS: EcgMeasurement[] = [
  { code: "ec01", image: 0, rate: 100, pr: 120, qrs: 70, qt: 290 },
  { code: "ec03", image: 0, rate: 245 },
  { code: "ec03", image: 1, rate: 130 },
  { code: "ec04", image: 0, pr: 80, qrs: 110 },
  { code: "ec05", image: 0, rate: 150 },
  { code: "ec06", image: 0, rate: 105, pr: 160, qt: 340 },
  { code: "ec07", image: 0, rate: 65, pr: 300 },
  { code: "ec08", image: 0, rate: 55, pr: 160, qrs: 90 },
  { code: "ec09", image: 0, rate: 53 },
  { code: "ec10", image: 0, rate: 72, pr: 130, qrs: 80 },
  { code: "ec11", image: 0, rate: 110, pr: 100, qrs: 50, qt: 280 },
  { code: "ec12", image: 0, rate: 270, qrs: 50 },
  { code: "ec12", image: 1, rate: 125, pr: 90 },
  { code: "ec13", image: 0, pr: 80, qrs: 100 },
  { code: "ec16", image: 0, rate: 90, qt: 430 },
  { code: "ec17", image: 0, rate: 145, qrs: 50, qt: 310 },
  { code: "ec18", image: 0, rate: 135, pr: 110, qrs: 60 },
  { code: "ec19", image: 0, rate: 195, qrs: 100 },
  { code: "ec20", image: 0, rate: 125, qrs: 60 },
];
