import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const PAGES = [
  "", "cases/", "case/?c=bg04", "case/?c=ec01", "case/?c=xr07", "drill/", "exam/", "progress/", "reference/", "calculators/",
  "gas-guide/", "ecg-guide/", "xray-guide/", "about/", "ecg-drill/", "review/",
];

async function finishCase(page: Page, mark: "1" | "2" | "3") {
  const check = page.getByRole("button", { name: "Check the answer" });
  await expect(check).toBeVisible();
  while (await check.isVisible()) {
    await page.locator("h1").click();
    await page.keyboard.press("Enter");
    await expect(page.locator(".marks").last()).toBeVisible();
    await page.keyboard.press(mark);
  }
  await expect(page.getByRole("heading", { name: "Case done" })).toBeVisible();
}

test("every page loads without errors and fits the screen", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  for (const path of PAGES) {
    await page.goto(path);
    await expect(page.locator("h1").first()).toBeVisible();
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over, `${path} scrolls sideways`).toBeLessThanOrEqual(0);
  }
  expect(errors).toEqual([]);
});

test("a case hides its point until you finish, then saves the score", async ({ page }) => {
  await page.goto("case/?c=bg08");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("main")).not.toContainText("Acute severe asthma; normal-looking");
  await finishCase(page, "1");
  await expect(page.locator(".takeaway")).toContainText("Acute severe asthma");
  await page.reload();
  await expect(page.getByRole("link", { name: "1 of 60 done" })).toBeVisible();

  // Missed today, so due again a day later.
  await page.clock.install({ time: Date.now() + 25 * 3600_000 });
  await page.goto("cases/?show=due");
  await expect(page.getByText("1 case", { exact: true })).toBeVisible();
});

test("mixed practice moves on to another case", async ({ page }) => {
  await page.goto("");
  await page.getByRole("link", { name: "Start", exact: true }).click();
  const first = await page.locator("h1").textContent();
  await finishCase(page, "3");
  await page.getByRole("button", { name: "Next case" }).click();
  await expect(page.locator("h1")).not.toHaveText(first!);
  await expect(page.getByRole("button", { name: "Check the answer" })).toBeVisible();
});

test("old links still work", async ({ page }) => {
  await page.goto("case/?slug=bg04-organic-acidaemia");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Day-5 baby");
  await page.goto("module/?slug=ecg");
  await expect(page.getByText("20 cases")).toBeVisible();
  await page.goto("case/?c=zz99");
  await expect(page.locator("main")).toContainText(/find|exist|available/i);
});

test("ECG calipers measure, and give a QTc", async ({ page }) => {
  await page.goto("case/?c=ec01");
  await page.getByRole("button", { name: /measure/i }).first().click();
  const viewer = page.getByRole("dialog", { name: "ECG viewer" });
  await viewer.getByRole("button", { name: "Measure time" }).click();
  const read = viewer.locator(".readout");
  await expect(read).toContainText("small squares");
  const before = await read.textContent();
  await viewer.getByLabel("Caliper 2").focus();
  await page.keyboard.press("ArrowRight");
  await expect(read).not.toHaveText(before!);
  await viewer.getByRole("button", { name: /Keep as R–R/ }).click();
  await expect(read).toContainText("R–R kept");
  await viewer.getByLabel("Caliper 2").focus();
  for (let i = 0; i < 6; i++) await page.keyboard.press("Shift+ArrowLeft");
  await expect(read).toContainText("QTc");
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
});

for (const level of ["One disorder", "Find the second", "Full acidosis"]) {
  test(`gas drill: ${level}`, async ({ page }) => {
    await page.goto("drill/");
    await page.getByRole("radio", { name: level }).check();
    const next = page.getByRole("button", { name: "Next gas" });
    for (let i = 0; i < 8 && !(await next.isVisible()); i++) {
      const step = page.locator(".qa > li").last();
      const box = step.getByRole("textbox");
      if (await box.count()) {
        await box.fill("20");
        await box.press("Enter");
      } else await step.getByRole("button").first().click();
      await expect(page.locator(".verdict")).toHaveCount(i + 1);
    }
    await next.click();
    await expect(page.locator(".verdict")).toHaveCount(0);
    await expect(page.getByText("Your accuracy so far")).toBeVisible();
  });
}

