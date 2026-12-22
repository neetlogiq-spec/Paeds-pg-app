import { describe, expect, it } from "vitest";
import { hendersonPH } from "@/lib/acidbase";
import { isCorrect, makeDrill, parseNumber, seeded, type Level } from "@/lib/drill";

describe("practice gases", () => {
  const answers: Record<string, Set<string>> = {};
  for (const level of [1, 2, 3] as Level[]) {
    it(`level ${level}: 4,000 gases are consistent, plausible and clear of every cut-off`, () => {
      const r = seeded(level);
      for (let i = 0; i < 4000; i++) {
        const { gas, reading, questions } = makeDrill(level, r);
        expect(gas.ph).toBe(hendersonPH(gas.hco3, gas.pco2));
        expect(gas.ph).toBeGreaterThanOrEqual(6.9);
        expect(gas.ph).toBeLessThanOrEqual(7.75);
        expect(Math.min(Math.abs(gas.ph - 7.35), Math.abs(gas.ph - 7.45))).toBeGreaterThanOrEqual(0.009);
        expect(reading.warning).toBeNull();
        if (reading.expectedPco2 && reading.compensation !== "appropriate") {
          const { low, high } = reading.expectedPco2;
          expect(Math.max(low - gas.pco2, gas.pco2 - high)).toBeGreaterThanOrEqual(2);
        }
        for (const q of questions) {
          expect(isCorrect(q, q.answer), q.prompt).toBe(true);
          expect(q.explain.length).toBeGreaterThan(5);
          if (q.options) {
            expect(q.options.map((o) => o.value)).toContain(q.answer);
            expect(q.options.filter((o) => isCorrect(q, o.value))).toHaveLength(1);
            (answers[`${q.prompt.replace(/\d+/g, "#")}`] ??= new Set()).add(q.answer);
          } else {
            expect(isCorrect(q, String(Number(q.answer) + q.tolerance + 1))).toBe(false);
          }
        }
      }
    });
  }

  it("makes every kind of compensation and acidosis the right answer sometimes", () => {
    expect(answers["The measured pCO# is #. What does that mean?"].size).toBe(3);
    expect(answers["The HCO# is #. What does that mean?"].size).toBe(4);
    expect(answers["What kind of metabolic acidosis is this?"].size).toBe(4);
    expect(answers["What is the primary process?"].size).toBe(6);
    expect(answers["What does the pH show?"].size).toBe(3);
  });

  it("reads typed numbers the way people type them", () => {
    expect(parseNumber(" 24,5 ")).toBe(24.5);
    expect(parseNumber("−5")).toBe(-5);
    expect(parseNumber("")).toBeNull();
    expect(parseNumber("0x10")).toBeNull();
    expect(parseNumber("about 20")).toBeNull();
  });
});
