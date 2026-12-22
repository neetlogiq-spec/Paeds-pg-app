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
    const modules = await data.listModules();
    expect(modules.map((m) => m.slug)).toEqual(["abg", "vbg", "xray", "ecg"]);
    const abg = await data.listCases("abg");
    expect(abg).toHaveLength(13);
    expect((await data.listCases("vbg")).map((c) => c.sort_order)).toEqual([4, 5, 9, 11, 12, 15, 19]);
    const c = await data.getCase("bg09-dka-0-and-12-hours");
    expect(c?.samples).toHaveLength(2);
    expect(await data.getCase("nope")).toBeNull();
    expect(await data.listCases("ecg")).toHaveLength(20);
    const wpw = await data.getCase("ec04-wpw-11-years");
    expect(wpw?.images[0]?.src).toBe("/images/ecg/ec04-wpw-11y.png");
    await expect(data.sendReport(null, "hello")).rejects.toThrow(/preview/);
  });

  it("shows nothing when built without Supabase or the preview flag", async () => {
    vi.stubEnv("NEXT_PUBLIC_SHOW_DRAFTS", "");
    vi.resetModules();
    const data = await import("@/lib/data");
    expect(data.dataSource()).toBe("unconfigured");
    expect(await data.listModules()).toEqual([]);
    expect(await data.getCase("bg01-cord-gas-birth-asphyxia")).toBeNull();
  });
});
