import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { allCases, modules } from "../content";
import { hendersonPH } from "@/lib/acidbase";
import { buildSeedSql } from "@/lib/seed-sql";

describe("bundled cases", () => {
  it("have unique slugs and point at a real module", () => {
    const slugs = allCases.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const moduleSlugs = new Set(modules.map((m) => m.slug));
    for (const c of allCases) {
      expect(moduleSlugs.has(c.module), c.slug).toBe(true);
      expect(c.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("are never published without clinician review", () => {
    for (const c of allCases) {
      if (c.status === "published") expect(c.reviewed_by_clinician, c.slug).toBe(true);
    }
  });

  it("ship batch 1 as unreviewed drafts", () => {
    const batch1 = allCases.filter((c) => c.slug.startsWith("bg"));
    expect(batch1).toHaveLength(10);
    expect(batch1.every((c) => c.status === "draft" && !c.reviewed_by_clinician)).toBe(true);
  });

  it("each have questions with answers, a licence and a credit line", () => {
    for (const c of allCases) {
      expect(c.questions.length, c.slug).toBeGreaterThan(0);
      for (const q of c.questions) {
        expect(q.prompt.trim().length, c.slug).toBeGreaterThan(0);
        expect(q.answer.trim().length, c.slug).toBeGreaterThan(0);
      }
      expect(c.licence.length, c.slug).toBeGreaterThan(0);
      expect(c.credit_line.length, c.slug).toBeGreaterThan(0);
    }
  });

  it("have gases that agree with Henderson–Hasselbalch within 0.03", () => {
    for (const c of allCases) {
      for (const s of c.samples) {
        const { ph, pco2, hco3 } = s.values;
        if (ph === undefined || pco2 === undefined || hco3 === undefined) continue;
        expect(Math.abs(hendersonPH(hco3, pco2) - ph), `${c.slug} ${s.label}`).toBeLessThanOrEqual(0.03);
      }
    }
  });
});

describe("seed.sql", () => {
  it("is up to date with the content files (run npm run seed:build)", () => {
    const file = readFileSync(path.join(__dirname, "..", "supabase", "seed.sql"), "utf8");
    expect(file).toBe(buildSeedSql(modules, allCases));
  });

  it("escapes quotes safely", () => {
    const sql = buildSeedSql(modules, allCases);
    expect(sql).toContain("what they don''t");
  });
});
