import { beforeAll, describe, expect, it, vi } from "vitest";

describe("bundled draft preview", () => {
  beforeAll(() => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
    vi.stubEnv("NEXT_PUBLIC_SHOW_DRAFTS", "1");
  });

  it("loads modules, cases and one case from the bundled content", async () => {
    vi.resetModules();
    const data = await import("@/lib/data");
    expect(data.dataSource()).toBe("bundled");
    const { modules, cases } = await data.loadLibrary();
    expect(modules.map((m) => m.slug)).toEqual(["abg", "vbg", "xray", "ecg"]);
    expect(cases).toHaveLength(60);
    expect(cases.filter((c) => c.module === "abg")).toHaveLength(13);
    expect(cases.filter((c) => c.module === "vbg").map((c) => c.sort_order)).toEqual([4, 5, 9, 11, 12, 15, 19]);
    expect(data.findCase(cases, "bg09-dka-0-and-12-hours")?.samples).toHaveLength(2);
    expect(data.findCase(cases, "ec04")?.images[0]?.src).toBe("/images/ecg/ec04-wpw-11y.png");
    expect(data.findCase(cases, "nope")).toBeNull();
    await expect(data.sendReport(null, "hello")).rejects.toThrow(/preview/);
  });

  it("shows nothing when built without Supabase or the preview flag", async () => {
    vi.stubEnv("NEXT_PUBLIC_SHOW_DRAFTS", "");
    vi.resetModules();
    const data = await import("@/lib/data");
    expect(data.dataSource()).toBe("unconfigured");
    expect(await data.loadLibrary()).toEqual({ modules: [], cases: [] });
  });
});

describe("live database", () => {
  it("reads published rows and sends a report with the case id", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://db.example");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "anon");
    const { allCases, modules } = await import("../content");
    const rows = allCases.map(({ module, ...c }, i) => ({ ...c, id: `id-${i}`, module_slug: module, created_at: "2026-01-01" }));
    const sent: { url: string; body: unknown }[] = [];
    vi.stubGlobal("fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (init?.method === "POST") {
        sent.push({ url, body: JSON.parse(String(init.body)) });
        return new Response(null, { status: 201 });
      }
      return Response.json(url.includes("/modules") ? modules : rows);
    });
    vi.resetModules();
    const data = await import("@/lib/data");
    expect(data.dataSource()).toBe("supabase");
    const library = await data.loadLibrary();
    expect(library.cases).toHaveLength(60);
    const bg07 = data.findCase(library.cases, "bg07")!;
    expect(bg07).toMatchObject({ module: "abg", id: rows.find((r) => r.slug === bg07.slug)!.id });
    await data.sendReport(bg07.id, "Question 2: check the gap");
    expect(sent).toHaveLength(1);
    expect(sent[0].url).toContain("/rest/v1/reports");
    expect(sent[0].body).toEqual({ case_id: bg07.id, message: "Question 2: check the gap" });

    vi.stubGlobal("fetch", async () => Response.json({ message: "down" }, { status: 500 }));
    await expect(data.loadLibrary()).rejects.toThrow(/didn't load/);
    vi.unstubAllGlobals();
  });
});
