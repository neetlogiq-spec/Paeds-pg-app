import { describe, expect, it } from "vitest";
import {
  anionGap,
  chlorideEffectOnBE,
  compareToRange,
  correctedAnionGap,
  correctedSodium,
  deltaRatio,
  hendersonPH,
  metabolicAlkalosisExpectedPco2,
  oxygenationIndex,
  respiratoryAcidosisExpectedHco3,
  respiratoryAlkalosisExpectedHco3,
  urineAnionGap,
  wintersExpectedPco2,
} from "@/lib/acidbase";

// Expected numbers are the worked answers in "Blood gas cases, batch 1".
describe("anion gap", () => {
  it("matches the worked cases", () => {
    expect(anionGap(138, 103, 7)).toBe(28); // case 4
    expect(anionGap(134, 113, 11)).toBe(10); // case 6
    expect(anionGap(136, 110, 12)).toBe(14); // case 7
    expect(anionGap(140, 104, 15)).toBe(21); // case 10
  });

  it("corrects for low albumin", () => {
    expect(correctedAnionGap(14, 2.4)).toBe(18); // case 7
    expect(correctedAnionGap(12, 4.0)).toBe(12);
  });

  it("rejects missing values", () => {
    expect(() => anionGap(Number.NaN, 100, 20)).toThrow();
  });
});

describe("delta ratio", () => {
  it("classifies each band", () => {
    expect(deltaRatio(18, 12)).toMatchObject({ ratio: 0.5, band: "mixed" }); // case 7
    expect(deltaRatio(28, 7)).toMatchObject({ ratio: 0.94, band: "pure-high-gap" }); // case 4
    expect(deltaRatio(28, 6)).toMatchObject({ ratio: 0.89, band: "pure-high-gap" }); // case 9
    expect(deltaRatio(13, 14).band).toBe("normal-gap");
    expect(deltaRatio(30, 18).band).toBe("added-metabolic-alkalosis");
  });

  it("needs HCO3 below normal", () => {
    expect(() => deltaRatio(20, 24)).toThrow();
  });
});

describe("expected compensation", () => {
  it("uses Winter's formula for metabolic acidosis", () => {
    expect(wintersExpectedPco2(7)).toEqual({ expected: 18.5, low: 16.5, high: 20.5 }); // case 4
    expect(wintersExpectedPco2(11).expected).toBe(24.5); // case 6
    expect(wintersExpectedPco2(15).expected).toBe(30.5); // case 10
  });

  it("handles metabolic alkalosis", () => {
    expect(metabolicAlkalosisExpectedPco2(36)).toEqual({ expected: 46.2, low: 44.2, high: 48.2 }); // case 5
  });

  it("handles respiratory acidosis, acute and chronic", () => {
    expect(respiratoryAcidosisExpectedHco3(48, "acute")).toBe(24.8); // case 8
    expect(respiratoryAcidosisExpectedHco3(68, "acute", 22)).toBe(24.8); // case 2, preterm baseline
    expect(respiratoryAcidosisExpectedHco3(60, "chronic")).toBe(31);
  });

  it("handles respiratory alkalosis, acute and chronic", () => {
    expect(respiratoryAlkalosisExpectedHco3(30, "acute")).toBe(22);
    expect(respiratoryAlkalosisExpectedHco3(30, "chronic")).toBe(19);
  });

  it("places a measured value against a range", () => {
    const r = wintersExpectedPco2(15);
    expect(compareToRange(24, r)).toBe("below"); // case 10: added respiratory alkalosis
    expect(compareToRange(30, r)).toBe("within");
    expect(compareToRange(35, r)).toBe("above");
  });
});

describe("other formulas", () => {
  it("computes the urine anion gap", () => {
    expect(urineAnionGap(20, 25, 60)).toBe(-15); // case 6
  });

  it("computes the oxygenation index", () => {
    expect(Math.round(oxygenationIndex(14, 1.0, 38))).toBe(37); // case 3 postductal
    expect(Math.round(oxygenationIndex(14, 1.0, 62))).toBe(23); // case 3 preductal
    expect(() => oxygenationIndex(14, 21, 60)).toThrow();
  });

  it("corrects sodium for glucose", () => {
    expect(Math.round(correctedSodium(131, 27.0))).toBe(140); // case 9
  });

  it("gives the chloride effect on base excess", () => {
    expect(chlorideEffectOnBE(139, 114)).toBe(-7); // case 9 at 12 h
  });

  it("computes pH from Henderson–Hasselbalch", () => {
    expect(hendersonPH(24, 40)).toBe(7.4);
    expect(() => hendersonPH(0, 40)).toThrow();
  });
});
