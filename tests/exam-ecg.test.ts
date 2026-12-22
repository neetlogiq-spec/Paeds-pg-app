import { describe, expect, it } from "vitest";
import { allCases } from "../content";
import { alveolarArterialGradient, pfRatio } from "@/lib/acidbase";
import { ecgGain, mmToMs, normalLimits, placeAgainst, qtc, rateFromRR } from "@/lib/ecg";
import { clock, nextStation, parseExam, pickStations, startExam, tick } from "@/lib/exam";

describe("exam clock", () => {
  const e = startExam(["a", "b", "c"], 5, 0);
  it("moves on at the bell and ends in marking", () => {
    expect(tick(e, 299_999)).toBe(e);
    expect(tick(e, 300_000)).toMatchObject({ at: 1, endsAt: 600_000, phase: "run" });
    expect(tick(e, 3_600_000).phase).toBe("mark");
  });
  it("gives a full station after finishing early", () => {
    expect(nextStation(e, 60_000)).toMatchObject({ at: 1, endsAt: 360_000 });
  });
  it("rejects damaged saves", () => {
    expect(parseExam(JSON.parse(JSON.stringify(e)))).toEqual(e);
    expect(parseExam({ ...e, at: 9 })).toBeNull();
    expect(parseExam(null)).toBeNull();
  });
  it("shares stations between modules without repeats", () => {
    const got = pickStations(allCases, 8);
    expect(new Set(got).size).toBe(8);
    for (const m of ["abg", "vbg", "xray", "ecg"]) {
      expect(got.filter((s) => allCases.find((c) => c.slug === s)?.module === m)).toHaveLength(2);
    }
    expect(pickStations(allCases.slice(0, 3), 10)).toHaveLength(3);
  });
  it("formats the time left", () => expect(clock(65_000)).toBe("1:05"));
});

describe("ECG sums", () => {
  it("matches the worked cases", () => {
    expect(rateFromRR(600)).toBe(100); // ec01
    expect(qtc(290, 600)).toBe(374); // ec01: about 0.37 s
    expect(qtc(340, 570)).toBe(450); // ec06: about 0.45 s
    expect(qtc(430, 670)).toBe(525); // ec16: about 0.53 s
    expect(qtc(400, 1000, "fridericia")).toBe(400);
  });
  it("reads paper at 25 mm/s", () => expect(mmToMs(5)).toBe(200));
  it("knows which tracings are drawn at half gain", () => {
    const half = allCases.filter((c) => c.module === "ecg" && c.images.some((i) => ecgGain(i.caption) === 5)).map((c) => c.slug.slice(0, 4));
    expect(half.sort()).toEqual(["ec09", "ec13"]);
  });
  it("places a measurement against the published limits", () => {
    const l = normalLimits("pr", "male", 15)!;
    expect(l).toEqual([104, 136, 188]);
    expect(placeAgainst(300, l)).toBe("above"); // ec07
    expect(normalLimits("pr", "male", 0.5)).toBeNull();
    expect(normalLimits("rate", "female", 3.9)).toEqual([69, 98, 138]);
  });
});

describe("oxygenation", () => {
  it("computes the A–a gradient and P/F ratio", () => {
    expect(alveolarArterialGradient(0.21, 40, 90)).toBe(9.7);
    expect(pfRatio(60, 0.4)).toBe(150);
  });
});