test("exam: the bell moves you on, then you mark and it is saved", async ({ page }) => {
  await page.clock.install();
  await page.goto("exam/");
  await page.getByRole("radio", { name: "3", exact: true }).check();
  await page.getByRole("radio", { name: "3 min" }).check();
  await page.getByRole("button", { name: "Start: 3 stations, 9 minutes" }).click();
  await page.getByRole("textbox").first().fill("My first answer");
  await page.clock.runFor(181_000);
  await expect(page.getByText("Station 2 of 3")).toBeVisible();
  await page.getByRole("button", { name: "Move on" }).click();
  page.once("dialog", (d) => d.accept());
  await page.reload();
  await expect(page.getByText("Station 3 of 3")).toBeVisible();
  await page.getByRole("button", { name: "Finish" }).click();
  await expect(page.getByText("My first answer")).toBeVisible();
  for (const b of await page.locator(".marks .m1").all()) await b.click();
  await page.getByRole("button", { name: "See the result" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("50% by your own marking");
  await expect(page.getByRole("link", { name: "3 of 60 done" })).toBeVisible();
});

test("progress moves to another device through a file", async ({ page, browser, baseURL }) => {
  await page.goto("case/?c=ec01");
  await finishCase(page, "3");
  await page.goto("progress/");
  const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Save to a file" }).click()]);
  const other = await (await browser.newContext({ baseURL })).newPage();
  await other.goto("progress/");
  await other.locator("input[type=file]").setInputFiles({ name: "p.json", mimeType: "application/json", buffer: readFileSync(await file.path()) });
  await expect(other.getByText("Progress added to this device.")).toBeVisible();
  await expect(other.getByText("1 of 60 done")).toBeVisible();
  await other.locator("input[type=file]").setInputFiles({ name: "x.json", mimeType: "application/json", buffer: Buffer.from("[1]") });
  await expect(other.getByText("That file isn't a Paeds PG progress file.")).toBeVisible();
});

test("the whole-gas calculator reads the example", async ({ page }) => {
  await page.goto("calculators/");
  await page.getByRole("button", { name: "Try an example" }).click();
  await expect(page.locator("#whole-gas .reading")).toContainText(/acidosis/i);
  await expect(page.locator("#whole-gas .steps > li").first()).toBeVisible();
});

test("works with no connection after the images are saved", async ({ page, context }) => {
  await page.goto("progress/");
  await page.evaluate(async () => void (await navigator.serviceWorker.ready));
  await page.getByRole("button", { name: /Save all/ }).click();
  await expect(page.getByText(/Everything works offline/)).toBeVisible({ timeout: 20_000 });
  await context.setOffline(true);
  for (const [path, picture] of [["", false], ["case/?c=xr07", true], ["case/?c=ec05", true], ["drill/", false], ["ecg-guide/", false]] as const) {
    await page.goto(path);
    await expect(page.locator("h1").first()).toBeVisible();
    if (picture) await expect.poll(() => page.locator(".film img").first().evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  }
  await page.goto("cases/");
  await page.locator(".cases a").first().click();
  await expect(page.getByRole("button", { name: "Check the answer" })).toBeVisible();
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`accessibility: ${colorScheme}`, async ({ page }) => {
    test.setTimeout(60_000);
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    const found: string[] = [];
    for (const path of PAGES) {
      await page.goto(path);
      await expect(page.locator("h1").first()).toBeVisible();
      if (path.startsWith("case/")) await page.getByRole("button", { name: "Just show me everything" }).click();
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      for (const v of violations) found.push(`${path || "home"}: ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.html.slice(0, 140)).join(" | ")}`);
    }
    expect(found).toEqual([]);
  });
}

test("ECG measuring drill marks each value", async ({ page }) => {
  await page.goto("ecg-drill/");
  const boxes = page.locator("form input");
  await expect(boxes.first()).toBeVisible();
  for (const b of await boxes.all()) await b.fill("3");
  await page.getByRole("button", { name: "Check my measurements" }).click();
  await expect(page.locator(".verdict.no")).toHaveCount(await boxes.count());
  await expect(page.getByText("Your accuracy so far")).toBeVisible();
  await page.getByRole("button", { name: "Next ECG" }).click();
  await expect(page.locator(".verdict")).toHaveCount(0);
});

test("a clinician's decisions become SQL to run", async ({ page }) => {
  await page.goto("review/");
  await expect(page.getByLabel("Case", { exact: true })).toContainText("bg07");
  await page.getByRole("button", { name: "Correct as written" }).click();
  await page.getByRole("button", { name: "Next case" }).click();
  await page.getByLabel("What should change?").fill("Check the 2026 severity table");
  await page.getByRole("button", { name: "Needs a change" }).click();
  await page.reload();
  await expect(page.getByText("2 of 60")).toBeVisible();
  const sql = page.locator("pre.sql");
  await expect(sql).toContainText("publish_case('bg07-septic-shock-saline', 'clinician')");
  await expect(sql).toContainText("-- bg09-dka-0-and-12-hours: Check the 2026 severity table");
});
