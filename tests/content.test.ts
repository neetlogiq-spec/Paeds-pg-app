import fs from "node:fs";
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

  it("have a unique short code, which links use so they don't name the diagnosis", () => {
    const codes = allCases.map((c) => c.slug.split("-")[0]);
    expect(new Set(codes).size).toBe(codes.length);
    for (const code of codes) expect(code).toMatch(/^[a-z]{2}\d{2}$/);
  });

  it("are never published without a reviewer", () => {
    for (const c of allCases) {
      if (c.status === "published") expect(c.reviewed_by, c.slug).not.toBeNull();
    }
  });

  it("ship blood gas batches 1 and 2 as unreviewed drafts", () => {
    const bloodGas = allCases.filter((c) => c.slug.startsWith("bg"));
    expect(bloodGas).toHaveLength(20);
    expect(bloodGas.every((c) => c.status === "draft" && c.reviewed_by === null)).toBe(true);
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

describe("X-ray batches 1 and 2", () => {
  const xray = allCases.filter((c) => c.module === "xray");

  it("has twenty drafts with sort orders 1 to 20", () => {
    expect(xray).toHaveLength(20);
    expect(xray.map((c) => c.sort_order).sort((a, b) => a - b)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
    for (const c of xray) expect(c.status, c.slug).toBe("draft");
  });

  it("ships every film with the site, with alt text, a CC BY 4.0 licence and a Cureus source", () => {
    for (const c of xray) {
      expect(c.images.length, c.slug).toBeGreaterThan(0);
      for (const img of c.images) {
        expect(img.src, c.slug).toMatch(/^\/images\/xray\/[a-z0-9-]+\.jpg$/);
        const file = path.join(__dirname, "..", "public", img.src ?? "");
        expect(fs.existsSync(file), file).toBe(true);
        expect(img.alt.length, c.slug).toBeGreaterThan(20);
        expect(img.licence, c.slug).toBe("CC BY 4.0");
        expect(img.source_url, c.slug).toMatch(/^https:\/\/doi\.org\/10\.7759\/cureus\.\d+$/);
      }
    }
  });
});

describe("ECG batches 1 and 2", () => {
  const ecg = allCases.filter((c) => c.module === "ecg");

  it("has twenty drafts, nine of them newborns and infants, each with at least one tracing and no gas samples", () => {
    expect(ecg).toHaveLength(20);
    expect(ecg.filter((c) => c.age_group === "newborn" || c.age_group === "infant")).toHaveLength(9);
    for (const c of ecg) {
      expect(c.status, c.slug).toBe("draft");
      expect(c.samples, c.slug).toHaveLength(0);
      expect(c.images.length, c.slug).toBeGreaterThan(0);
    }
  });

  it("ships every tracing with the site, with alt text, credit, licence and source", () => {
    for (const c of ecg) {
      for (const img of c.images) {
        expect(img.src, c.slug).toMatch(/^\/images\/ecg\/[a-z0-9-]+\.png$/);
        const file = path.join(__dirname, "..", "public", img.src ?? "");
        expect(fs.existsSync(file), file).toBe(true);
        expect(img.alt.length, c.slug).toBeGreaterThan(20);
        expect(img.credit, c.slug).toMatch(/PhysioNet|ZZU pECG dataset/);
        expect(img.licence, c.slug).toMatch(/^(CC BY 4\.0|ODC-By 1\.0)$/);
        expect(img.caption, c.slug).toMatch(/written for teaching/);
        expect(img.source_url, c.slug).toMatch(/^https:\/\/(physionet\.org\/content\/|doi\.org\/10\.6084\/m9\.figshare\.27078763$)/);
      }
    }
  });
});
