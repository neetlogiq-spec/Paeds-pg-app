import { describe, expect, it } from "vitest";
import {
  emptyProgress, finishCase, INTERVAL_DAYS, mergeProgress, parseProgress, patchCase, pickNext, recordDrill, scoreOf, stateOf,
} from "@/lib/progress";

const NOW = new Date(2026, 11, 22, 15, 0).getTime();
const days = (n: number) => NOW + n * 86_400_000;
const c = (slug: string, module: "abg" | "ecg", sort_order = 1) => ({ slug, module, sort_order });

describe("when a case comes back", () => {
  it("brings a missed case back the next morning", () => {
    const p = finishCase(emptyProgress(), "a", [2, 0, 2], NOW);
    expect(stateOf(p.cases.a, NOW)).toBe("done");
    expect(stateOf(p.cases.a, new Date(2026, 11, 23, 0, 1).getTime())).toBe("due");
  });
  it("spaces clean runs further and further apart, up to the last step", () => {
    let p = emptyProgress();
    const seen: number[] = [];
    for (let i = 0; i < 5; i++) {
      p = finishCase(p, "a", [2, 2], NOW);
      seen.push(INTERVAL_DAYS[p.cases.a.box]);
    }
    expect(seen).toEqual([7, 21, 60, 60, 60]);
    expect(INTERVAL_DAYS[finishCase(p, "a", [0, 2], NOW).cases.a.box]).toBe(1);
  });
  it("brings a partly right first try back in 3 days", () => {
    const p = finishCase(emptyProgress(), "a", [1, 2], NOW);
    expect(stateOf(p.cases.a, days(2))).toBe("done");
    expect(stateOf(p.cases.a, days(3))).toBe("due");
  });
  it("scores marks from 0 to 1", () => {
    expect(scoreOf([2, 1, 0, 1])).toBe(0.5);
    expect(scoreOf([])).toBe(0);
  });
});

describe("pickNext", () => {
  const cases = [c("a", "abg"), c("b", "abg", 2), c("x", "ecg")];
  it("goes to an open case first, then a due one, then the least practised module", () => {
    let p = finishCase(emptyProgress(), "a", [0], NOW);
    expect(pickNext(cases, p, NOW)?.slug).toBe("x");
    expect(pickNext(cases, p, days(2))?.slug).toBe("a");
    p = patchCase(p, "b", { open: [2, null] });
    expect(pickNext(cases, p, days(2))?.slug).toBe("b");
    expect(pickNext(cases, p, days(2), "b")?.slug).toBe("a");
  });
  it("returns null when nothing is left", () => {
    let p = emptyProgress();
    for (const x of cases) p = finishCase(p, x.slug, [2], NOW);
    expect(pickNext(cases, p, NOW)).toBeNull();
  });
});

describe("saved and imported progress", () => {
  it("survives a round trip", () => {
    const p = recordDrill(patchCase(finishCase(emptyProgress(), "a", [2, 1], NOW), "a", { star: true, note: "Winter's" }), "gap", true);
    expect(parseProgress(JSON.parse(JSON.stringify(p)))).toEqual(p);
  });
  it("drops anything that isn't valid", () => {
    expect(parseProgress(null)).toBeNull();
    expect(parseProgress({ v: 2, cases: {} })).toBeNull();
    const p = parseProgress({ v: 1, cases: { "<b>": {}, ok: { last: [9], box: 99, runs: 3, note: 5 } }, drills: { gap: { n: 1, ok: 7 } } })!;
    expect(Object.keys(p.cases)).toEqual(["ok"]);
    expect(p.cases.ok).toMatchObject({ last: [], box: 4, runs: 0, note: "" });
    expect(p.drills.gap).toEqual({ n: 1, ok: 1 });
  });
  it("merges two devices, keeping the newer attempt, stars and notes", () => {
    const phone = patchCase(finishCase(emptyProgress(), "a", [0], NOW), "a", { star: true, note: "phone" });
    const laptop = finishCase(emptyProgress(), "a", [2], days(1));
    expect(mergeProgress(phone, laptop).cases.a).toMatchObject({ last: [2], star: true, note: "phone" });
  });
});
