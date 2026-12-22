import { describe, expect, it } from "vitest";
import { allCases } from "../content";
import { ECG_MEASUREMENTS } from "../content/ecg-measurements";
import { NEWER_GUIDELINES } from "../content/newer-guidelines";
import { asked, isClose, nextTracing } from "@/lib/ecg-drill";
import { current, fingerprint, parseReview, reviewSql } from "@/lib/review";

const byCode = (code: string) => allCases.find((c) => c.slug.startsWith(`${code}-`));

describe("ECG measuring drill", () => {
  it("uses only values that the case's own answers give", () => {
    for (const m of ECG_MEASUREMENTS) {
      const c = byCode(m.code)!;
      expect(c.images[m.image]?.src, m.code).toBeTruthy();
      const text = c.questions.map((q) => q.answer).join(" ");
      if (m.rate) expect(text, `${m.code} rate`).toMatch(new RegExp(`\\b${m.rate} per minute`));
      for (const k of ["pr", "qrs", "qt"] as const) if (m[k]) expect(text, `${m.code} ${k}`).toContain((m[k]! / 1000).toFixed(2));
      expect(asked(m).length).toBeGreaterThan(0);
    }
  });
  it("accepts seconds or ms, within the allowance", () => {
    expect(isClose("pr", 120, "0.12")).toBe(true);
    expect(isClose("pr", 120, "140")).toBe(true);
    expect(isClose("pr", 120, "0.15")).toBe(false);
    expect(isClose("rate", 100, "109")).toBe(true);
    expect(isClose("rate", 100, "115")).toBe(false);
    expect(isClose("qt", 290, "")).toBe(false);
  });
  it("never repeats the tracing just seen", () => {
    for (let last = 0; last < 5; last++) for (const r of [0, 0.3, 0.6, 0.999]) expect(nextTracing(5, last, () => r)).not.toBe(last);
  });
});

describe("review sheet", () => {
  const [a, b] = allCases;
  it("writes SQL only for approved cases and keeps notes inside comments", () => {
    const r = parseReview({
      [a.slug]: { verdict: "ok", note: "", seen: fingerprint(a) },
      [b.slug]: { verdict: "change", note: "dose\n'; drop table cases; --", seen: fingerprint(b) },
      "bad slug'": { verdict: "ok", note: "", seen: "x" },
    });
    const lines = reviewSql(allCases, r).split("\n");
    expect(lines.filter((l) => l && !l.startsWith("--"))).toEqual([`select public.publish_case('${a.slug}', 'clinician');`]);
  });
  it("drops a decision when the case text changes", () => {
    const r = parseReview({ [a.slug]: { verdict: "ok", note: "", seen: fingerprint(a) } });
    expect(current(r, a)?.verdict).toBe("ok");
    expect(current(r, { ...a, vignette: `${a.vignette} More.` })).toBeNull();
  });
  it("lists newer guidelines only for real cases", () => {
    for (const code of Object.keys(NEWER_GUIDELINES)) expect(byCode(code), code).toBeTruthy();
  });
});
