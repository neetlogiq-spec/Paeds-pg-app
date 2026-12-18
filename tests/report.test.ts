import { describe, expect, it } from "vitest";
import { validateReport } from "@/lib/report";

describe("validateReport", () => {
  it("accepts a normal report and trims it", () => {
    expect(validateReport({ caseSlug: "bg01-cord-gas-birth-asphyxia", message: "  Typo in Q2  " })).toEqual({
      ok: true,
      spam: false,
      caseSlug: "bg01-cord-gas-birth-asphyxia",
      message: "Typo in Q2",
    });
  });

  it("rejects bad input", () => {
    expect(validateReport(null).ok).toBe(false);
    expect(validateReport({ caseSlug: "../etc", message: "hello" }).ok).toBe(false);
    expect(validateReport({ caseSlug: "bg01", message: " a " }).ok).toBe(false);
    expect(validateReport({ caseSlug: "bg01", message: "x".repeat(2001) }).ok).toBe(false);
  });

  it("flags the hidden field as spam", () => {
    const r = validateReport({ caseSlug: "bg01", message: "hello there", website: "http://spam" });
    expect(r).toMatchObject({ ok: true, spam: true });
  });
});
