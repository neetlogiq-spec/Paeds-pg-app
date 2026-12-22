import { describe, expect, it } from "vitest";
import { allCases } from "../content";
import { readGas } from "@/lib/gas";

/** Reads a sample from a bundled case the way the calculators page would. */
function read(prefix: string, sample = 0) {
  const c = allCases.find((x) => x.slug.startsWith(`${prefix}-`))!;
  const { ph, pco2, hco3, na, cl, albumin_gdl, lactate } = c.samples[sample].values;
  return readGas({
    ph: ph!, pco2: pco2!, hco3: hco3!, na, cl, albumin: albumin_gdl, lactate,
    newborn: c.age_group === "newborn",
    venous: c.samples[sample].sample_type !== "ABG",
  });
}

// Each expectation is the reviewed worked answer in the case itself.
describe("readGas agrees with the worked cases", () => {
  it("bg01: mixed acidosis in a cord gas", () => expect(read("bg01").primary).toBe("mixed-acidosis"));
  it("bg02: pure acute respiratory acidosis from a preterm baseline", () => {
    expect(read("bg02")).toMatchObject({ primary: "respiratory-acidosis", compensation: "acute" });
  });
  it("bg04: compensated high gap acidosis, delta 0.94", () => {
    expect(read("bg04")).toMatchObject({
      primary: "metabolic-acidosis", compensation: "appropriate", gap: 28, delta: { ratio: 0.94, band: "pure-high-gap" },
      disorders: ["High anion gap metabolic acidosis"],
    });
  });
  it("bg05: compensated metabolic alkalosis", () => {
    expect(read("bg05")).toMatchObject({ primary: "metabolic-alkalosis", compensation: "appropriate" });
  });
  it("bg06: normal gap acidosis", () => {
    expect(read("bg06").disorders).toEqual(["Normal anion gap metabolic acidosis"]);
  });
  it("bg07: albumin uncovers a high gap on top of a normal gap acidosis", () => {
    expect(read("bg07")).toMatchObject({ gap: 14, correctedGap: 18, delta: { ratio: 0.5, band: "mixed" } });
  });
  it("bg08: respiratory plus high gap metabolic acidosis", () => {
    expect(read("bg08").disorders).toEqual(["High anion gap metabolic acidosis", "Respiratory acidosis"]);
  });
  it("bg09: ketoacidosis at arrival, hyperchloraemic at 12 hours", () => {
    expect(read("bg09", 0).disorders).toEqual(["High anion gap metabolic acidosis"]);
    expect(read("bg09", 1).disorders).toEqual(["Normal anion gap metabolic acidosis"]);
  });
  it("bg10: normal pH, two disorders, and the alkalosis isn't called chronic", () => {
    const r = read("bg10");
    expect(r.ph).toBe("normal");
    expect(r.disorders).toEqual(["Respiratory alkalosis", "High anion gap metabolic acidosis"]);
  });
  it("bg14: not fully compensating", () => expect(read("bg14").compensation).toBe("added-respiratory-acidosis"));
  it("bg15: two alkaloses, and a gap of 16 is not over-called", () => {
    expect(read("bg15").disorders).toEqual(["Metabolic alkalosis", "Respiratory alkalosis"]);
  });
  it("bg16: compensated normal gap acidosis", () => {
    expect(read("bg16")).toMatchObject({ compensation: "appropriate", disorders: ["Normal anion gap metabolic acidosis"] });
  });
  it("bg18: metabolic alkalosis with a pCO2 above what it explains", () => {
    expect(read("bg18").disorders).toEqual(["Metabolic alkalosis", "Respiratory acidosis"]);
  });
  it("bg19: compensated pure high gap acidosis, delta 0.84", () => {
    expect(read("bg19")).toMatchObject({ compensation: "appropriate", delta: { ratio: 0.84, band: "pure-high-gap" } });
  });
});

describe("readGas edge cases", () => {
  it("calls a normal gas normal", () => {
    expect(readGas({ ph: 7.4, pco2: 40, hco3: 24 })).toMatchObject({ primary: "none", disorders: [], warning: null });
  });
  it("warns when the three values can't belong together", () => {
    expect(readGas({ ph: 7.2, pco2: 40, hco3: 24 }).warning).toMatch(/don't fit together/);
  });
  it("finds a high gap acidosis hidden by an alkalosis", () => {
    const r = readGas({ ph: 7.43, pco2: 41, hco3: 26, na: 145, cl: 90 });
    expect(r.disorders).toContain("High anion gap metabolic acidosis");
  });
  it("allows a venous pCO2 to run a little high", () => {
    const g = { ph: 7.24, pco2: 29, hco3: 12 };
    expect(readGas(g).compensation).toBe("added-respiratory-acidosis");
    expect(readGas({ ...g, venous: true }).compensation).toBe("appropriate");
  });
});
