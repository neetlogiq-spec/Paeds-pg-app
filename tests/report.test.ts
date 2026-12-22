import { describe, expect, it } from "vitest";
import { validateReport } from "@/lib/report";

describe("validateReport", () => {
  it("accepts a normal report and trims it", () => {
    expect(validateReport("  Typo in Q2  ")).toEqual({ ok: true, spam: false, message: "Typo in Q2" });
  });

  it("rejects empty, too short or too long reports", () => {
    expect(validateReport(undefined).ok).toBe(false);
    expect(validateReport(" a ").ok).toBe(false);
    expect(validateReport("x".repeat(2001)).ok).toBe(false);
  });

  it("puts the question it is about in front", () => {
    expect(validateReport("wrong unit", "", "Question 2")).toMatchObject({ message: "Question 2: wrong unit" });
  });

  it("flags the hidden field as spam", () => {
    expect(validateReport("hello there", "http://spam")).toMatchObject({ ok: true, spam: true });
  });
});
